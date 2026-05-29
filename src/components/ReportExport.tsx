/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Contract, User } from '../types';
import { FileDown, Calendar, Notebook, Layers, Printer, ShieldCheck, CheckSquare, Sparkles, FileSpreadsheet } from 'lucide-react';
import { motion } from 'motion/react';

interface ReportExportProps {
  contracts: Contract[];
  users: User[];
  loggedInUser: User;
}

export default function ReportExport({ contracts, users, loggedInUser }: ReportExportProps) {
  const [reportType, setReportType] = useState<'contracts' | 'staff' | 'overdue'>('contracts');
  const [reportPeriod, setReportPeriod] = useState<'monthly' | 'quarterly' | 'yearly'>('monthly');
  const [includeDocuments, setIncludeDocuments] = useState(true);

  // Filter and compute data based on parameters
  const getReportSummary = () => {
    const totalCount = contracts.length;
    const completed = contracts.filter(c => c.status === 'completed');
    const ongoing = contracts.filter(c => c.status !== 'completed' && c.status !== 'cancelled');
    const overdue = contracts.filter(c => {
      if (c.status === 'completed' || c.status === 'cancelled') return false;
      return new Date(c.deadlineDate) < new Date('2026-05-29');
    });

    const totalValue = contracts.reduce((sum, c) => sum + c.value, 0);
    const completedValue = completed.reduce((sum, c) => sum + c.value, 0);

    return {
      totalCount,
      completedCount: completed.length,
      ongoingCount: ongoing.length,
      overdueCount: overdue.length,
      totalValue,
      completedValue
    };
  };

  const summary = getReportSummary();

  // EXCEL EXPORT (Simulated high fidelity CSV formatted for seamless Vietnamese rendering in Excel via UTF-8 BOM)
  const exportToExcel = () => {
    let csvContent = '\uFEFF'; // UTF-8 BOM to ensure Vietnamese characters are opened correctly in Microsoft Excel
    
    if (reportType === 'contracts') {
      csvContent += 'BÁO CÁO HỢP ĐỒNG ĐO ĐẠC ĐỊA CHÍNH VÀ TIẾN ĐỘ HỒ SƠ\r\n';
      csvContent += `Thời điểm xuất báo cáo: 29/05/2026\r\n`;
      csvContent += `Chu kỳ báo cáo: ${reportPeriod === 'monthly' ? 'Hàng tháng (Tháng 5/2026)' : reportPeriod === 'quarterly' ? 'Hàng quý (Quý II/2026)' : 'Hàng năm (Năm 2026)'}\r\n\r\n`;
      
      // Header
      csvContent += 'Mã Hợp Đồng,Tên Hồ Sơ,Họ Tên Khách Hàng,Số Điện Thoại,Giá Trị (VND),Ngày Ký,Hạn Bàn Giao,Trạng Thái,Tiến Độ (%),Vị Trí Đất,Số Tài Liệu Lưu Trữ\r\n';
      
      // Rows
      contracts.forEach(c => {
        const escapedName = `"${c.name.replace(/"/g, '""')}"`;
        const escapedCustomer = `"${c.customerName.replace(/"/g, '""')}"`;
        const escapedLoc = `"${c.location.replace(/"/g, '""')}"`;
        const statusMap: {[key: string]: string} = {
          pending: 'Chờ triển khai',
          measuring: 'Đang đo thực địa',
          drafting: 'Vẽ nội nghiệp',
          reviewing: 'Đang thẩm định',
          completed: 'Đã hoàn thành',
          cancelled: 'Đã huỷ'
        };
        const statusText = statusMap[c.status] || c.status;

        csvContent += `${c.id},${escapedName},${escapedCustomer},${c.customerPhone},${c.value},${c.signedDate},${c.deadlineDate},${statusText},${c.progress}%,${escapedLoc},${c.documents.length}\r\n`;
      });
    } else if (reportType === 'staff') {
      csvContent += 'BÁO CÁO HIỆU SUẤT VÀ PHÂN CÔNG CÔNG VIỆC CÁN BỘ ĐO ĐẠC\r\n';
      csvContent += `Thời điểm xuất báo cáo: 29/05/2026\r\n\r\n`;
      csvContent += 'Mã Nhân Viên,Họ Và Tên,Chức Vụ,Phòng Ban,Tổng Số Hợp Đồng Phụ Trách,Hợp Đồng Đang Xử Lý,Hợp Đồng Hoàn Thành,Hợp Đồng Trễ Hạn,Doanh Số Đóng Góp (VND)\r\n';

      users.filter(u => u.role === 'staff' || u.role === 'manager').forEach(u => {
        const staffContracts = contracts.filter(c => c.assignedStaffId === u.id);
        const active = staffContracts.filter(c => c.status !== 'completed' && c.status !== 'cancelled').length;
        const comp = staffContracts.filter(c => c.status === 'completed').length;
        const delay = staffContracts.filter(c => c.status !== 'completed' && c.status !== 'cancelled' && new Date(c.deadlineDate) < new Date('2026-05-29')).length;
        const val = staffContracts.reduce((sum, c) => sum + c.value, 0);

        csvContent += `${u.id},${u.fullName},${u.role === 'manager' ? 'Trưởng bộ phận' : 'Kỹ sư đo'},${u.department},${staffContracts.length},${active},${comp},${delay},${val}\r\n`;
      });
    } else {
      csvContent += 'DANG SÁCH HỒ SƠ BÁO ĐỘNG TRỄ HẠN ĐỐI SOÁT\r\n';
      csvContent += `Thời điểm xuất báo cáo: 29/05/2026\r\n\r\n`;
      csvContent += 'Mã Hợp Đồng,Tên Hồ Sơ,Chủ Sử Dụng Đất,Hạn Bàn Giao,Trễ Hạn (Ngày),Cán Bộ Phụ Trách,Số Điện Thoại Cán Bộ\r\n';

      const overdueList = contracts.filter(c => {
        if (c.status === 'completed' || c.status === 'cancelled') return false;
        return new Date(c.deadlineDate) < new Date('2026-05-29');
      });

      overdueList.forEach(c => {
        const staff = users.find(u => u.id === c.assignedStaffId);
        const daysDiff = Math.ceil((new Date('2026-05-29').getTime() - new Date(c.deadlineDate).getTime()) / (1000 * 365 * 24));
        csvContent += `${c.id},"${c.name}","${c.customerName}",${c.deadlineDate},${daysDiff},"${staff?.fullName || 'Chưa phân công'}",${staff?.phone || ''}\r\n`;
      });
    }

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    const fileLabel = reportType === 'contracts' ? 'bao_cao_hop_dong_do_dac' : reportType === 'staff' ? 'hieu_suat_can_bo' : 'bao_dong_tre_han_ho_so';
    link.setAttribute('download', `${fileLabel}_${reportPeriod}_2026.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // PDF EXPORT
  const exportToPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Page Header */}
      <div className="no-print">
        <h2 className="text-xl font-semibold text-white tracking-tight">Tự Động Hóa & Thiết Lập Báo Cáo Định Kỳ</h2>
        <p className="text-xs text-slate-400 mt-0.5">Sản lượng hiệu suất, chiết xuất báo cáo hoàn công, trích lục doanh thu kỹ thuật số để nộp xuất dữ liệu PDF/Excel sang bộ phận cấp trên.</p>
      </div>

      {/* Grid params for report configuration (Visible only inside browser, hidden during printing!) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 no-print">
        {/* Left side: parameters selection */}
        <div className="bg-[#16191F] rounded-xl border border-white/5 p-5 shadow-2xl space-y-5">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider pb-2 border-b border-white/5 flex items-center gap-1">
            <Sparkles size={13} className="text-emerald-400" />
            Cấu hình tham số báo cáo
          </h3>

          {/* Type of report */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-400">Nội dung báo cáo chiết xuất</label>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input 
                  type="radio" 
                  name="reportType" 
                  checked={reportType === 'contracts'} 
                  onChange={() => setReportType('contracts')}
                  className="accent-emerald-500"
                />
                Báo cáo tiến độ và doanh thu hợp đồng đo vẽ
              </label>
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input 
                  type="radio" 
                  name="reportType" 
                  checked={reportType === 'staff'} 
                  onChange={() => setReportType('staff')}
                  className="accent-emerald-500"
                />
                Báo cáo đánh giá hiệu suất phân công cán bộ
              </label>
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input 
                  type="radio" 
                  name="reportType" 
                  checked={reportType === 'overdue'} 
                  onChange={() => setReportType('overdue')}
                  className="accent-emerald-500"
                />
                Danh mục cảnh báo chậm tiến độ / trễ hạn
              </label>
            </div>
          </div>

          {/* Period options */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-400">Chu kỳ lập báo cáo</label>
            <select
              value={reportPeriod}
              onChange={(e: any) => setReportPeriod(e.target.value)}
              className="w-full bg-[#0A0C10] border border-white/10 text-white rounded px-2.5 py-1.5 text-xs outline-none cursor-pointer"
            >
              <option value="monthly" className="bg-[#16191F]">Định kỳ hàng tháng</option>
              <option value="quarterly" className="bg-[#16191F]">Báo cáo tổng hợp quý</option>
              <option value="yearly" className="bg-[#16191F]">Báo cáo tài chính tổng niên hạn</option>
            </select>
          </div>

          {/* Option toggles */}
          <div className="space-y-2 text-xs p-3 bg-[#0A0C10]/40 border border-white/5 rounded-lg">
            <span className="font-semibold text-slate-400 block uppercase text-[10px]">Tùy chỉnh tệp xuất</span>
            <label className="flex items-center gap-2 cursor-pointer text-slate-300">
              <input 
                type="checkbox" 
                checked={includeDocuments}
                onChange={() => setIncludeDocuments(!includeDocuments)}
                className="rounded accent-emerald-500"
              />
              Bao gồm thông tin hồ sơ lưu trữ điện tử
            </label>
          </div>

          {/* Export triggers */}
          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <button
              onClick={exportToExcel}
              className="py-2 px-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-lg"
            >
              <FileSpreadsheet size={14} />
              Excel (CSV)
            </button>
            <button
              onClick={exportToPDF}
              className="py-2 px-3 bg-[#0A0C10] hover:bg-white/5 border border-white/10 text-white font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Printer size={14} />
              Xuất PDF / In
            </button>
          </div>
        </div>

        {/* Right side: quick stats summaries preview */}
        <div className="bg-[#16191F] rounded-xl border border-white/5 p-5 shadow-2xl lg:col-span-2 space-y-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider pb-2 border-b border-white/5 flex items-center gap-1">
            <Notebook size={14} className="text-emerald-400" />
            Nhật ký tóm tắt kết quả nghiệp vụ (Tháng 5/2026)
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
            <div className="bg-[#0A0C10] p-3 rounded-lg border border-white/5">
              <span className="text-slate-400 block font-medium">Hợp đồng phục vụ:</span>
              <strong className="text-slate-300 text-sm font-mono mt-1 block">{summary.totalCount} hồ sơ</strong>
            </div>
            <div className="bg-[#0A0C10] p-3 rounded-lg border border-white/5">
              <span className="text-slate-400 block font-medium">Hoàn công mốc ranh:</span>
              <strong className="text-emerald-400 text-sm font-mono mt-1 block">{summary.completedCount} hồ sơ</strong>
            </div>
            <div className="bg-[#0A0C10] p-3 rounded-lg border border-white/5">
              <span className="text-slate-400 block font-medium">Đang triển khai đo:</span>
              <strong className="text-sky-450 text-sm font-mono mt-1 block">{summary.ongoingCount} hồ sơ</strong>
            </div>
            <div className="bg-[#0A0C10] p-3 rounded-lg border border-white/5">
              <span className="text-slate-400 block font-medium">Giá trị nộp ngân sách số:</span>
              <strong className="text-white text-xs font-mono mt-1 block">{(summary.totalValue).toLocaleString('vi-VN')} đ</strong>
            </div>
            <div className="bg-[#0A0C10] p-3 rounded-lg border border-white/5">
              <span className="text-emerald-450 block font-semibold">Tài nguyên tất toán:</span>
              <strong className="text-emerald-400 text-xs font-mono mt-1 block">{(summary.completedValue).toLocaleString('vi-VN')} đ</strong>
            </div>
            <div className="bg-rose-500/5 p-3 rounded-lg border border-rose-500/15">
              <span className="text-rose-400 block font-semibold font-sans">Trễ nộp hồ sơ:</span>
              <strong className={`text-xs font-mono mt-1 block ${summary.overdueCount > 0 ? 'text-rose-400 animate-pulse font-bold' : 'text-slate-500'}`}>
                {summary.overdueCount} hồ sơ
              </strong>
            </div>
          </div>

          <div className="p-3.5 bg-emerald-500/5 border border-emerald-500/15 rounded-lg flex items-center gap-2">
            <ShieldCheck className="text-emerald-400 shrink-0" size={16} />
            <span className="text-[11px] text-slate-305 leading-snug">Lưu ý: Sử dụng tính năng "Xuất PDF / In" để hệ thống mở khung in trình bày trang mộc đạt chuẩn công văn pháp lý của Bộ Tài Nguyên và Môi Trường.</span>
          </div>
        </div>
      </div>

      {/* PRINT PREVIEW TEMPLATE SHEET (Always rendered visually inside app, and specifically formatted for printable paper using CSS!) */}
      <div className="bg-white border border-slate-300 p-8 shadow-sm rounded-xl space-y-6 max-w-4xl mx-auto print-card">
        {/* Printable Official Letterhead */}
        <div className="flex justify-between items-start border-b-2 border-slate-900 pb-4">
          <div className="text-center space-y-1 w-1/2">
            <h4 className="text-xs font-bold text-slate-800 tracking-wide uppercase border-b border-transparent">CHI NHÁNH VĂN PHÒNG ĐĂNG KÝ ĐẤT ĐAI KHU VỰC TRẦN VĂN THỜI</h4>
            <p className="text-[10px] text-slate-500">BỘ PHẬN ĐO ĐẠC - BẢN ĐỒ VÀ CƠ SỞ DỮ LIỆU</p>
            <p className="text-[9px] text-slate-400 font-mono">Số báo cáo: BC-2026/VPĐK-TVT</p>
          </div>
          <div className="text-center space-y-1 w-1/2">
            <h4 className="text-xs font-bold text-slate-800 tracking-wide uppercase">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</h4>
            <p className="text-[10px] font-semibold text-slate-700">Độc lập - Tự do - Hạnh phúc</p>
            <p className="text-[9.5px] text-slate-500 italic">Trần Văn Thời, ngày 29 tháng 05 năm 2026</p>
          </div>
        </div>

        {/* Report Title */}
        <div className="text-center space-y-1.5 my-4">
          <h3 className="text-base md:text-lg font-extrabold text-slate-900 uppercase">
            {reportType === 'contracts' 
              ? 'BÁO CÁO TOÀN DIỆN HỢP ĐỒNG ĐO ĐẠC ĐỊA CHÍNH' 
              : reportType === 'staff' 
                ? 'BÁO CÁO ĐÁNH GIÁ NĂNG LỰC PHÂN CÔNG KHỐI LƯỢNG KỸ THUẬT' 
                : 'BÁO CÁO CÁC HỒ SƠ ĐÒ ĐẠC BÁO ĐỘNG CHẬM TIẾN ĐỘ CHU KỲ'}
          </h3>
          <p className="text-[11px] text-slate-500 italic">
            Chu kỳ thực hiện: {reportPeriod === 'monthly' ? 'Báo cáo tháng 5/2026' : reportPeriod === 'quarterly' ? 'Trong Quý II năm 2026' : 'Trong niên hạn 2026'}
          </p>
        </div>

        {/* Dynamic printable content */}
        <div>
          {reportType === 'contracts' ? (
            /* PRINT CONTRACTS TABLE */
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[10.5px]">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-300 text-slate-850 font-bold">
                    <th className="py-2 px-3">Mã Hđ</th>
                    <th className="py-2 px-3">Tên Hồ Sơ Nghiệp Vụ</th>
                    <th className="py-2 px-3">Chủ Đất</th>
                    <th className="py-2 px-3">Ngày Ký</th>
                    <th className="py-2 px-3 text-right">Trị Giá (VND)</th>
                    <th className="py-2 px-3">Tiến Độ</th>
                    <th className="py-2 px-3">Trạng Thái</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {contracts.map(c => {
                    const statusNames: {[key: string]: string} = {
                      pending: 'Chờ giao việc',
                      measuring: 'Đo thực địa',
                      drafting: 'Vẽ bản vẽ',
                      reviewing: 'Thẩm định',
                      completed: 'Xong/Phê duyệt',
                      cancelled: 'Tạm huỷ'
                    };
                    return (
                      <tr key={c.id}>
                        <td className="py-2 px-3 font-mono font-bold text-slate-705">{c.id}</td>
                        <td className="py-2 px-3 font-medium text-slate-800 max-w-[150px] truncate">{c.name}</td>
                        <td className="py-2 px-3">{c.customerName}</td>
                        <td className="py-2 px-3">{c.signedDate}</td>
                        <td className="py-2 px-3 text-right font-mono">{c.value.toLocaleString('vi-VN')}</td>
                        <td className="py-2 px-3 font-mono font-bold">{c.progress}%</td>
                        <td className="py-2 px-3 font-medium text-indigo-805">{statusNames[c.status] || c.status}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : reportType === 'staff' ? (
            /* PRINT STAFF PERFORMANCE TABLE */
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[11px]">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-300 text-slate-850 font-bold">
                    <th className="py-2 px-3">Mã CB</th>
                    <th className="py-2 px-3">Họ Tên Cán Bộ</th>
                    <th className="py-2 px-3">Bộ Phận Phòng Ban</th>
                    <th className="py-2 px-3 text-center">Tổng Hđ Phụ Trách</th>
                    <th className="py-2 px-3 text-center">Đang Xử Lý</th>
                    <th className="py-2 px-3 text-center">Hoàn Thành</th>
                    <th className="py-2 px-3 text-center">Trễ Hạn</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {users.filter(u => u.role === 'staff' || u.role === 'manager').map(u => {
                    const staffContracts = contracts.filter(c => c.assignedStaffId === u.id);
                    const active = staffContracts.filter(c => c.status !== 'completed' && c.status !== 'cancelled').length;
                    const comp = staffContracts.filter(c => c.status === 'completed').length;
                    const delay = staffContracts.filter(c => c.status !== 'completed' && c.status !== 'cancelled' && new Date(c.deadlineDate) < new Date('2026-05-29')).length;

                    return (
                      <tr key={u.id}>
                        <td className="py-2 px-3 font-mono font-bold text-slate-700">{u.id}</td>
                        <td className="py-2 px-3 font-bold text-slate-800">{u.fullName}</td>
                        <td className="py-2 px-3 text-slate-600">{u.department}</td>
                        <td className="py-2 px-3 font-mono text-center font-bold">{staffContracts.length}</td>
                        <td className="py-2 px-3 font-mono text-center text-sky-655">{active}</td>
                        <td className="py-2 px-3 font-mono text-center text-emerald-650">{comp}</td>
                        <td className="py-2 px-3 font-mono text-center text-rose-655">{delay}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            /* PRINT OVERDUE WARNING LIST */
            <div className="space-y-3">
              <p className="text-[11px] text-rose-700 font-bold uppercase">Phần cảnh cáo khẩn cấp từ phòng giám định chất lượng:</p>
              <table className="w-full text-left border-collapse text-[11px]">
                <thead>
                  <tr className="bg-rose-50 border-b border-rose-300 text-rose-905 font-bold">
                    <th className="py-2 px-3">Mã Hđ</th>
                    <th className="py-2 px-3">Tên Dự Án Lịch Vẽ</th>
                    <th className="py-2 px-3">Chủ Sử Dụng</th>
                    <th className="py-2 px-3">Hạn Phê Duyệt</th>
                    <th className="py-2 px-3 text-right">Trễ Hạn</th>
                    <th className="py-2 px-3">Cán Bộ Phụ Trách</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {contracts
                    .filter(c => c.status !== 'completed' && c.status !== 'cancelled' && new Date(c.deadlineDate) < new Date('2026-05-29'))
                    .map(c => {
                      const staff = users.find(u => u.id === c.assignedStaffId);
                      const daysDiff = Math.ceil((new Date('2026-05-29').getTime() - new Date(c.deadlineDate).getTime()) / (1000 * 3600 * 24));
                      return (
                        <tr key={c.id}>
                          <td className="py-2 px-3 font-mono font-bold text-rose-700">{c.id}</td>
                          <td className="py-2 px-3 font-medium text-slate-800">{c.name}</td>
                          <td className="py-2 px-3">{c.customerName}</td>
                          <td className="py-2 px-3 text-[10.5px] font-mono text-slate-500">{c.deadlineDate}</td>
                          <td className="py-2 px-3 text-right font-mono font-bold text-rose-650">{daysDiff} ngày</td>
                          <td className="py-2 px-3 font-bold">{staff?.fullName || 'Chưa nhận việc'}</td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Printable Official Signatures Panel */}
        <div className="grid grid-cols-2 text-center pt-10 text-[11px] font-sans">
          <div className="space-y-0.5">
            <h4 className="font-semibold text-slate-400">NGƯỜI LẬP BIỂU</h4>
            <p className="text-[9.5px] text-slate-400">(Ký, ghi rõ họ tên cụ thể)</p>
            <div className="h-16" />
            <p className="font-bold text-slate-700">{loggedInUser.fullName}</p>
          </div>
          <div className="space-y-0.5">
            <h4 className="font-bold text-slate-800">GIÁM ĐỐC CHI NHÁNH DUYỆT</h4>
            <p className="text-[9.5px] text-slate-400 font-medium">(Ký tên và đóng mộc đỏ xác thực)</p>
            <div className="h-16" />
            <p className="font-extrabold text-slate-900">Giám Đốc Chi Nhánh</p>
          </div>
        </div>
      </div>
    </div>
  );
}
