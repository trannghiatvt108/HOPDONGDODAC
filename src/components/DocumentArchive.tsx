/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Contract, SurveyDocument } from '../types';
import { FolderOpen, Search, Download, FileText, CheckCircle, Clock, ShieldCheck, Tag, Eye } from 'lucide-react';
import { motion } from 'motion/react';

interface DocumentArchiveProps {
  contracts: Contract[];
}

export default function DocumentArchive({ contracts }: DocumentArchiveProps) {
  const [docTypeFilter, setDocTypeFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Extract all documents from all contracts
  const allDocs = contracts.reduce((acc: Array<SurveyDocument & { contractId: string; contractName: string }>, contract) => {
    const docsWithMeta = contract.documents.map(doc => ({
      ...doc,
      contractId: contract.id,
      contractName: contract.name
    }));
    return [...acc, ...docsWithMeta];
  }, []);

  const filteredDocs = allDocs.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doc.contractId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          doc.uploadedBy.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = docTypeFilter === 'all' ? true : doc.type === docTypeFilter;
    return matchesSearch && matchesType;
  });

  const getDocTypeLabel = (type: string) => {
    switch(type) {
      case 'legal': return 'Pháp lý sở đỏ';
      case 'drawing': return 'Bản vẽ CAD/DWG';
      case 'boundary': return 'Biên bản giáp ranh';
      case 'field_note': return 'Số liệu thực địa';
      case 'report': return 'Báo cáo hoàn công';
      default: return 'Khác';
    }
  };

  const docTypeColor = (type: string) => {
    switch(type) {
      case 'legal': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      case 'drawing': return 'bg-sky-500/10 text-sky-400 border-sky-500/20';
      case 'boundary': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'field_note': return 'bg-slate-500/10 text-slate-300 border-slate-500/20';
      case 'report': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      default: return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Page Header */}
      <div>
        <h2 className="text-xl font-semibold text-white tracking-tight">Thư Viện Lưu Trữ Hồ Sơ Số Hóa</h2>
        <p className="text-xs text-slate-400 mt-0.5">Kho tàng lưu giữ giấy tờ nhà đất, biên lai ký ranh, bản phối ghép thửa đất phục vụ mổ xẻ dữ liệu quy hoạch.</p>
      </div>

      {/* Stats Board */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Total Documents */}
        <div className="bg-[#16191F] p-5 rounded-xl border border-white/5 shadow-2xl flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-medium">Tổng File Đang Lưu</span>
            <div className="text-2xl font-bold font-mono text-white">{allDocs.length} Tệp</div>
            <p className="text-[10px] text-slate-500">Đồng bộ đám mây bảo mật</p>
          </div>
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
            <FolderOpen size={20} />
          </div>
        </div>

        {/* Legal documents */}
        <div className="bg-[#16191F] p-4 rounded-xl border border-white/5 shadow-2xl">
          <span className="text-xs text-slate-400">Giấy tờ pháp lý sổ hồng</span>
          <div className="text-xl font-bold text-rose-400 mt-1">{allDocs.filter(d => d.type === 'legal').length} bản sao</div>
          <span className="text-[10px] bg-rose-500/10 text-rose-400 px-1.5 py-0.2 rounded font-semibold inline-block mt-1">Lưu trữ số mộc đỏ</span>
        </div>

        {/* Boundary agreement sheets */}
        <div className="bg-[#16191F] p-4 rounded-xl border border-white/5 shadow-2xl">
          <span className="text-xs text-slate-400">Biên bản ký chấp nhận ranh</span>
          <div className="text-xl font-bold text-amber-400 mt-1">{allDocs.filter(d => d.type === 'boundary').length} bản ký</div>
          <span className="text-[10px] bg-amber-500/10 text-amber-400 px-1.5 py-0.2 rounded font-semibold inline-block mt-1">Kháng cáo tranh chấp</span>
        </div>

        {/* CAD drawings */}
        <div className="bg-[#16191F] p-4 rounded-xl border border-white/5 shadow-2xl">
          <span className="text-xs text-slate-400">Bản vẽ CAD địa chính (.dwg)</span>
          <div className="text-xl font-bold text-sky-400 mt-1">{allDocs.filter(d => d.type === 'drawing').length} bản vẽ</div>
          <span className="text-[10px] bg-sky-500/10 text-sky-400 px-1.5 py-0.2 rounded font-semibold inline-block mt-1">Lớp định vị AutoCAD</span>
        </div>
      </div>

      {/* Control panel and filters */}
      <div className="bg-[#16191F] p-4 rounded-xl border border-white/5 shadow-2xl flex flex-col md:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={15} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm kiếm hồ sơ theo tên file, mã hợp đồng hoặc người upload..."
            className="w-full bg-[#0A0C10] border border-white/10 focus:border-emerald-500 text-white rounded-lg pl-9 pr-4 py-2 text-xs outline-none"
          />
        </div>

        {/* Type Filter */}
        <div className="flex gap-2 shrink-0">
          <div className="flex items-center gap-1.5 bg-[#0A0C10] border border-white/10 px-2 rounded-lg text-xs">
            <Tag size={12} className="text-slate-450 ml-1" />
            <select
              value={docTypeFilter}
              onChange={(e) => setDocTypeFilter(e.target.value)}
              className="bg-transparent font-medium text-slate-300 py-1.5 px-1 outline-none cursor-pointer"
            >
              <option value="all" className="bg-[#16191F] text-white">Tất cả định dạng tập tin</option>
              <option value="legal" className="bg-[#16191F] text-white">Mộc đỏ pháp lý chủ quyền</option>
              <option value="drawing" className="bg-[#16191F] text-white">Bản vẽ kỹ thuật AutoCAD</option>
              <option value="boundary" className="bg-[#16191F] text-white">Biên bản xác định ranh giới</option>
              <option value="field_note" className="bg-[#16191F] text-white">Sổ thực địa đo đạc</option>
              <option value="report" className="bg-[#16191F] text-white">Báo cáo nghiệm thu hoàn công</option>
            </select>
          </div>
        </div>
      </div>

      {/* Document grid items */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDocs.length > 0 ? (
          filteredDocs.map((doc) => (
            <div 
              key={doc.id}
              className="bg-[#16191F] rounded-xl border border-white/5 p-4 hover:border-emerald-500/55 hover:shadow-2xl transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-1.5">
                <div className="flex justify-between items-start gap-2">
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded border ${docTypeColor(doc.type)}`}>
                    {getDocTypeLabel(doc.type)}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono font-bold">{doc.id}</span>
                </div>

                <h4 className="font-semibold text-white text-xs sm:text-sm line-clamp-2 select-all h-10 flex items-center" title={doc.name}>
                  {doc.name}
                </h4>

                <p className="text-[10.5px] text-emerald-400 font-mono font-medium">
                  Mã Hđ: <strong>{doc.contractId}</strong>
                </p>
                <p className="text-[11.5px] text-slate-400 line-clamp-1">
                  Dự án: {doc.contractName}
                </p>
              </div>

              <div className="border-t border-white/5 pt-3.5 flex justify-between items-center text-xs">
                <div className="text-left text-slate-400">
                  <p className="text-[10px]">Tải lên bởi: <strong className="text-slate-205">{doc.uploadedBy.split(' ').pop()}</strong></p>
                  <p className="text-[9.5px] text-slate-500 font-sans mt-0.5">{doc.uploadedAt} • {doc.size}</p>
                </div>

                <div className="flex gap-1.5 shrink-0">
                  <button
                    onClick={() => alert(`Đang hiển thị bản đồ / tài liệu kỹ thuật số: ${doc.name}`)}
                    className="p-1.5 bg-[#0A0C10] hover:bg-white/5 border border-white/10 rounded text-slate-300 hover:text-emerald-400 cursor-pointer"
                    title="Xem chi tiết ảo"
                  >
                    <Eye size={13} />
                  </button>
                  <button
                    onClick={() => alert(`Hệ thống đang tải tệp tin ${doc.name} (${doc.size}) về máy tính.`)}
                    className="p-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 rounded border border-emerald-500/25 cursor-pointer"
                    title="Tải tệp tin về máy"
                  >
                    <Download size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-[#16191F]/40 border border-dashed border-white/10 rounded-xl p-12 text-center space-y-2 col-span-full">
            <FolderOpen className="text-slate-600 mx-auto" size={44} />
            <h4 className="font-semibold text-slate-300">Không tìm thấy file nào được lưu trữ</h4>
            <p className="text-xs text-slate-500">Hãy thử nhập cụm từ tìm kiếm hoặc thay đổi định dạng lọc phân loại file.</p>
          </div>
        )}
      </div>

      {/* Standard cloud security warning footer */}
      <div className="p-4 bg-emerald-500/5 border border-emerald-500/15 rounded-xl flex items-start gap-3">
        <ShieldCheck className="text-emerald-500 shrink-0 mt-0.5" size={18} />
        <div className="space-y-1">
          <h4 className="text-xs font-bold text-emerald-400">CỐT LÕI BẢO MẬT CAO ĐỘ (SSL CLOUD ENCRYPTION)</h4>
          <p className="text-[11px] text-slate-450 leading-relaxed">
            Hệ quả địa chính vô cùng quan trọng đối với tài sản quốc gia và mâu thuẫn dân sự. Mọi thông tin sơ đồ thửa đất, tệp DWG hay ảnh xác lập biên bản ranh giới đều được hệ thống mã hóa dữ liệu 2 đầu cuối trước khi đưa lên máy chủ lưu trữ trực tuyến.
          </p>
        </div>
      </div>
    </div>
  );
}
