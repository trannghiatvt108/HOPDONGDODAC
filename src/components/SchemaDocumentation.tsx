/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { databaseSchemaDoc } from '../mockData';
import { Database, GitFork, ArrowRightLeft, PanelLeftClose, Layers, FileText, Smartphone, Laptop, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function SchemaDocumentation() {
  return (
    <div className="space-y-8 pb-12">
      {/* Page Header */}
      <div>
        <h2 className="text-xl font-semibold text-white tracking-tight">
          Thiết Kế Hệ Thống & Sơ Đồ Cơ Sở Dữ Liệu
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Bản đặc tả kỹ thuật kiến trúc phần mềm, sơ đồ thực thể mối quan hệ (ERD) và sơ đồ tổ chức dữ liệu chính thức phục vụ triển khai rộng rãi.
        </p>
      </div>

      {/* Database Schema Section */}
      <div className="bg-[#16191F] rounded-xl border border-white/5 shadow-2xl overflow-hidden">
        <div className="p-5 border-b border-white/5 bg-[#0F1115] flex items-center gap-3">
          <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
            <Database size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-white text-sm">Sơ Đồ Dữ Liệu Thực Thể Quan Hệ (Entity-Relationship Database)</h3>
            <p className="text-xs text-slate-400 font-sans mt-0.5">Mô tả cấu trúc bảng, kiểm soát ràng buộc và quan hệ khóa ngoại giữa các bảng/bộ sưu tập.</p>
          </div>
        </div>

        <div className="p-6">
          {/* Visual ERD Representation - Interactive Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative mb-8">
            {/* Table 1: Users */}
            <div className="border border-white/5 bg-[#0F1115] rounded-xl p-4 shadow-2xs hover:border-emerald-500/30 transition-all">
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-white/10">
                <span className="text-xs font-bold text-emerald-400 font-mono flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                  Table: users
                </span>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-medium px-1.5 py-0.5 rounded">Thành viên</span>
              </div>
              <ul className="space-y-2 text-xs font-mono">
                <li className="flex justify-between text-emerald-400 font-semibold text-[11px] bg-emerald-500/10 px-1 py-0.5 rounded">
                  <span>🔑 id</span>
                  <span>VARCHAR (PK)</span>
                </li>
                <li className="flex justify-between text-slate-350 text-[11px]">
                  <span>📧 email (unique)</span>
                  <span>VARCHAR</span>
                </li>
                <li className="flex justify-between text-slate-350 text-[11px]">
                  <span>🔒 password</span>
                  <span>VARCHAR</span>
                </li>
                <li className="flex justify-between text-slate-350 text-[11px]">
                  <span>👤 fullName</span>
                  <span>VARCHAR</span>
                </li>
                <li className="flex justify-between text-slate-350 text-[11px]">
                  <span>⚙️ role</span>
                  <span>ENUM (Role)</span>
                </li>
                <li className="flex justify-between text-slate-350 text-[11px]">
                  <span>🏢 department</span>
                  <span>VARCHAR</span>
                </li>
              </ul>
            </div>

            {/* Relation Lines Mocking */}
            <div className="hidden md:flex items-center justify-center">
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-mono text-slate-400 bg-[#0A0C10] px-2 py-0.5 border border-white/5 rounded-full mb-1">1 to N</span>
                <ArrowRightLeft size={18} className="text-emerald-400" />
                <span className="text-[9px] text-slate-500 font-mono mt-1 text-center max-w-[80px]">assignedStaffId</span>
              </div>
            </div>

            {/* Table 2: Contracts */}
            <div className="border border-white/5 bg-[#0F1115] rounded-xl p-4 shadow-2xs hover:border-emerald-500/30 transition-all md:col-span-1">
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-white/10">
                <span className="text-xs font-bold text-emerald-400 font-mono flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                  Table: contracts
                </span>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-medium px-1.5 py-0.5 rounded">Hợp đồng</span>
              </div>
              <ul className="space-y-2 text-xs font-mono">
                <li className="flex justify-between text-emerald-400 font-semibold text-[11px] bg-emerald-500/10 px-1 py-0.5 rounded">
                  <span>🔑 id</span>
                  <span>VARCHAR (PK)</span>
                </li>
                <li className="flex justify-between text-slate-350 text-[11px]">
                  <span>📝 name</span>
                  <span>VARCHAR</span>
                </li>
                <li className="flex justify-between text-slate-350 text-[11px]">
                  <span>👤 customerName</span>
                  <span>VARCHAR</span>
                </li>
                <li className="flex justify-between text-slate-350 text-[11px]">
                  <span>💰 value</span>
                  <span>DECIMAL</span>
                </li>
                <li className="flex justify-between text-emerald-400 font-medium text-[11px]">
                  <span>🔗 assignedStaffId</span>
                  <span>VARCHAR (FK)</span>
                </li>
                <li className="flex justify-between text-slate-350 text-[11px]">
                  <span>⚠️ deadlineDate</span>
                  <span>DATE</span>
                </li>
                <li className="flex justify-between text-slate-350 text-[11px]">
                  <span>📉 progress</span>
                  <span>INTEGER</span>
                </li>
              </ul>
            </div>

            {/* Relation Line 2 */}
            <div className="hidden md:flex items-center justify-center">
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-mono text-slate-400 bg-[#0A0C10] px-2 py-0.5 border border-white/5 rounded-full mb-1">Embedded</span>
                <ArrowRightLeft size={18} className="text-emerald-400" />
                <span className="text-[9px] text-slate-500 font-mono mt-1 text-center max-w-[80px]">documents []</span>
              </div>
            </div>

            {/* Sub Table 3: Documents */}
            <div className="border border-white/5 bg-[#0F1115] rounded-xl p-4 shadow-2xs hover:border-emerald-500/30 transition-all">
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-white/10">
                <span className="text-xs font-bold text-amber-400 font-mono flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                  Table: documents
                </span>
                <span className="text-[10px] bg-amber-500/10 text-amber-400 font-medium px-1.5 py-0.5 rounded">Tập tin đính kèm</span>
              </div>
              <ul className="space-y-2 text-xs font-mono">
                <li className="flex justify-between text-amber-400 font-semibold text-[11px] bg-amber-500/10 px-1 py-0.5 rounded">
                  <span>🔑 id</span>
                  <span>VARCHAR (PK)</span>
                </li>
                <li className="flex justify-between text-slate-350 text-[11px]">
                  <span>📄 name</span>
                  <span>VARCHAR</span>
                </li>
                <li className="flex justify-between text-slate-350 text-[11px]">
                  <span>🏷️ type</span>
                  <span>VARCHAR</span>
                </li>
                <li className="flex justify-between text-slate-350 text-[11px]">
                  <span>📅 uploadedAt</span>
                  <span>TIMESTAMP</span>
                </li>
                <li className="flex justify-between text-slate-350 text-[11px]">
                  <span>👤 uploadedBy</span>
                  <span>VARCHAR</span>
                </li>
                <li className="flex justify-between text-slate-350 text-[11px]">
                  <span>📥 downloadUrl</span>
                  <span>VARCHAR</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            {databaseSchemaDoc.collections.map((coll, idx) => (
              <div key={idx} className="border border-white/5 rounded-lg overflow-hidden">
                <div className="bg-[#0F1115] px-4 py-3 border-b border-white/5 flex justify-between items-center">
                  <span className="font-mono text-xs font-bold text-white">{coll.name}</span>
                  <span className="text-[11px] text-slate-400">{coll.description}</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#0A0C10] text-slate-400 uppercase text-[10px] tracking-wider border-b border-white/5">
                        <th className="py-2.5 px-4 font-semibold">Tên Trường (Field)</th>
                        <th className="py-2.5 px-4 font-semibold">Kiểu dữ liệu (Type)</th>
                        <th className="py-2.5 px-4 font-semibold">Điều Kiện (Key)</th>
                        <th className="py-2.5 px-4 font-semibold">Giải thích ý nghĩa chức năng</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {coll.fields.map((field, fIdx) => (
                        <tr key={fIdx} className="hover:bg-[#16191F]/40 transition-colors">
                          <td className="py-2 px-4 font-mono font-medium text-emerald-400">{field.name}</td>
                          <td className="py-2 px-4 font-mono text-sky-400 text-[11px]">{field.type}</td>
                          <td className="py-2 px-4">
                            <span className={`px-1.5 py-0.5 rounded text-[10px] border ${
                              field.key === 'Bắt buộc' || field.key === 'Duy nhất'
                                ? 'bg-rose-500/10 text-rose-400 border-rose-500/20 font-semibold'
                                : 'bg-[#0A0C10] text-slate-400 border-white/5'
                            }`}>
                              {field.key || 'Tùy chọn'}
                            </span>
                          </td>
                          <td className="py-2 px-4 text-slate-350 leading-relaxed">{field.desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interface Design Details Section */}
      <div className="bg-[#16191F] rounded-xl border border-white/5 shadow-2xl overflow-hidden">
        <div className="p-5 border-b border-white/5 bg-[#0F1115] flex items-center gap-3">
          <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
            <Layers size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-white text-sm">Bản Đặc Tả Thiết Kế Giao Diện Chi Tiết</h3>
            <p className="text-xs text-slate-400 font-sans mt-0.5">Tiêu chuẩn layouts, tính khả dụng và dẫn chứng luồng thao tác trên nền tảng web.</p>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-white/5 bg-[#0F1115] p-5 rounded-xl space-y-3.5">
              <h4 className="font-medium text-white text-sm flex items-center gap-2">
                <Laptop size={16} className="text-[#10B981]" />
                Tổng Thể Kiến Trúc Bố Cục (Web Desktop Grid)
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Ứng dụng sử dụng một hệ thống lưới **Responsive Adaptive Layout** được bảo vệ bằng màn chắn Xác Minh Đăng Nhập hai chiều (Client-side Router Lock). Bao gồm:
              </p>
              <ul className="space-y-2 text-xs text-slate-300 pl-4 list-decimal">
                <li><strong className="text-[#10B981]">Thanh Sidebar trái (Sản nghiệp)</strong>: Bố cục dọc tối giản chứa logo, bảng hiển thị cán bộ trực ban, và các thẻ danh mục luân chuyển (Quản lý Hồ sơ, Lịch đo đạc v.v.).</li>
                <li><strong className="text-[#10B981]">Thanh Topbar điều hướng</strong>: Hiển thị danh tính cán bộ đang vận hành kèm chức năng Đăng Xuất tức thì.</li>
                <li><strong className="text-[#10B981]">Vùng Nội dung Chính (Viewport)</strong>: Chiếm 80% màn hình, hiển thị nội dung tùy chỉnh cao cấp bằng thẻ lật (Tabbed Container) và bảng thu nạp hiệu chỉnh dạng bento-sheet.</li>
              </ul>
            </div>

            <div className="border border-white/5 bg-[#0F1115] p-5 rounded-xl space-y-3.5">
              <h4 className="font-medium text-white text-sm flex items-center gap-2">
                <Smartphone size={16} className="text-[#10B981]" />
                Hỗ Trợ Di Động & Thao Tác Ngoài Thực Địa
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Thiết kế đặc dụng để kỹ sư thực địa có thể dễ dàng kiểm tra lịch hẹn đo đất bằng điện thoại cá nhân ngay tại hiện trường đo đạc:
              </p>
              <ul className="space-y-2 text-xs text-slate-300 pl-4 list-decimal">
                <li><strong className="text-[#10B981]">Cảm ứng vân tay / Touch Targets dãn cách rộng</strong>: Đường biên nút ấn tương thích tuyệt đối cho kĩ sư mang găng tay bảo hộ (Đường kính chạm tối thiểu 44x44px).</li>
                <li><strong className="text-[#10B981]">Kho nén tài liệu di động tối ưu</strong>: Tìm kiếm và kích hoạt nhanh các văn bản giáp ranh hoặc sổ hồng đính kèm kể cả khi mạng 4G/LTE yếu ngoài thực trường.</li>
              </ul>
            </div>
          </div>

          <div className="bg-[#0F1115] rounded-xl p-5 border border-white/5 space-y-3">
            <h4 className="font-semibold text-white text-xs uppercase tracking-wider">
              Khung Quy Trình Nghiệp Vụ Tự Động Hóa (Engine Workflows)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
              <div className="bg-[#16191F] border border-white/5 p-3 rounded-lg shadow-3xs">
                <span className="text-[10px] bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded font-bold uppercase">Bước 1</span>
                <p className="text-xs font-semibold text-white mt-2">Đăng Ký & Nhận Việc</p>
                <p className="text-[10.5px] text-slate-400 mt-1 leading-snug">Hợp đồng đo đạc được cán bộ khởi tạo và phân công phụ trách.</p>
              </div>
              <div className="bg-[#16191F] border border-[#10B981]/10 p-3 rounded-lg shadow-3xs">
                <span className="text-[10px] bg-sky-500/10 text-sky-400 px-2 py-0.5 rounded font-bold uppercase">Bước 2</span>
                <p className="text-xs font-semibold text-white mt-2">Lên Lịch Đo Hiện Trường</p>
                <p className="text-[10.5px] text-slate-400 mt-1 leading-snug">Lập kế hoạch đo đạc bằng máy toàn đạc, quét mốc định vị RTK.</p>
              </div>
              <div className="bg-[#16191F] border border-white/5 p-3 rounded-lg shadow-3xs">
                <span className="text-[10px] bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded font-bold uppercase">Bước 3</span>
                <p className="text-xs font-semibold text-white mt-2">Xử Lý Phòng Bản Vẽ</p>
                <p className="text-[10.5px] text-slate-400 mt-1 leading-snug">Kỹ sư nội nghiệp vẽ bình đồ hiện trạng, biên tập địa chính.</p>
              </div>
              <div className="bg-[#16191F] border border-emerald-500/20 p-3 rounded-lg shadow-3xs">
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-bold uppercase">Bước 4</span>
                <p className="text-xs font-semibold text-white mt-2">Thẩm Định & Nghiệm Thu</p>
                <p className="text-[10.5px] text-slate-400 mt-1 leading-snug">Trình duyệt báo cáo kỹ thuật, hỗ trợ xuất báo cáo hoàn công.</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-emerald-400 text-xs font-medium bg-emerald-500/5 border border-emerald-500/15 p-3 rounded-lg">
            <CheckCircle2 size={16} className="text-[#10B981]" />
            <span>Mọi giao thức kết nối được mô hình hóa theo kiến trúc nguyên bản giúp ứng dụng sẵn sàng kết nối vào cơ sở dữ liệu Postgres / MongoDB thực tế của đơn vị.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
