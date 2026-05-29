/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Contract, SurveySchedule, User } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from 'recharts';
import { 
  FileText, Calendar, AlertOctagon, CheckCircle2, UserCheck, 
  MapPin, Clock, ArrowRight, ShieldAlert, FileClock, Phone, Sparkles
} from 'lucide-react';
import { motion } from 'motion/react';

interface DashboardProps {
  contracts: Contract[];
  users: User[];
  onNavigate: (tab: string) => void;
  onSelectContract: (contract: Contract) => void;
}

export default function Dashboard({ contracts, users, onNavigate, onSelectContract }: DashboardProps) {
  // Current simulated date is 2026-05-29
  const currentDate = new Date('2026-05-29');

  // Calculations for KPI Cards
  const totalContracts = contracts.length;
  
  const completedContracts = contracts.filter(c => c.status === 'completed');
  const activeContracts = contracts.filter(c => c.status !== 'completed' && c.status !== 'cancelled');
  
  // Calculate overdue contracts: Status != completed/cancelled AND deadline < currentDate (2026-05-29)
  const overdueContracts = contracts.filter(c => {
    if (c.status === 'completed' || c.status === 'cancelled') return false;
    const deadline = new Date(c.deadlineDate);
    return deadline < currentDate;
  });

  const totalValue = contracts.reduce((sum, c) => sum + c.value, 0);
  const activeValue = activeContracts.reduce((sum, c) => sum + c.value, 0);

  // Recharts: Contracts by status data
  const statusCounts = contracts.reduce((acc: {[key: string]: number}, c) => {
    acc[c.status] = (acc[c.status] || 0) + 1;
    return acc;
  }, {});

  const statusMap: {[key: string]: string} = {
    pending: 'Chờ triển khai',
    measuring: 'Đang đo thực địa',
    drafting: 'Vẽ nội nghiệp',
    reviewing: 'Đang thẩm định',
    completed: 'Đã hoàn thành',
    cancelled: 'Đã huỷ'
  };

  const statusColors: {[key: string]: string} = {
    pending: '#94a3b8',   // slate-400
    measuring: '#0284c7', // sky-600
    drafting: '#818cf8',  // indigo-400
    reviewing: '#f59e0b', // amber-500
    completed: '#10b981', // emerald-500
    cancelled: '#f43f5e'  // rose-500
  };

  const statusChartData = Object.keys(statusCounts).map(status => ({
    name: statusMap[status] || status,
    value: statusCounts[status],
    color: statusColors[status] || '#cbd5e1'
  }));

  // Recharts: Value by contract type data
  const typeMap: {[key: string]: string} = {
    cadastral: 'Địa chính ranh đất',
    topographic: 'Cao độ địa hình',
    boundary: 'Cắm mốc ranh',
    construction: 'Hoàn công công trình',
    subdivision: 'Đo tách thửa'
  };

  const valByType = contracts.reduce((acc: {[key: string]: number}, c) => {
    acc[c.surveyType] = (acc[c.surveyType] || 0) + c.value;
    return acc;
  }, {});

  const typeChartData = Object.keys(valByType).map(type => ({
    name: typeMap[type] || type,
    value: valByType[type] / 1000000 // Convert to millions VND for readable chart
  }));

  // Recharts: Overdue vs On-time over months (historical context)
  const historicalProgressData = [
    { name: 'T2/2026', hoanthanh: 3, trehan: 0, giatri: 45 },
    { name: 'T3/2026', hoanthanh: 5, trehan: 1, giatri: 90 },
    { name: 'T4/2026', hoanthanh: 8, trehan: 0, giatri: 154 },
    { name: 'T5/2026', hoanthanh: 10, trehan: 2, giatri: 247 }, // Active simulation month
  ];

  // Up-coming schedule tasks
  const upcomingSchedules = contracts
    .filter(c => c.schedule !== null)
    .map(c => c.schedule!)
    .filter(s => new Date(s.date) >= new Date('2026-05-24')) // Include recent or future schedules
    .slice(0, 3);

  const getStaffName = (id: string) => {
    const user = users.find(u => u.id === id);
    return user ? user.fullName : 'Chưa phân công';
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Welcome banner */}
      <div className="bg-[#16191F] border border-[#1E2530] text-white rounded-2xl p-6 relative overflow-hidden shadow-2xl">
        <div className="absolute top-1/2 -right-10 -translate-y-1/2 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full text-xs font-semibold text-emerald-400">
            <Sparkles size={11} />
            Hệ thống Bản mẫu Địa chính chính thống - Đã cấu hình
          </div>
          <h2 className="text-xl md:text-2xl font-bold font-sans tracking-tight text-white">
            Quản Lý Hồ Sơ & Hợp Đồng Đo Đạc Địa Chính
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
            Hôm nay là ngày <span className="text-emerald-400 font-semibold font-mono">29/05/2026</span>. Hệ thống đã tự động quét thông tin thực địa, cập nhật trích lục bản vẽ nội nghiệp và lên danh sách hồ sơ trễ hạn tự động.
          </p>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total contracts */}
        <div className="bg-[#16191F] rounded-xl border border-white/5 p-5 shadow-xl flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-medium">Hồ Sơ Hợp Đồng</span>
            <div className="text-2xl font-bold text-[#F8FAFC]">{totalContracts}</div>
            <div className="text-[11px] text-slate-400 flex items-center gap-0.5">
              <span className="text-emerald-400 font-semibold">{activeContracts.length}</span> đang xử lý
            </div>
          </div>
          <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl">
            <FileText size={24} />
          </div>
        </div>

        {/* Card 2: Field Schedules */}
        <div className="bg-[#16191F] rounded-xl border border-white/5 p-5 shadow-xl flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-medium">Lịch Đo Đạc Thực Địa</span>
            <div className="text-2xl font-bold text-[#F8FAFC]">
              {contracts.filter(c => c.schedule?.status === 'scheduled').length}
            </div>
            <div className="text-[11px] text-slate-400">
              UAV, GPS ranh tổng và RTK
            </div>
          </div>
          <div className="p-3 bg-sky-500/10 text-sky-400 rounded-xl">
            <Calendar size={24} />
          </div>
        </div>

        {/* Card 3: Overdue warnings */}
        <div className={`rounded-xl border p-5 shadow-xl flex items-center justify-between transition-colors ${
          overdueContracts.length > 0
            ? 'bg-rose-950/20 border-rose-500/30'
            : 'bg-[#16191F] border-white/5'
        }`}>
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-medium">Hồ Sơ Trễ Hạn</span>
            <div className={`text-2xl font-bold ${overdueContracts.length > 0 ? 'text-rose-400' : 'text-[#F8FAFC]'}`}>
              {overdueContracts.length}
            </div>
            <div className="text-[11px] text-slate-405 flex items-center gap-1 font-medium">
              {overdueContracts.length > 0 ? (
                <span className="text-rose-400 animate-pulse flex items-center gap-0.5">
                  <ShieldAlert size={10} /> Đáng báo động!
                </span>
              ) : (
                <span className="text-emerald-400">Tuyệt vời, đúng hạn</span>
              )}
            </div>
          </div>
          <div className={`p-3 rounded-xl ${overdueContracts.length > 0 ? 'bg-rose-500/20 text-rose-400' : 'bg-white/5 text-slate-400'}`}>
            <AlertOctagon size={24} />
          </div>
        </div>

        {/* Card 4: Total revenue values */}
        <div className="bg-[#16191F] rounded-xl border border-white/5 p-5 shadow-xl flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-medium">Doanh Số Ký Kết</span>
            <div className="text-xl font-bold text-[#F8FAFC]">{(totalValue / 1000000).toFixed(0)} triệu</div>
            <div className="text-[11px] text-slate-400">
              Đang hoàn công: <span className="font-semibold text-indigo-400">{(activeValue / 1000000).toFixed(0)}Tr</span>
            </div>
          </div>
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
            <CheckCircle2 size={24} />
          </div>
        </div>
      </div>

      {/* OVERDUE WARN LIST (Cảnh báo trễ hạn) */}
      {overdueContracts.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-rose-950/15 border border-rose-500/20 rounded-xl p-5"
        >
          <div className="flex items-center gap-2 mb-3">
            <AlertOctagon className="text-rose-405" size={18} />
            <h3 className="font-bold text-rose-300 text-sm">CẢNH BÁO TRỄ HẠN HỒ SƠ YÊU CẦU XỬ LÝ GẤP</h3>
          </div>
          <div className="divide-y divide-[#1E2530]/40">
            {overdueContracts.map((contract) => {
              const daysDiff = Math.ceil((currentDate.getTime() - new Date(contract.deadlineDate).getTime()) / (1000 * 3600 * 24));
              const assignedUser = users.find(u => u.id === contract.assignedStaffId);
              
              return (
                <div key={contract.id} className="py-3.5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 first:pt-0 last:pb-0">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded leading-none border border-rose-500/20">
                        {contract.id}
                      </span>
                      <h4 className="font-medium text-[#E2E8F0] text-xs sm:text-sm">
                        {contract.name}
                      </h4>
                    </div>
                    <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-slate-400">
                      <span>Khách hàng: <strong className="text-slate-200">{contract.customerName}</strong></span>
                      <span className="text-rose-400 font-medium">Hạn chót: {contract.deadlineDate}</span>
                      <span className="bg-rose-500/10 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-rose-400 font-bold font-mono text-[10px] border border-rose-500/20">
                        Trễ hạn {daysDiff} ngày
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 w-full sm:w-auto">
                    <div className="flex items-center gap-1.5 bg-[#0F1115] border border-white/5 px-3 py-1.5 rounded-lg text-xs w-full sm:w-auto">
                      <UserCheck size={13} className="text-slate-400" />
                      <div className="text-left">
                        <p className="text-[10px] text-slate-500 font-medium leading-none">Phụ trách</p>
                        <p className="font-semibold text-slate-200 mt-0.5 leading-none">{assignedUser?.fullName || 'Chưa nhận việc'}</p>
                      </div>
                    </div>

                    <button 
                      onClick={() => onSelectContract(contract)}
                      className="bg-rose-600 hover:bg-rose-705 text-white font-medium text-xs px-3 py-2 rounded-lg transition-colors flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      Xử lý gấp
                      <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Main Charts & Side Columns Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Chart Column 1: Statistics of Revenue & Projects */}
        <div className="bg-[#16191F] rounded-xl border border-white/5 p-5 shadow-2xl lg:col-span-2 space-y-6">
          <div>
            <h3 className="font-semibold text-[#F1F5F9] text-sm">Thống kê cơ cấu doanh thu theo nghiệp vụ đo đạc</h3>
            <p className="text-xs text-slate-400 mt-0.5">Báo cáo phân bổ tài chính thu dịch vụ theo loại hình khảo sát kỹ thuật (Đơn vị: triệu đồng).</p>
          </div>

          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={typeChartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255, 255, 255, 0.05)" />
                <XAxis dataKey="name" fontSize={11} stroke="#94a3b8" tickLine={false} />
                <YAxis fontSize={11} stroke="#94a3b8" tickLine={false} axisLine={false} />
                <Tooltip 
                  formatter={(value: any) => [`${value} Triệu VND`, 'Doanh số']} 
                  contentStyle={{ backgroundColor: '#1E222B', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.1)', color: '#fff' }}
                  labelStyle={{ color: '#94a3b8', fontSize: '11px', fontWeight: 'bold' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Bar dataKey="value" fill="#4f46e5" radius={[4, 4, 0, 0]}>
                  {typeChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#6366f1' : '#10b981'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Historical month chart */}
          <div className="pt-4 border-t border-white/5">
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-xs font-semibold text-slate-350 uppercase tracking-wider">Tiến trình bàn giao hồ sơ địa chính khóa gần nhất</h4>
              <span className="text-[10px] text-slate-500 font-mono">Cơ sở dữ liệu: 2026</span>
            </div>
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={historicalProgressData}>
                  <defs>
                    <linearGradient id="colorGiatri" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" fontSize={11} stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1E222B', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.1)', color: '#fff' }}
                    labelStyle={{ color: '#94a3b8', fontSize: '11px', fontWeight: 'bold' }}
                    itemStyle={{ fontSize: '12px' }}
                  />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255, 255, 255, 0.05)" />
                  <Area type="monotone" dataKey="giatri" stroke="#10b981" fillOpacity={1} fill="url(#colorGiatri)" strokeWidth={2} name="Doanh Thu (Tr.)" />
                  <Line type="monotone" dataKey="hoanthanh" stroke="#6366f1" strokeWidth={2} name="Mục hoàn công" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Column 2: Status Pie and Field Schedules */}
        <div className="space-y-6">
          {/* Pie Distribution of status */}
          <div className="bg-[#16191F] rounded-xl border border-white/5 p-5 shadow-2xl">
            <h3 className="font-semibold text-[#F1F5F9] text-sm">Trạng thái hồ sơ thực hữu</h3>
            <p className="text-xs text-slate-400 mt-0.5">Tỷ lệ tiến độ xử lý hồ sơ dịch vụ đo vẽ trực tuyến.</p>
            
            <div className="h-48 flex items-center justify-center relative mt-3">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {statusChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1E222B', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.1)', color: '#fff', fontSize: '11px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              {/* Overlay content in middle */}
              <div className="absolute flex flex-col items-center">
                <span className="text-[10px] text-slate-400 font-semibold uppercase leading-none">Tổng số</span>
                <span className="text-2xl font-extrabold text-[#F8FAFC] mt-1">{totalContracts}</span>
              </div>
            </div>

            {/* Custom Pie Chart Legend */}
            <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 mt-2 pt-3 border-t border-white/5 text-[11px]">
              {statusChartData.map((item, idx) => (
                <div key={idx} className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="truncate">{item.name} ({item.value})</span>
                </div>
              ))}
            </div>
          </div>

          {/* Active Field Schedules */}
          <div className="bg-[#16191F] rounded-xl border border-white/5 p-5 shadow-[#0A0C10]/10 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold text-[#F1F5F9] text-sm">Lên lịch trực ban đo đạc</h3>
              <button 
                onClick={() => onNavigate('calendar')}
                className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold cursor-pointer"
              >
                Mở lịch đo
              </button>
            </div>
            
            <div className="space-y-3">
              {upcomingSchedules.length > 0 ? (
                upcomingSchedules.map((sch) => (
                  <div key={sch.id} className="p-3 bg-[#0F1115] rounded-lg border border-white/5 space-y-1.5">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] bg-sky-500/10 text-sky-400 border border-sky-500/20 px-2 py-0.5 rounded font-mono font-bold">
                        {sch.date}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono inline-flex items-center gap-0.5">
                        <Clock size={10} /> {sch.time}
                      </span>
                    </div>
                    
                    <h4 className="text-xs font-semibold text-[#E2E8F0] line-clamp-2">
                       {sch.contractName}
                    </h4>

                    <div className="flex items-center gap-1 text-[10.5px] text-slate-400">
                      <MapPin size={11} className="text-slate-500 shrink-0" />
                      <span className="truncate">{sch.location}</span>
                    </div>

                    <div className="text-[10px] border-t border-dashed border-white/5 pt-1.5 mt-1.5 text-slate-400 flex justify-between">
                      <span>Cán bộ: <strong>{sch.assignedStaffIds.map(getStaffName).join(', ')}</strong></span>
                      <span className={`font-semibold ${
                        sch.status === 'scheduled' ? 'text-sky-400' : sch.status === 'done' ? 'text-emerald-400' : 'text-rose-400'
                      }`}>
                        {sch.status === 'scheduled' ? 'Đã lên lịch' : sch.status === 'done' ? 'Thành công' : 'Đã huỷ'}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-slate-500 text-xs">
                  Không có lịch trực đo thực địa sắp tới.
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
