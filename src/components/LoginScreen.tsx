/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { mockUsers } from '../mockData';
import { Shield, Key, Eye, EyeOff, UserPlus, ClipboardCheck, Users, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginScreenProps {
  onLoginSuccess: (user: User) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<UserRole>('staff');
  const [department, setDepartment] = useState('Đội Đo Đạc Bản Đồ');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Local storage user listing check
  const getUsersFromStorage = (): User[] => {
    const local = localStorage.getItem('survey_users');
    if (local) {
      try { return JSON.parse(local); } catch { return mockUsers; }
    } else {
      localStorage.setItem('survey_users', JSON.stringify(mockUsers));
      return mockUsers;
    }
  };

  const registerUserInStorage = (newUser: User) => {
    const list = getUsersFromStorage();
    list.push(newUser);
    localStorage.setItem('survey_users', JSON.stringify(list));
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    
    if (!email || !password) {
      setErrorMessage('Vui lòng điền đầy đủ email và mật khẩu.');
      return;
    }

    const currentUsers = getUsersFromStorage();
    const user = currentUsers.find(u => u.email.toLowerCase() === email.toLowerCase().trim());
    
    if (!user) {
      setErrorMessage('Tài khoản không tồn tại. Vui lòng đăng ký mới hoặc sử dụng tài khoản mẫu.');
      return;
    }
    
    // In actual production, check hashed password. For high fidelity, simulate success
    // with password matching the pattern (or 'admin123', 'quanly123', 'nv123' etc.)
    if (password.length < 5) {
      setErrorMessage('Mật khẩu chưa chính xác (phải tối thiểu 5 ký tự).');
      return;
    }

    // Success login
    onLoginSuccess(user);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!email || !password || !fullName || !phone) {
      setErrorMessage('Vui lòng điền đầy đủ tất cả các trường có dấu (*).');
      return;
    }

    const currentUsers = getUsersFromStorage();
    if (currentUsers.some(u => u.email.toLowerCase() === email.toLowerCase().trim())) {
      setErrorMessage('Email này đã được đăng ký trong hệ thống.');
      return;
    }

    const newCreatedUser: User = {
      id: `USR-${Math.floor(1000 + Math.random() * 9000)}`,
      email: email.trim(),
      fullName: fullName.trim(),
      role: role,
      phone: phone.trim(),
      department: department,
      status: 'active'
    };

    registerUserInStorage(newCreatedUser);
    setSuccessMessage('Đăng ký tài khoản thành công! Bạn có thể đăng nhập ngay.');
    
    // Autofill login and switch back
    setEmail(newCreatedUser.email);
    setIsRegistering(false);
  };

  const fillQuickCredential = (roleType: 'admin' | 'manager' | 'staff') => {
    setErrorMessage('');
    setSuccessMessage('');
    if (roleType === 'admin') {
      setEmail('admin@do-dac.gov.vn');
      setPassword('admin123');
    } else if (roleType === 'manager') {
      setEmail('quanly@do-dac.gov.vn');
      setPassword('quanly123');
    } else {
      setEmail('cuong@do-dac.gov.vn');
      setPassword('nv123');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-radial from-slate-900 via-slate-950 to-black p-4 relative overflow-hidden">
      {/* Decorative Cadastral Coordinate Network Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none select-none">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="emerald" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="absolute -top-32 -left-32 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-2xl relative z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="inline-flex p-3 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 text-white shadow-lg mb-4">
            <ClipboardCheck size={28} />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-white font-sans text-center">
            HỆ THỐNG ĐO ĐẠC ĐỊA CHÍNH
          </h1>
          <p className="text-xs text-emerald-400 font-mono mt-1 tracking-widest uppercase">
            GEODETIC & LAND SURVEYING CONTRACTS
          </p>
        </div>

        {errorMessage && (
          <div className="mb-4 p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm rounded-lg flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-rose-500 rounded-full shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div className="mb-4 p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm rounded-lg flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {!isRegistering ? (
          /* LOGIN FORM */
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1.5">
                Email Công Vụ *
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="vi_du@do-dac.gov.vn"
                  className="w-full bg-slate-950/60 border border-slate-850 focus:border-emerald-500 rounded-lg px-3.5 py-2.5 text-sm text-slate-200 placeholder:text-slate-600 outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Mật khẩu công vụ *
                </label>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950/60 border border-slate-850 focus:border-emerald-500 rounded-lg pl-3.5 pr-10 py-2.5 text-sm text-slate-200 placeholder:text-slate-650 outline-none transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-550 hover:text-slate-350 cursor-pointer"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-lg font-medium text-sm transition-all focus:outline-none shadow-md shadow-emerald-900/20 flex justify-center items-center gap-2 cursor-pointer mt-4"
            >
              <Key size={16} />
              Đăng Nhập Hệ Thống
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsRegistering(true);
                  setErrorMessage('');
                  setSuccessMessage('');
                }}
                className="text-xs text-indigo-400 hover:text-indigo-300 font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                <UserPlus size={12} />
                Chưa có tài khoản công vụ? Đăng ký tại đây
              </button>
            </div>

            {/* Quick credentials helper for tester */}
            <div className="border-t border-slate-850/50 pt-5 mt-6">
              <p className="text-[11px] text-slate-500 font-medium text-center mb-3 flex items-center justify-center gap-1.5 uppercase tracking-wide">
                <Shield size={11} />
                Chọn nhanh tài khoản kiểm thử hệ thống:
              </p>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => fillQuickCredential('admin')}
                  className="py-1.5 px-2 bg-slate-950 border border-slate-800 hover:border-emerald-500 rounded-md text-[11px] text-slate-300 hover:text-white transition-colors cursor-pointer text-center"
                >
                  Ban Giám đốc (Admin)
                </button>
                <button
                  type="button"
                  onClick={() => fillQuickCredential('manager')}
                  className="py-1.5 px-2 bg-slate-950 border border-slate-800 hover:border-emerald-500 rounded-md text-[11px] text-slate-300 hover:text-white transition-colors cursor-pointer text-center"
                >
                  Trưởng phòng (Manager)
                </button>
                <button
                  type="button"
                  onClick={() => fillQuickCredential('staff')}
                  className="py-1.5 px-2 bg-slate-950 border border-slate-800 hover:border-emerald-500 rounded-md text-[11px] text-slate-300 hover:text-white transition-colors cursor-pointer text-center"
                >
                  Đo Đạc (Staff)
                </button>
              </div>
            </div>
          </form>
        ) : (
          /* REGISTRATION FORM */
          <form onSubmit={handleRegister} className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">
                Họ và Tên Cán Bộ *
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nguyễn Văn A"
                className="w-full bg-slate-950/60 border border-slate-850 focus:border-emerald-500 rounded-lg px-3.5 py-2 text-sm text-slate-200 placeholder:text-slate-650 outline-none transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">
                Email Công Vụ Đăng Ký *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nguyenvana@do-dac.gov.vn"
                className="w-full bg-slate-950/60 border border-slate-850 focus:border-emerald-500 rounded-lg px-3.5 py-2 text-sm text-slate-200 placeholder:text-slate-650 outline-none transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">
                Số Điện Thoại Nhận Tin Trễ Hạn *
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="09xx.xxx.xxx"
                className="w-full bg-slate-950/60 border border-slate-850 focus:border-emerald-500 rounded-lg px-3.5 py-2 text-sm text-slate-200 placeholder:text-slate-650 outline-none transition-colors"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">
                  Chức Danh Công Vụ
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full bg-slate-950/60 border border-slate-850 focus:border-emerald-500 rounded-lg px-3 py-2 text-xs text-slate-200 outline-none cursor-pointer"
                >
                  <option value="staff" className="bg-slate-900">Kỹ Thuật Thực Địa</option>
                  <option value="manager" className="bg-slate-900">Chỉ Huy Xử Lý Bản Vẽ</option>
                  <option value="admin" className="bg-slate-900">Lãnh Đạo Phê Duyệt</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">
                  Phòng Khoa Đơn Vị
                </label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="Phòng Đo Đạc Địa Chính"
                  className="w-full bg-slate-950/60 border border-slate-850 focus:border-emerald-500 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder:text-slate-650 outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">
                Thiết Lập Mật Khẩu (Bảo Mật) *
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mật khẩu từ 5 ký tự trở lên"
                className="w-full bg-slate-950/60 border border-slate-850 focus:border-emerald-500 rounded-lg px-3.5 py-2 text-sm text-slate-200 placeholder:text-slate-650 outline-none transition-colors"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white rounded-lg font-medium text-sm transition-all focus:outline-none shadow-md shadow-indigo-900/20 flex justify-center items-center gap-2 cursor-pointer mt-3"
            >
              <UserPlus size={16} />
              Đăng Ký Thành Viên Hệ Thống
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsRegistering(false);
                  setErrorMessage('');
                  setSuccessMessage('');
                }}
                className="text-xs text-slate-400 hover:text-slate-200 font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                Quay lại Màn hình Đăng nhập
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}
