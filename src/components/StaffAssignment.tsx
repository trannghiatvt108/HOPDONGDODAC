/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Contract, User } from '../types';
import { Users, UserX, Award, Shield, CheckCircle, Clock, AlertTriangle, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

interface StaffAssignmentProps {
  contracts: Contract[];
  users: User[];
}

export default function StaffAssignment({ contracts, users }: StaffAssignmentProps) {
  // Current simulated date is 2026-05-29
  const currentDate = new Date('2026-05-29');

  const getStaffWorkload = (userId: string) => {
    const staffContracts = contracts.filter(c => c.assignedStaffId === userId);
    
    const active = staffContracts.filter(c => c.status !== 'completed' && c.status !== 'cancelled');
    const completed = staffContracts.filter(c => c.status === 'completed');
    const overdue = staffContracts.filter(c => {
      if (c.status === 'completed' || c.status === 'cancelled') return false;
      return new Date(c.deadlineDate) < currentDate;
    });

    const totalRevenueContribution = staffContracts.reduce((sum, c) => sum + c.value, 0);

    return {
      total: staffContracts.length,
      active: active.length,
      completed: completed.length,
      overdue: overdue.length,
      revenueContribution: totalRevenueContribution,
      contractsList: staffContracts
    };
  };

  const staffList = users.filter(u => u.role === 'staff' || u.role === 'manager');

  return (
    <div className="space-y-6 pb-12">
      {/* Page Header */}
      <div>
        <h2 className="text-xl font-semibold text-white tracking-tight">Thống Kê Hiệu Suất & Phân Công Cán Bộ</h2>
        <p className="text-xs text-slate-400 mt-0.5">Giám sát khối lượng công việc, đánh giá hiệu quả giải quyết tiến độ ranh vẽ địa chính của từng cán bộ kỹ thuật.</p>
      </div>

      {/* Staff stats overview cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left column: list of technicians and workloads */}
        <div className="md:col-span-2 space-y-4">
          <div className="bg-[#16191F] rounded-xl border border-white/5 shadow-2xl overflow-hidden">
            <div className="p-4 border-b border-white/5 bg-[#0F1115] flex justify-between items-center">
              <h3 className="font-semibold text-white text-xs uppercase tracking-wider">Danh bạ cán bộ đo vẽ (Workload Monitors)</h3>
              <span className="text-xs font-semibold text-emerald-400 font-mono">{staffList.length} Nhân Sự</span>
            </div>

            <div className="divide-y divide-white/5">
              {staffList.map((staff) => {
                const workload = getStaffWorkload(staff.id);
                // Calculate performance ratio: completed / total
                const ratio = workload.total > 0 ? Math.round((workload.completed / workload.total) * 100) : 100;

                return (
                  <div key={staff.id} className="p-4 space-y-3 hover:bg-white/5 transition-colors">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                      {/* Left side: profile */}
                      <div className="flex items-center gap-3">
                        {staff.avatarUrl ? (
                          <img src={staff.avatarUrl} alt="" className="w-10 h-10 rounded-full bg-[#0A0C10] ring-2 ring-emerald-500/20" />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-[#0A0C10] flex items-center justify-center text-xs font-bold text-slate-300 ring-2 ring-emerald-500/20">
                            CB
                          </div>
                        )}
                        <div>
                          <h4 className="font-semibold text-white text-sm">{staff.fullName}</h4>
                          <p className="text-[11px] text-slate-400 font-medium">Bộ phận: {staff.department} • {staff.phone}</p>
                        </div>
                      </div>

                      {/* Right side: performance score */}
                      <div className="flex items-center gap-4 text-xs">
                        <div className="text-right">
                          <p className="text-[10px] text-slate-500 uppercase font-medium">Hiệu năng bàn giao</p>
                          <p className={`font-bold text-sm ${ratio > 70 ? 'text-emerald-400' : ratio > 40 ? 'text-amber-400' : 'text-rose-400'}`}>
                            {ratio}% Hoàn thành
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Numeric tracking indicators */}
                    <div className="grid grid-cols-4 gap-2 bg-[#0A0C10] border border-white/10 p-2.5 rounded-lg text-xs">
                      <div className="text-center">
                        <span className="block text-[10px] text-slate-500">Thụ lý gốc</span>
                        <strong className="text-white font-mono">{workload.total} Hđ</strong>
                      </div>
                      <div className="text-center border-l border-white/5">
                        <span className="block text-[10px] text-slate-500">Đang triển khai</span>
                        <strong className="text-sky-400 font-mono">{workload.active} Hđ</strong>
                      </div>
                      <div className="text-center border-l border-white/5">
                        <span className="block text-[10px] text-emerald-400 font-semibold">Đã hoàn công</span>
                        <strong className="text-emerald-400 font-mono">{workload.completed} Hđ</strong>
                      </div>
                      <div className="text-center border-l border-white/5">
                        <span className="block text-[10px] text-rose-400 font-semibold">Báo động trễ</span>
                        <strong className={`font-mono ${workload.overdue > 0 ? 'text-rose-400' : 'text-slate-500'}`}>
                          {workload.overdue} Hđ
                        </strong>
                      </div>
                    </div>

                    {/* Simple task breakdown display */}
                    {workload.total > 0 && (
                      <div className="space-y-1 pt-1">
                        <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Danh mục hồ sơ chịu trách nhiệm:</span>
                        <div className="flex flex-wrap gap-1.5 pt-0.5">
                          {workload.contractsList.map(c => {
                            const isDelay = c.status !== 'completed' && c.status !== 'cancelled' && new Date(c.deadlineDate) < currentDate;

                            return (
                              <div 
                                key={c.id} 
                                className={`text-[10px] font-mono px-2 py-0.5 rounded border flex items-center gap-1 ${
                                  isDelay ? 'bg-rose-500/10 border-rose-500/20 text-rose-400 font-semibold' : 'bg-[#0A0C10]/40 border-white/10 text-slate-350'
                                }`}
                              >
                                <span>{c.id}</span>
                                <span className="text-[8px] text-slate-500">|</span>
                                <span className="font-semibold">{c.progress}%</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right column: Best performance trophies */}
        <div className="space-y-4">
          <div className="bg-[#16191F] rounded-xl border border-white/5 p-5 shadow-2xl space-y-4">
            <h3 className="font-semibold text-white text-xs uppercase tracking-wider flex items-center gap-1.5">
              <Award className="text-emerald-400" size={16} />
              Bàn Danh Dự Hiệu Suất Bản Vẽ Địa Chính
            </h3>
            
            <p className="text-xs text-slate-400 leading-relaxed">
              Vinh danh các kỹ sư và chuyên viên đạt tiến độ bàn giao chính xác 100%, không xảy ra sai lệch kỹ thuật và giáp ranh đối tác:
            </p>

            <div className="space-y-3.5">
              {/* Leader Item 1 */}
              <div className="flex items-center justify-between p-3 bg-emerald-500/5 border border-emerald-500/15 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-xs text-emerald-400 font-bold">
                    🥇
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-xs">Phạm Quỳnh Hoa</h4>
                    <p className="text-[10px] text-slate-400 font-medium">Xử lý bản đồ nội nghiệp tốt nhất</p>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-emerald-400">100% Đúng hạn</span>
              </div>

              {/* Leader Item 2 */}
              <div className="flex items-center justify-between p-3 bg-[#0A0C10] border border-white/5 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs text-slate-300 font-bold">
                    🥈
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-xs">Lê Mạnh Cường</h4>
                    <p className="text-[10px] text-slate-400 font-medium font-sans">Kỹ thuật thực địa chuyên chính</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-emerald-400">80% Hoàn thành</span>
              </div>
            </div>
            
            {/* Directives */}
            <div className="bg-[#0F1115] p-4 border border-dashed border-white/10 rounded-xl space-y-2 text-xs text-slate-400">
              <span className="font-bold text-emerald-400 uppercase tracking-widest block text-[10px]">Chỉ đạo Ban Giám đốc:</span>
              <p className="leading-relaxed">
                Tốc độ đi đo cực kì quan trọng nhưng chất lượng pháp lý mốc ranh vẫn là yếu tố quyết định. Cán bộ trực đo nếu để hồ sơ trễ nải quá 15 ngày phải chịu báo cáo giải trình trước Chi bộ.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
