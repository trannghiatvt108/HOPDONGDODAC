/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Contract, SurveySchedule, User } from '../types';
import { Calendar, Clock, MapPin, Plus, UserPlus, AlertCircle, CheckCircle2, XCircle, Info } from 'lucide-react';
import { motion } from 'motion/react';

interface ScheduleCalendarProps {
  contracts: Contract[];
  users: User[];
  onUpdateContracts: (newContracts: Contract[]) => void;
}

export default function ScheduleCalendar({ contracts, users, onUpdateContracts }: ScheduleCalendarProps) {
  const [isAddingSchedule, setIsAddingSchedule] = useState(false);
  const [selectedContractId, setSelectedContractId] = useState('');
  const [scheduleDate, setScheduleDate] = useState('2026-05-30');
  const [scheduleTime, setScheduleTime] = useState('08:00');
  const [scheduleLocation, setScheduleLocation] = useState('');
  const [selectedStaffIds, setSelectedStaffIds] = useState<string[]>([]);
  const [scheduleNotes, setScheduleNotes] = useState('');

  // Extract all currently active schedules
  const allSchedules = contracts
    .filter(c => c.schedule !== null)
    .map(c => ({
      ...c.schedule!,
      contractId: c.id,
      surveyType: c.surveyType
    }))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // Filter staff role users
  const staffUsers = users.filter(u => u.role === 'staff' || u.role === 'manager');

  const handleToggleStaffSelection = (staffId: string) => {
    if (selectedStaffIds.includes(staffId)) {
      setSelectedStaffIds(selectedStaffIds.filter(id => id !== staffId));
    } else {
      setSelectedStaffIds([...selectedStaffIds, staffId]);
    }
  };

  const handleCreateSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedContractId || !scheduleDate || !scheduleTime || !scheduleLocation) {
      alert('Vui lòng hoàn thành đầy đủ tất cả các trường dữ liệu bắt buộc (*).');
      return;
    }

    const targetedContract = contracts.find(c => c.id === selectedContractId);
    if (!targetedContract) return;

    const newSchedule: SurveySchedule = {
      id: `SCH-${Math.floor(100 + Math.random() * 900)}`,
      contractId: selectedContractId,
      contractName: targetedContract.name,
      date: scheduleDate,
      time: scheduleTime,
      location: scheduleLocation,
      assignedStaffIds: selectedStaffIds.length > 0 ? selectedStaffIds : [targetedContract.assignedStaffId],
      notes: scheduleNotes,
      status: 'scheduled'
    };

    // Update contracts with this schedule
    const updated = contracts.map(c => {
      if (c.id === selectedContractId) {
        return {
          ...c,
          schedule: newSchedule,
          status: 'measuring' as const // Automatically update status to measuring when scheduling!
        };
      }
      return c;
    });

    onUpdateContracts(updated);
    setIsAddingSchedule(false);
    
    // Reset state
    setSelectedContractId('');
    setScheduleNotes('');
    setSelectedStaffIds([]);
  };

  const handleUpdateScheduleStatus = (contractId: string, status: 'scheduled' | 'done' | 'cancelled') => {
    const updated = contracts.map(c => {
      if (c.id === contractId && c.schedule) {
        const nextStatus = status === 'done' ? 'drafting' as const : c.status;
        return {
          ...c,
          status: nextStatus,
          schedule: {
            ...c.schedule,
            status: status
          }
        };
      }
      return c;
    });
    onUpdateContracts(updated);
  };

  const getStaffNames = (ids: string[]) => {
    return ids.map(id => {
      const user = users.find(u => u.id === id);
      return user ? user.fullName : 'Cán bộ';
    }).join(', ');
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-white tracking-tight">Kế Hoạch & Lịch Đo Thực Địa</h2>
          <p className="text-xs text-slate-400 mt-0.5">Đặt lịch ra quân đo RTK định vị ranh giới hành chính, ranh thửa đất đai và quét cao độ địa hình.</p>
        </div>

        <button
          onClick={() => {
            setIsAddingSchedule(!isAddingSchedule);
            if (contracts.length > 0) {
              const pendingContracts = contracts.filter(c => c.schedule === null);
              if (pendingContracts.length > 0) {
                setSelectedContractId(pendingContracts[0].id);
                setScheduleLocation(pendingContracts[0].location);
              } else {
                setSelectedContractId(contracts[0].id);
                setScheduleLocation(contracts[0].location);
              }
            }
          }}
          className="inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-650 text-white font-medium text-xs px-3.5 py-2 rounded-lg transition-colors cursor-pointer shrink-0 shadow-2xl"
        >
          <Plus size={14} />
          Lên Lịch Đi Đo
        </button>
      </div>

      {isAddingSchedule && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#16191F] border border-white/5 rounded-xl p-5 shadow-2xl"
        >
          <form onSubmit={handleCreateSchedule} className="space-y-4">
            <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider pb-2 border-b border-white/5">Cấu hình lịch công vụ đo vẽ hiện trường</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">Chọn hồ sơ hợp đồng cần đi đo (*)</label>
                <select
                  value={selectedContractId}
                  onChange={(e) => {
                    setSelectedContractId(e.target.value);
                    const contract = contracts.find(c => c.id === e.target.value);
                    if (contract) setScheduleLocation(contract.location);
                  }}
                  className="w-full bg-[#0A0C10] border border-white/10 text-white rounded px-2.5 py-1.5 text-xs outline-none cursor-pointer"
                  required
                >
                  <option value="" className="bg-[#16191F] text-white">Lựa chọn bộ hồ sơ kỹ thuật</option>
                  {contracts.map(c => (
                    <option key={c.id} value={c.id} className="bg-[#16191F] text-white">{c.id} - {c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-405 mb-1">Địa điểm tiến hành vây quanh đo (*)</label>
                <input
                  type="text"
                  value={scheduleLocation}
                  onChange={(e) => setScheduleLocation(e.target.value)}
                  placeholder="Ghi nhận ranh mốc thửa đất đo trực diện..."
                  className="w-full bg-[#0A0C10] border border-white/10 text-white rounded px-2.5 py-1.5 text-xs outline-none focus:border-emerald-500"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">Ngày phân công đo đạc (*)</label>
                <input
                  type="date"
                  value={scheduleDate}
                  onChange={(e) => setScheduleDate(e.target.value)}
                  className="w-full bg-[#0A0C10] border border-white/10 text-white rounded px-2.5 py-1.5 text-xs outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">Thời gian bắt đầu lấy mốc (*)</label>
                <input
                  type="time"
                  value={scheduleTime}
                  onChange={(e) => setScheduleTime(e.target.value)}
                  className="w-full bg-[#0A0C10] border border-white/10 text-white rounded px-2.5 py-1.5 text-xs outline-none"
                  required
                />
              </div>

              <div className="md:col-span-1">
                <span className="block text-[11px] font-semibold text-slate-400 mb-1">Cán bộ tham gia tổ đo thực địa</span>
                <div className="space-y-1.5 max-h-24 overflow-y-auto border border-white/10 p-2 rounded bg-[#0A0C10]">
                  {staffUsers.map(user => (
                    <label key={user.id} className="flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedStaffIds.includes(user.id)}
                        onChange={() => handleToggleStaffSelection(user.id)}
                        className="rounded accent-emerald-500"
                      />
                      {user.fullName} ({user.department.substring(0, 10)}...)
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Công tác chuẩn bị và ghi chú kỹ thuật</label>
              <textarea
                value={scheduleNotes}
                onChange={(e) => setScheduleNotes(e.target.value)}
                rows={2}
                placeholder="VD: Sử dụng máy toàn đạc Leica, chuẩn bị mốc bê tông đóng ranh mốc ranh giới hoặc lập lưới khống chế cao độ..."
                className="w-full bg-[#0A0C10] border border-white/10 text-white rounded px-2.5 py-1.5 text-xs outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex justify-end gap-2 border-t border-white/5 pt-3">
              <button
                type="button"
                onClick={() => setIsAddingSchedule(false)}
                className="px-3.5 py-1.5 bg-[#16191F] hover:bg-white/5 border border-white/10 text-slate-300 rounded text-xs cursor-pointer transition-colors"
              >
                Hủy bỏ
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-semibold cursor-pointer transition-colors"
              >
                Lập kế hoạch công vụ
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Main Lists Grid representation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Scheduled List Card (left 2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[#16191F] rounded-xl border border-white/5 shadow-2xl overflow-hidden">
            <div className="p-4 border-b border-white/5 bg-[#0F1115] flex items-center justify-between">
              <h3 className="font-semibold text-white text-sm">Danh Mục Toàn Bộ Lịch Trực Đo Bản Đồ</h3>
              <span className="text-xs text-slate-400 font-mono">Dữ liệu thực hữu: {allSchedules.length} lịch hẹn</span>
            </div>

            <div className="divide-y divide-white/5">
              {allSchedules.length > 0 ? (
                allSchedules.map((sch) => {
                  const labelStyles = {
                    scheduled: 'bg-sky-500/10 text-sky-400 border-sky-500/25',
                    done: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
                    cancelled: 'bg-rose-500/10 text-rose-400 border-rose-500/25'
                  };

                  const labels = {
                    scheduled: 'Đã cắt lịch',
                    done: 'Đo thành công',
                    cancelled: 'Đã tạm hoãn'
                  };

                  return (
                    <div 
                      key={sch.id}
                      className={`p-4 transition-colors hover:bg-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-l-4 ${
                        sch.status === 'scheduled' ? 'border-sky-500' : sch.status === 'done' ? 'border-emerald-500' : 'border-rose-455'
                      }`}
                    >
                      <div className="space-y-1.5 flex-1 select-text">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20 px-2 py-0.5 rounded font-mono">
                            {sch.id}
                          </span>
                          <span className="text-[10.5px] font-semibold text-slate-400 font-mono">
                            Mã Hđ: {sch.contractId}
                          </span>
                          <span className={`text-[9.5px] font-bold border rounded px-1.5 py-0.2 leading-none shrink-0 ${labelStyles[sch.status]}`}>
                            {labels[sch.status]}
                          </span>
                        </div>

                        <h4 className="font-semibold text-white text-xs sm:text-sm">
                          {sch.contractName}
                        </h4>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-1 gap-x-4 text-xs text-slate-400">
                          <span className="inline-flex items-center gap-1">
                            <Clock size={11} className="text-slate-500" />
                            <strong className="text-slate-200">{sch.date} ({sch.time})</strong>
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin size={11} className="text-slate-500" />
                            <span className="truncate">{sch.location}</span>
                          </span>
                        </div>

                        {sch.notes && (
                          <div className="text-xs text-slate-400 bg-[#0A0C10] border border-white/5 p-2 rounded mt-1.5 italic">
                            Chú ý hiện trường: {sch.notes}
                          </div>
                        )}

                        <div className="text-xs pt-1 text-slate-400">
                          Cán bộ chỉ huy tổ: <strong className="text-slate-200 font-semibold">{getStaffNames(sch.assignedStaffIds)}</strong>
                        </div>
                      </div>

                      {/* Schedule controller buttons */}
                      <div className="flex gap-1.5 shrink-0 w-full md:w-auto border-t md:border-t-0 border-white/5 pt-2.5 md:pt-0">
                        {sch.status === 'scheduled' && (
                          <>
                            <button
                              onClick={() => handleUpdateScheduleStatus(sch.contractId, 'done')}
                              className="flex-1 md:flex-initial bg-emerald-600 hover:bg-emerald-750 text-white text-[10.5px] font-semibold px-2.5 py-1.5 rounded transition-colors flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <CheckCircle2 size={11} />
                              Báo đo xong
                            </button>
                            <button
                              onClick={() => handleUpdateScheduleStatus(sch.contractId, 'cancelled')}
                              className="flex-1 md:flex-initial bg-rose-500/10 hover:bg-rose-500/20 text-rose-455 border border-rose-500/20 text-[10.5px] font-medium px-2.5 py-1.5 rounded transition-colors flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <XCircle size={11} />
                              Hoãn đo
                            </button>
                          </>
                        )}
                        {sch.status !== 'scheduled' && (
                          <button
                            onClick={() => handleUpdateScheduleStatus(sch.contractId, 'scheduled')}
                            className="w-full md:w-auto text-slate-300 hover:bg-white/5 border border-white/10 text-[10px] font-medium px-2 py-1 rounded cursor-pointer text-center"
                          >
                            Lập lại lịch
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-12 text-slate-500 text-xs">
                  Không tìm thấy danh sách kế hoạch trực ban đo vẽ.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Technical tips / Instructions (right 1 col) */}
        <div>
          <div className="bg-[#16191F] rounded-xl border border-white/5 p-5 shadow-2xl space-y-4">
            <h3 className="font-semibold text-white text-sm flex items-center gap-1.5">
              <Info className="text-emerald-500" size={16} />
              Quy Chuẩn Đo Hiện Trường
            </h3>
            
            <p className="text-xs text-slate-400 leading-relaxed">
              Tổ kỹ thuật thực địa cần tuân thủ nghiêm ngặt quy định quy quản hành chính khi thực hiện đo đạc ngoài đất dân cư để đảm bảo dữ liệu địa chính nguyên mẫu pháp lý:
            </p>

            <ul className="space-y-3.5 text-xs text-slate-300">
              <li className="flex gap-2 leading-snug">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5 shrink-0" />
                <span><strong className="text-white">Biên Bản Giáp Ranh:</strong> Yêu cầu tất cả chủ đất kề cận ký biên bản ký nhận ranh đất trước khi bay quét UAV hay định vị máy RTK.</span>
              </li>
              <li className="flex gap-2 leading-snug">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5 shrink-0" />
                <span><strong className="text-white">Chất lượng Máy RTK:</strong> Đảm bảo trị số sai lệch FIX dưới 5cm. Đo đối chiếu từ tối thiểu 2 trạm CORS quốc gia để khử sai số.</span>
              </li>
              <li className="flex gap-2 leading-snug">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5 shrink-0" />
                <span><strong className="text-white">Ảnh Báo Cáo UAV:</strong> Chụp tối thiểu 3 ảnh thực địa làm bằng chứng đính kèm hồ sơ điện tử lưu trữ phòng tranh chấp kiện tụng.</span>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
