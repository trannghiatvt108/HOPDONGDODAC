/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from 'react';
import { Contract, ContractStatus, User, SurveyDocument, SurveySchedule } from '../types';
import { 
  Plus, Search, Filter, Calendar, FileText, CheckCircle2, 
  Trash2, UserCheck, Paperclip, MoreVertical, AlertTriangle, 
  Activity, MapPin, DollarSign, Hammer, RefreshCw, Layers, ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ContractListProps {
  contracts: Contract[];
  users: User[];
  loggedInUser: User;
  onUpdateContracts: (newContracts: Contract[]) => void;
  selectedContractId: string | null;
  onClearSelectedContract: () => void;
}

export default function ContractList({ 
  contracts, users, loggedInUser, onUpdateContracts, selectedContractId, onClearSelectedContract 
}: ContractListProps) {
  // Filters & State
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [isAdding, setIsAdding] = useState(false);

  // Selected for detailed side view / modal
  const [activeContractId, setActiveContractId] = useState<string | null>(selectedContractId);

  // Form State for New Contract
  const [newId, setNewId] = useState('');
  const [newName, setNewName] = useState('');
  const [newCustomer, setNewCustomer] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newValue, setNewValue] = useState(10000000);
  const [newSignedDate, setNewSignedDate] = useState('2026-05-29');
  const [newDeadline, setNewDeadline] = useState('2026-06-15');
  const [newStatus, setNewStatus] = useState<ContractStatus>('pending');
  const [newStaff, setNewStaff] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newArea, setNewArea] = useState(150);
  const [newSurveyType, setNewSurveyType] = useState<'cadastral' | 'topographic' | 'boundary' | 'construction' | 'subdivision'>('cadastral');
  const [newDesc, setNewDesc] = useState('');

  // Floating file upload trigger simulating digital document archiving
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [uploadedFileType, setUploadedFileType] = useState<'legal' | 'drawing' | 'boundary' | 'field_note' | 'report'>('drawing');

  // Trigger auto ID generation based on type
  const triggerAutoId = () => {
    const year = new Date().getFullYear();
    const count = contracts.length + 1;
    const formattedCount = count < 10 ? `0${count}` : count;
    setNewId(`HĐ/${year}/${formattedCount}`);
  };

  // Synchronize when parent triggers contract selection from dashboard
  React.useEffect(() => {
    if (selectedContractId) {
      setActiveContractId(selectedContractId);
    }
  }, [selectedContractId]);

  // Handle Create Contract
  const handleCreateContract = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newId || !newName || !newCustomer || !newPhone) {
      alert('Vui lòng điền đầy đủ các thông tin cốt lõi (*).');
      return;
    }

    const newContractRecord: Contract = {
      id: newId,
      name: newName,
      customerName: newCustomer,
      customerPhone: newPhone,
      value: Number(newValue),
      signedDate: newSignedDate,
      deadlineDate: newDeadline,
      status: newStatus,
      progress: newStatus === 'completed' ? 100 : newStatus === 'pending' ? 0 : 25,
      assignedStaffId: newStaff || users.find(u => u.role === 'staff')?.id || '',
      description: newDesc,
      location: newLocation,
      areaSize: Number(newArea),
      surveyType: newSurveyType,
      documents: [],
      schedule: null
    };

    const updated = [newContractRecord, ...contracts];
    onUpdateContracts(updated);
    setIsAdding(false);
    
    // Reset fields
    setNewId('');
    setNewName('');
    setNewCustomer('');
    setNewPhone('');
    setNewLocation('');
    setNewDesc('');
  };

  // Delete Contract
  const handleDeleteContract = (id: string) => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa hợp đồng: ${id}? Thao tác này không thể thu hồi.`)) {
      const filtered = contracts.filter(c => c.id !== id);
      onUpdateContracts(filtered);
      if (activeContractId === id) {
        setActiveContractId(null);
        onClearSelectedContract();
      }
    }
  };

  // Update specific contract status or progress
  const updateContractProgress = (id: string, progress: number) => {
    const updated = contracts.map(c => {
      if (c.id === id) {
        const status: ContractStatus = progress === 100 ? 'completed' : progress > 80 ? 'reviewing' : progress > 50 ? 'drafting' : progress > 0 ? 'measuring' : 'pending';
        return { ...c, progress, status };
      }
      return c;
    });
    onUpdateContracts(updated);
  };

  const updateContractStatus = (id: string, status: ContractStatus) => {
    const updated = contracts.map(c => {
      if (c.id === id) {
        const progress = status === 'completed' ? 100 : c.progress;
        return { ...c, status, progress };
      }
      return c;
    });
    onUpdateContracts(updated);
  };

  const assignStaffToContract = (id: string, staffId: string) => {
    const updated = contracts.map(c => {
      if (c.id === id) {
        return { ...c, assignedStaffId: staffId };
      }
      return c;
    });
    onUpdateContracts(updated);
  };

  // Fast document upload simulate ("Lưu trữ hồ sơ điện tử")
  const handleUploadDocument = (e: React.FormEvent, contractId: string) => {
    e.preventDefault();
    if (!uploadedFileName) return;

    const newDoc: SurveyDocument = {
      id: `DOC-${Math.floor(100 + Math.random() * 900)}`,
      name: uploadedFileName,
      type: uploadedFileType,
      uploadedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      uploadedBy: loggedInUser.fullName,
      size: `${(1.5 + Math.random() * 8.5).toFixed(1)} MB`,
      downloadUrl: '#'
    };

    const updated = contracts.map(c => {
      if (c.id === contractId) {
        return {
          ...c,
          documents: [...c.documents, newDoc]
        };
      }
      return c;
    });

    onUpdateContracts(updated);
    setIsUploading(false);
    setUploadedFileName('');
  };

  // Filtering contracts logic
  const filteredContracts = contracts.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.customerName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' ? true : c.status === statusFilter;
    const matchesType = typeFilter === 'all' ? true : c.surveyType === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStaffName = (id: string) => {
    const staff = users.find(u => u.id === id);
    return staff ? staff.fullName : 'Chưa phân công';
  };

  const activeContract = contracts.find(c => c.id === activeContractId);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 pb-12">
      
      {/* List Column */}
      <div className="xl:col-span-2 space-y-4">
        {/* Header toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-white tracking-tight">Theo Dõi Tiến Độ & Hợp Đồng</h2>
            <p className="text-xs text-slate-400 mt-0.5">Danh bạ hợp đồng đo vẽ chi tiết và lưu giữ hồ sơ ranh mốc giáp đất.</p>
          </div>
          
          <button
            onClick={() => {
              setIsAdding(true);
              triggerAutoId();
            }}
            className="inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-650 text-white font-medium text-xs px-3.5 py-2 rounded-lg shadow-2xs transition-all cursor-pointer shrink-0"
          >
            <Plus size={14} />
            Hợp Đồng Mới
          </button>
        </div>

        {/* Filters Panel */}
        <div className="bg-[#16191F] p-4 rounded-xl border border-white/5 shadow-2xl flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm kiếm theo mã Hđ, tên hồ sơ, tên chủ sử dụng đất..."
              className="w-full bg-[#0A0C10] border border-white/5 focus:border-emerald-500 rounded-lg pl-9 pr-4 py-2 text-xs text-white placeholder:text-slate-500 outline-none transition-colors"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-1.5 bg-[#0A0C10] border border-white/10 px-2.5 py-1.5 rounded-lg text-xs text-slate-300">
              <Filter size={12} className="text-slate-500" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent font-medium text-slate-200 outline-none cursor-pointer"
              >
                <option value="all" className="bg-[#16191F] text-white">Mọi trạng thái</option>
                <option value="pending" className="bg-[#16191F] text-white">Chờ triển khai</option>
                <option value="measuring" className="bg-[#16191F] text-white">Đang đo đạc</option>
                <option value="drafting" className="bg-[#16191F] text-white">Vẽ nội nghiệp</option>
                <option value="reviewing" className="bg-[#16191F] text-white">Đang thẩm định</option>
                <option value="completed" className="bg-[#16191F] text-white">Đã hoàn thành</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5 bg-[#0A0C10] border border-white/10 px-2.5 py-1.5 rounded-lg text-xs text-slate-300">
              <Layers size={12} className="text-slate-500" />
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="bg-transparent font-medium text-slate-200 outline-none cursor-pointer"
              >
                <option value="all" className="bg-[#16191F] text-white">Mọi nghiệp vụ</option>
                <option value="cadastral" className="bg-[#16191F] text-white">Địa chính ranh đất</option>
                <option value="topographic" className="bg-[#16191F] text-white">Cao độ địa hình</option>
                <option value="boundary" className="bg-[#16191F] text-white">Cắm mốc ranh</option>
                <option value="construction" className="bg-[#16191F] text-white">Hoàn công hạ tầng</option>
                <option value="subdivision" className="bg-[#16191F] text-white">Tách thửa đất</option>
              </select>
            </div>
          </div>
        </div>

        {/* Add Form Collapse */}
        <AnimatePresence>
          {isAdding && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-[#16191F] border border-white/5 rounded-xl overflow-hidden shadow-2xl"
            >
              <form onSubmit={handleCreateContract} className="p-5 space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-white/5">
                  <h3 className="font-semibold text-slate-200 text-xs uppercase tracking-wider">Khai báo thiết lập hồ sơ đo vẽ mới</h3>
                  <button type="button" onClick={() => setIsAdding(false)} className="text-xs text-slate-400 hover:text-white cursor-pointer">Hủy</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Mã Số Hợp Đồng (*) </label>
                    <div className="flex gap-1">
                      <input
                        type="text"
                        value={newId}
                        onChange={(e) => setNewId(e.target.value)}
                        className="w-full bg-[#0A0C10] border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:border-emerald-500 outline-none"
                        required
                      />
                      <button 
                        type="button" 
                        onClick={triggerAutoId} 
                        className="p-1.5 bg-[#16191F] hover:bg-white/10 border border-white/10 rounded text-slate-350 cursor-pointer"
                        title="Tạo mã tự động"
                      >
                        <RefreshCw size={12} />
                      </button>
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Tên Gọi Hồ Sơ Thụ Lý (*)</label>
                    <input
                      type="text"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="VD: Đo ranh cắm mốc lô đất số 24 Thảo Điền..."
                      className="w-full bg-[#0A0C10] border border-white/10 rounded px-2.5 py-1.5 text-xs text-white placeholder:text-slate-600 focus:border-emerald-500 outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Tên Chủ Đất / Khách Hàng (*)</label>
                    <input
                      type="text"
                      value={newCustomer}
                      onChange={(e) => setNewCustomer(e.target.value)}
                      placeholder="Ông / Bà..."
                      className="w-full bg-[#0A0C10] border border-white/10 rounded px-2.5 py-1.5 text-xs text-white placeholder:text-slate-600 focus:border-emerald-500 outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Số điện thoại liên lạc (*)</label>
                    <input
                      type="text"
                      value={newPhone}
                      onChange={(e) => setNewPhone(e.target.value)}
                      placeholder="09xx.xxx.xxx"
                      className="w-full bg-[#0A0C10] border border-white/10 rounded px-2.5 py-1.5 text-xs text-white placeholder:text-slate-600 focus:border-emerald-500 outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Giá trị hợp đồng (VND)</label>
                    <input
                      type="number"
                      value={newValue}
                      onChange={(e) => setNewValue(Number(e.target.value))}
                      className="w-full bg-[#0A0C10] border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:border-emerald-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Ngày ký hợp đồng</label>
                    <input
                      type="date"
                      value={newSignedDate}
                      onChange={(e) => setNewSignedDate(e.target.value)}
                      className="w-full bg-[#0A0C10] border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:border-emerald-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Hạn chót bàn giao vẽ (*)</label>
                    <input
                      type="date"
                      value={newDeadline}
                      onChange={(e) => setNewDeadline(e.target.value)}
                      className="w-full bg-[#0A0C10] border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:border-emerald-500 outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Nghiệp vụ đo</label>
                    <select
                      value={newSurveyType}
                      onChange={(e) => setNewSurveyType(e.target.value as any)}
                      className="w-full bg-[#0A0C10] border border-white/10 rounded px-2 py-1.5 text-xs text-white outline-none cursor-pointer"
                    >
                      <option value="cadastral" className="bg-[#16191F]">Địa chính ranh đất</option>
                      <option value="topographic" className="bg-[#16191F]">Cao độ địa hình</option>
                      <option value="boundary" className="bg-[#16191F]">Cắm mốc ranh mốc</option>
                      <option value="construction" className="bg-[#16191F]">Hoàn công hạ tầng</option>
                      <option value="subdivision" className="bg-[#16191F]">Đo tách thửa</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Diện tích khu vực (m2)</label>
                    <input
                      type="number"
                      value={newArea}
                      onChange={(e) => setNewArea(Number(e.target.value))}
                      className="w-full bg-[#0A0C10] border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:border-emerald-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Phân công cán bộ đo</label>
                    <select
                      value={newStaff}
                      onChange={(e) => setNewStaff(e.target.value)}
                      className="w-full bg-[#0A0C10] border border-white/10 rounded px-2 py-1.5 text-xs text-white outline-none cursor-pointer"
                    >
                      <option value="" className="bg-[#16191F]">Chọn cán bộ chính</option>
                      {users.map(u => (
                        <option key={u.id} value={u.id} className="bg-[#16191F]">{u.fullName} ({u.role})</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">Địa Chỉ / Vị trí đất cần do vẽ (*)</label>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder="Địa chỉ chi tiết phục vụ cán bộ thực địa đối soát vị trí..."
                    className="w-full bg-[#0A0C10] border border-white/10 rounded px-2.5 py-1.5 text-xs text-white placeholder:text-slate-650 focus:border-emerald-500 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">Nội dung ghi chú đo đạc</label>
                  <textarea
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    rows={2}
                    placeholder="Mô tả cụ thể yêu cầu của chủ nhà hoặc chủ đầu tư..."
                    className="w-full bg-[#0A0C10] border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:border-emerald-500 outline-none search-dark-color"
                  />
                </div>

                <div className="flex justify-end gap-2 border-t border-white/5 pt-3">
                  <button
                    type="button"
                    onClick={() => setIsAdding(false)}
                    className="px-3.5 py-1.5 bg-[#0A0C10] hover:bg-white/5 border border-white/10 text-slate-300 rounded text-xs transition-colors cursor-pointer"
                  >
                    Xem xét lại
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs transition-colors cursor-pointer font-semibold"
                  >
                    Khởi tạo hợp đồng
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* List of Contracts Grid */}
        <div className="space-y-3">
          {filteredContracts.length > 0 ? (
            filteredContracts.map((contract) => {
              const assignedUser = users.find(u => u.id === contract.assignedStaffId);
              const isOverdue = contract.status !== 'completed' && contract.status !== 'cancelled' && new Date(contract.deadlineDate) < new Date('2026-05-29');
              
              const statusColors: {[key in ContractStatus]: string} = {
                pending: 'bg-[#0F1115] text-[#94A3B8] border-white/5',
                measuring: 'bg-sky-500/10 text-sky-400 border-sky-500/25',
                drafting: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/25',
                reviewing: 'bg-amber-500/10 text-amber-400 border-amber-500/25',
                completed: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
                cancelled: 'bg-rose-500/10 text-rose-400 border-rose-500/25'
              };

              const statusLabels: {[key in ContractStatus]: string} = {
                pending: 'Chờ triển khai',
                measuring: 'Đo thực địa',
                drafting: 'Vẽ nội nghiệp',
                reviewing: 'Đang thẩm định',
                completed: 'Đã hoàn thành',
                cancelled: 'Hủy hồ sơ'
              };

              return (
                <div 
                  key={contract.id}
                  onClick={() => {
                    setActiveContractId(contract.id);
                    onClearSelectedContract();
                  }}
                  className={`rounded-xl border p-4 shadow-xl cursor-pointer transition-all duration-200 ${
                    activeContractId === contract.id 
                      ? 'bg-[#1E2530] border-emerald-500/60 ring-2 ring-emerald-500/20' 
                      : isOverdue ? 'border-rose-500/30 bg-rose-950/10 hover:border-rose-500/50' : 'bg-[#16191F] border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded leading-none">
                          {contract.id}
                        </span>
                        
                        <span className={`text-[10px] font-bold border px-2 py-0.5 rounded-full leading-none shrink-0 ${statusColors[contract.status]}`}>
                          {statusLabels[contract.status]}
                        </span>

                        {isOverdue && (
                          <span className="bg-rose-500/10 text-rose-400 border border-rose-500/20 text-[10px] font-bold px-2 py-0.5 rounded-full animate-pulse shrink-0 flex items-center gap-0.5">
                            <AlertTriangle size={9} /> Trễ Hạn
                          </span>
                        )}

                        <span className="text-[10.5px] text-slate-450 font-mono">
                          Ký kết: {contract.signedDate}
                        </span>
                      </div>

                      <h3 className="font-semibold text-[#F8FAFC] text-sm hover:text-emerald-400 transition-colors">
                        {contract.name}
                      </h3>

                      <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-[#94A3B8]">
                        <span>Chủ đất: <strong className="text-slate-200">{contract.customerName}</strong></span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={11} className="text-slate-500" />
                          <span className="max-w-[180px] truncate">{contract.location}</span>
                        </span>
                        {contract.areaSize && (
                          <span className="text-[#94A3B8] font-medium">DT: {contract.areaSize} m²</span>
                        )}
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-end gap-2 justify-between w-full sm:w-auto shrink-0 border-t sm:border-t-0 border-white/5 pt-2.5 sm:pt-0">
                      <div className="text-right text-xs">
                        <p className="text-[10px] text-slate-500 font-medium leading-none">Giá Trị Doanh Số</p>
                        <p className="font-bold text-emerald-400 mt-1 leading-none font-mono">
                          {contract.value.toLocaleString('vi-VN')} VND
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 mt-0.5">
                        {/* Compact assignment info */}
                        <div className="text-right">
                          <p className="text-[10px] text-emerald-500 font-medium leading-none">Phụ trách</p>
                          <p className="text-[11px] text-slate-300 mt-1 leading-none font-semibold">{assignedUser?.fullName.split(' ').pop() || 'Chưa nhận'}</p>
                        </div>
                        {assignedUser?.avatarUrl ? (
                          <img src={assignedUser.avatarUrl} alt="" className="w-5 h-5 rounded-full ring-2 ring-emerald-500/20" />
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-[#16191F] border border-white/10 flex items-center justify-center text-[9px] font-bold text-slate-300">
                            CB
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Progress Indicator Panel */}
                  <div className="mt-3.5 pt-3 border-t border-dashed border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2 flex-1">
                      <div className="w-full bg-[#0A0C10] h-2 rounded-full overflow-hidden shrink-0 max-w-[150px]">
                        <div 
                          className="bg-gradient-to-r from-emerald-500 to-cyan-500 h-full rounded-full transition-all duration-300" 
                          style={{ width: `${contract.progress}%` }}
                        />
                      </div>
                      <span className="font-bold text-slate-300 font-mono text-[11px]">{contract.progress}% hoàn thành</span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 text-slate-400 text-[11px]">
                      <span className="inline-flex items-center gap-1">
                        <Paperclip size={11} className="text-slate-500" /> {contract.documents.length} Hồ sơ số
                      </span>
                      <span>Hạn bàn giao: <strong className={isOverdue ? 'text-rose-455 font-bold' : 'text-slate-300'}>{contract.deadlineDate}</strong></span>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-[#16191F] border border-white/5 rounded-xl p-12 text-center space-y-2">
              <FileText className="text-slate-500 mx-auto" size={40} />
              <h4 className="font-semibold text-slate-300">Không tìm thấy hợp đồng phù hợp</h4>
              <p className="text-xs text-slate-500">Hãy thử nhập lại cụm từ tìm kiếm hoặc thay đổi phân bộ trạng thái lọc lọc.</p>
            </div>
          )}
        </div>
      </div>

      {/* Detail Column (Sidebar) */}
      <div className="xl:col-span-1">
        {activeContract ? (
          <motion.div 
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-[#16191F] rounded-xl border border-white/5 p-5 shadow-2xl space-y-5 sticky top-6"
          >
            {/* Header info */}
            <div className="flex justify-between items-start pb-4 border-b border-white/5">
              <div className="space-y-1">
                <span className="text-[10px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-bold font-mono">
                  {activeContract.id}
                </span>
                <h3 className="font-bold text-[#F8FAFC] text-sm leading-snug">
                  {activeContract.name}
                </h3>
              </div>
              <button 
                onClick={() => {
                  setActiveContractId(null);
                  onClearSelectedContract();
                }} 
                className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded bg-[#0A0C10] border border-white/5 cursor-pointer"
              >
                Đóng
              </button>
            </div>

            {/* Core statistics cards */}
            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-slate-400">Chủ Sử Dụng Đất:</span>
                <span className="font-bold text-slate-200">{activeContract.customerName}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-slate-400">Liên hệ khách hàng:</span>
                <span className="font-semibold text-emerald-400 flex items-center gap-1 font-mono">
                  {activeContract.customerPhone}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-slate-400">Nghiệp vụ đo đạc:</span>
                <span className="font-bold text-slate-300 uppercase text-[10.5px]">
                  {typeMap[activeContract.surveyType] || activeContract.surveyType}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-slate-400">Trị giá đo phác:</span>
                <span className="font-bold text-emerald-405 font-mono">{activeContract.value.toLocaleString('vi-VN')} VND</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-slate-400">Mức phân công:</span>
                <div className="flex items-center gap-1">
                  <select
                    value={activeContract.assignedStaffId}
                    onChange={(e) => assignStaffToContract(activeContract.id, e.target.value)}
                    className="bg-[#0A0C10] border border-white/10 py-0.5 px-1.5 rounded text-[11px] text-slate-200 outline-none cursor-pointer"
                  >
                    {users.map(u => (
                      <option key={u.id} value={u.id} className="bg-[#16191F] text-white">{u.fullName}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Quick adjust progress sliders (Theo dõi tiến độ hồ sơ) */}
            <div className="p-3.5 bg-[#0A0C10] border border-white/5 rounded-xl space-y-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Thiết lập tiến trình nhanh thực địa</span>
              
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-400">Tiến độ xây dựng bản vẽ</span>
                  <span className="font-bold text-emerald-400">{activeContract.progress}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={activeContract.progress}
                  onChange={(e) => updateContractProgress(activeContract.id, Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                />
              </div>

              <div className="pt-2 flex justify-between gap-1.5">
                <button 
                  onClick={() => updateContractStatus(activeContract.id, 'measuring')}
                  className="flex-1 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-[10px] font-semibold text-sky-400 transition-colors cursor-pointer"
                >
                  Thực địa
                </button>
                <button 
                  onClick={() => updateContractStatus(activeContract.id, 'drafting')}
                  className="flex-1 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-[10px] font-semibold text-indigo-400 transition-colors cursor-pointer"
                >
                  Nội nghiệp
                </button>
                <button 
                  onClick={() => updateContractStatus(activeContract.id, 'completed')}
                  className="flex-1 py-1 bg-emerald-600 hover:bg-emerald-700 rounded text-[10px] font-bold text-white transition-colors cursor-pointer animate-pulse"
                >
                  Hoàn thành
                </button>
              </div>
            </div>

            {/* ELECTRONIC CABINET STORAGE (Lưu trữ hồ sơ điện tử) */}
            <div className="space-y-3.5">
              <div className="flex justify-between items-center pb-1.5 border-b border-white/5">
                <span className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1">
                  <Paperclip size={13} className="text-emerald-500" />
                  Kho Hồ Sơ Điện Tử ({activeContract.documents.length})
                </span>
                <button
                  type="button"
                  onClick={() => setIsUploading(!isUploading)}
                  className="text-[10.5px] text-emerald-400 hover:text-emerald-305 font-semibold cursor-pointer"
                >
                  Tải Lên File
                </button>
              </div>

              {/* simulated cloud upload */}
              {isUploading && (
                <form onSubmit={(e) => handleUploadDocument(e, activeContract.id)} className="p-3.5 bg-[#0F1115] border border-emerald-500/20 rounded-lg space-y-2.5">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-405 mb-1">Tên Tập Tin Cần Lưu Trữ</label>
                    <input
                      type="text"
                      placeholder="Sổ hồng_Lô 142.pdf / Bản vẽ địa chính.dwg"
                      value={uploadedFileName}
                      onChange={(e) => setUploadedFileName(e.target.value)}
                      className="w-full bg-[#0A0C10] border border-white/10 rounded px-2.5 py-1.5 text-xs text-white placeholder:text-slate-600 outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-semibold text-slate-405 mb-0.5">Phân loại file</label>
                      <select
                        value={uploadedFileType}
                        onChange={(e: any) => setUploadedFileType(e.target.value)}
                        className="bg-[#0A0C10] border border-white/10 rounded py-0.5 px-1 w-full text-xs text-white cursor-pointer outline-none"
                      >
                        <option value="legal">Pháp lý chủ quyền</option>
                        <option value="drawing">Bản vẽ thiết kế</option>
                        <option value="boundary">Biên bản giáp ranh</option>
                        <option value="field_note">Sổ thực địa</option>
                        <option value="report">Báo cáo nghiệm nghiệm</option>
                      </select>
                    </div>

                    <div className="flex items-end">
                      <button
                        type="submit"
                        className="w-full py-1 bg-emerald-600 hover:bg-emerald-750 text-white font-semibold text-xs rounded text-center transition-colors cursor-pointer"
                      >
                        Nộp Lưu Trữ
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {/* Lists of digital archives */}
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {activeContract.documents.length > 0 ? (
                  activeContract.documents.map((doc) => {
                    const docColors: {[key: string]: string} = {
                      legal: 'bg-rose-500/10 text-rose-400 border border-rose-500/20',
                      drawing: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
                      boundary: 'bg-amber-500/10 text-amber-500 border border-amber-500/20',
                      field_note: 'bg-slate-800 text-slate-405 border border-white/5',
                      report: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
                      other: 'bg-slate-800 text-slate-400 border border-white/5'
                    };

                    const docNames: {[key: string]: string} = {
                      legal: 'Pháp lý',
                      drawing: 'BV DWG',
                      boundary: 'Biên bản ranh',
                      field_note: 'Sổ đo địa',
                      report: 'Báo cáo mẫu',
                      other: 'Tài liệu khác'
                    };

                    return (
                      <div key={doc.id} className="p-2.5 bg-[#0F1115] border border-white/5 rounded-lg flex items-center justify-between text-xs gap-3">
                        <div className="space-y-1.5 truncate flex-1">
                          <span className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded-full inline-block leading-none ${docColors[doc.type]}`}>
                            {docNames[doc.type]}
                          </span>
                          <p className="font-semibold text-slate-250 truncate" title={doc.name}>
                            {doc.name}
                          </p>
                          <p className="text-[10px] text-slate-500 font-sans">
                            {doc.uploadedAt} • {doc.size} • {doc.uploadedBy.split(' ').pop()}
                          </p>
                        </div>
                        <a 
                          href="#download" 
                          onClick={(e) => { e.preventDefault(); alert(`Đã kích hoạt tải tập tin lưu trữ: ${doc.name}`); }}
                          className="p-1.5 hover:bg-white/10 rounded text-slate-400 hover:text-white shrink-0 cursor-pointer"
                          title="Tải tập tin bảo mật về"
                        >
                          <ExternalLink size={13} />
                        </a>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-6 text-slate-500 text-xs border border-dashed border-white/10 rounded-lg">
                    Chưa số hóa dữ liệu lưu trữ trực tuyến cho hợp đồng này.
                  </div>
                )}
              </div>
            </div>

            {/* Danger Zone Actions */}
            <div className="pt-2 border-t border-white/5 flex justify-between gap-2 text-xs">
              <button
                type="button"
                onClick={() => handleDeleteContract(activeContract.id)}
                className="py-1 px-2.5 text-rose-455 hover:bg-rose-500/10 rounded flex items-center justify-center gap-1 cursor-pointer font-medium ml-auto transition-colors"
                title="Xóa vĩnh viễn"
              >
                <Trash2 size={12} />
                Hủy bỏ hồ sơ
              </button>
            </div>
          </motion.div>
        ) : (
          <div className="bg-[#16191F]/40 border border-dashed border-white/10 rounded-xl p-12 text-center text-xs text-slate-500 sticky top-6 uppercase tracking-wide leading-relaxed">
            <Activity className="text-slate-700 mx-auto mb-3" size={32} />
            HÃY CHỌN MỘT HỘP ĐỒNG ĐO ĐẠC TRÊN DANH SÁCH ĐỂ KIỂM TRA TIẾN ĐỘ, TRAGE KHO HỒ SƠ ĐIỆN TỬ VÀ KHAI THÁC THÔNG TIN PHỤ TRÁCH CHI TIẾT.
          </div>
        )}
      </div>

    </div>
  );
}

// Translate table helper
const typeMap: {[key: string]: string} = {
  cadastral: 'Địa chính ranh đất',
  topographic: 'Cao độ địa hình',
  boundary: 'Cắm mốc thửa đất',
  construction: 'Hoàn công công trình',
  subdivision: 'Đo tách thửa'
};
