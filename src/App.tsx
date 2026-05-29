/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { User, Contract } from './types';
import { mockUsers, mockContracts } from './mockData';
import LoginScreen from './components/LoginScreen';
import Dashboard from './components/Dashboard';
import ContractList from './components/ContractList';
import ScheduleCalendar from './components/ScheduleCalendar';
import DocumentArchive from './components/DocumentArchive';
import StaffAssignment from './components/StaffAssignment';
import ReportExport from './components/ReportExport';
import SchemaDocumentation from './components/SchemaDocumentation';

import { 
  Home, FileText, Calendar, FolderClosed, Users, FileBarChart2, 
  Database, LogOut, User as UserIcon, Menu, X, Landmark, Shield, Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [loggedInUser, setLoggedInUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [systemUsers, setSystemUsers] = useState<User[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedDashboardContractId, setSelectedDashboardContractId] = useState<string | null>(null);

  // Initialize and validate local storage on mount
  useEffect(() => {
    // Users Init
    const localUsers = localStorage.getItem('survey_users');
    let loadedUsers = mockUsers;
    if (localUsers) {
      try {
        loadedUsers = JSON.parse(localUsers);
      } catch {
        localStorage.setItem('survey_users', JSON.stringify(mockUsers));
      }
    } else {
      localStorage.setItem('survey_users', JSON.stringify(mockUsers));
    }
    setSystemUsers(loadedUsers);

    // Contracts Init
    const localContracts = localStorage.getItem('survey_contracts');
    let loadedContracts = mockContracts;
    if (localContracts) {
      try {
        loadedContracts = JSON.parse(localContracts);
      } catch {
        localStorage.setItem('survey_contracts', JSON.stringify(mockContracts));
      }
    } else {
      localStorage.setItem('survey_contracts', JSON.stringify(mockContracts));
    }
    setContracts(loadedContracts);

    // Session recovery
    const activeSession = localStorage.getItem('survey_session_user');
    if (activeSession) {
      try {
        const u = JSON.parse(activeSession);
        // Ensure user still exists
        const exists = loadedUsers.find(elem => elem.id === u.id);
        if (exists) {
          setLoggedInUser(exists);
        }
      } catch {
        localStorage.removeItem('survey_session_user');
      }
    }
  }, []);

  // Sync state back to local storage
  const handleUpdateContracts = (updatedContracts: Contract[]) => {
    setContracts(updatedContracts);
    localStorage.setItem('survey_contracts', JSON.stringify(updatedContracts));
  };

  const handleLoginSuccess = (user: User) => {
    setLoggedInUser(user);
    localStorage.setItem('survey_session_user', JSON.stringify(user));
  };

  const handleLogOut = () => {
    setLoggedInUser(null);
    localStorage.removeItem('survey_session_user');
  };

  const handleDashboardSelectContract = (contract: Contract) => {
    setSelectedDashboardContractId(contract.id);
    setActiveTab('contracts');
  };

  const handlesClearSelectedContract = () => {
    setSelectedDashboardContractId(null);
  };

  // If not logged in, render authentication wall
  if (!loggedInUser) {
    return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
  }

  // Define tabs with titles and icons
  const navItems = [
    { id: 'dashboard', label: 'Bàn Làm Việc', icon: Home },
    { id: 'contracts', label: 'Địa Bản Hợp Đồng', icon: FileText },
    { id: 'calendar', label: 'Lịch Đi Đo Đạc', icon: Calendar },
    { id: 'archive', label: 'Kho Hồ Sơ Số', icon: FolderClosed },
    { id: 'staff', label: 'Cán Bộ & Hiệu Suất', icon: Users },
    { id: 'reports', label: 'Xuất Báo Cáo', icon: FileBarChart2 },
    { id: 'specs', label: 'Sơ Đồ CSDL & Thiết Kế', icon: Database },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#0A0C10] text-[#F8FAFC] relative overflow-x-hidden animate-fade-in">
      
      {/* SIDEBAR NAVIGATION - Hidden during paper print! */}
      <aside className="w-full md:w-64 bg-[#0F1115] border-r border-[#1E2530] text-white flex flex-col no-print shrink-0 md:sticky md:top-0 md:h-screen">
        
        {/* Brand Header */}
        <div className="p-5 border-b border-[#1E2530] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-gradient-to-tr from-emerald-500 to-cyan-500 rounded-lg text-white">
              <Landmark size={20} />
            </div>
            <div>
              <h1 className="font-extrabold text-sm tracking-tight leading-none">QUẢN LÝ ĐO ĐẠC</h1>
              <span className="text-[9px] text-emerald-400 font-mono tracking-widest uppercase mt-0.5 block">National Cadastre v3.2</span>
            </div>
          </div>

          {/* Toggle Mobile Menu */}
          <button 
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 hover:bg-white/10 rounded cursor-pointer"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Navigation list */}
        <nav className={`flex-1 p-3.5 space-y-1.5 md:block ${isMobileMenuOpen ? 'block' : 'hidden md:block'}`}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 ${
                  isActive 
                    ? 'bg-emerald-500/10 text-emerald-400 border-l-2 border-emerald-500 font-bold' 
                    : 'text-[#94A3B8] hover:text-white hover:bg-white/5'
                } cursor-pointer text-left`}
              >
                <Icon size={16} className={isActive ? 'text-emerald-400' : 'text-[#64748B]'} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* User profile details bottom rail */}
        <div className={`p-4 border-t border-[#1E2530] bg-[#0A0C10]/40 md:block ${isMobileMenuOpen ? 'block' : 'hidden md:block'}`}>
          <div className="flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
              {loggedInUser.avatarUrl ? (
                <img src={loggedInUser.avatarUrl} alt="" className="w-8 h-8 rounded-full ring-2 ring-emerald-500" />
              ) : (
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-300">
                  CB
                </div>
              )}
              <div className="truncate">
                <p className="font-bold text-xs truncate max-w-[120px] text-[#F8FAFC]">{loggedInUser.fullName}</p>
                <span className="text-[10px] bg-[#16191F] border border-white/10 font-bold font-mono px-1 rounded-sm uppercase text-[#94A3B8]">
                  {loggedInUser.role}
                </span>
              </div>
            </div>

            <button
              onClick={handleLogOut}
              className="p-1.5 hover:bg-rose-500/10 text-rose-400 hover:text-rose-500 rounded-md transition-colors cursor-pointer"
              title="Đăng xuất công vụ"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </aside>

      {/* VIEWPORT LAYOUT */}
      <main className="flex-1 min-w-0 bg-[#0A0C10] flex flex-col">
        {/* Top bar search / profile bar (Hidden during printing!) */}
        <header className="h-14 bg-[#0F1115] border-b border-[#1E2530] px-6 flex justify-between items-center no-print shrink-0">
          <div className="flex items-center gap-2">
            <Shield size={14} className="text-emerald-600 animate-pulse" />
            <span className="text-[11px] font-semibold text-[#94A3B8] uppercase tracking-wider">
              Cơ sở dữ liệu tập trung hoàn toàn bảo mật
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <div className="text-right hidden sm:block text-[#94A3B8] font-medium">
              Chào, <strong className="text-emerald-400">{loggedInUser.fullName}</strong>
            </div>
            
            <div className="h-4 w-px bg-white/10 hidden sm:block" />

            <div className="text-[11px] text-[#94A3B8] font-mono flex items-center gap-1.5">
              <Clock size={11} />
              2026-05-29 UTC
            </div>
          </div>
        </header>

        {/* Viewport Content */}
        <div className="flex-1 p-6 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
            >
              {activeTab === 'dashboard' && (
                <Dashboard 
                  contracts={contracts} 
                  users={systemUsers} 
                  onNavigate={setActiveTab}
                  onSelectContract={handleDashboardSelectContract}
                />
              )}
              {activeTab === 'contracts' && (
                <ContractList 
                  contracts={contracts} 
                  users={systemUsers} 
                  loggedInUser={loggedInUser}
                  onUpdateContracts={handleUpdateContracts}
                  selectedContractId={selectedDashboardContractId}
                  onClearSelectedContract={handlesClearSelectedContract}
                />
              )}
              {activeTab === 'calendar' && (
                <ScheduleCalendar 
                  contracts={contracts} 
                  users={systemUsers} 
                  onUpdateContracts={handleUpdateContracts}
                />
              )}
              {activeTab === 'archive' && (
                <DocumentArchive contracts={contracts} />
              )}
              {activeTab === 'staff' && (
                <StaffAssignment contracts={contracts} users={systemUsers} />
              )}
              {activeTab === 'reports' && (
                <ReportExport contracts={contracts} users={systemUsers} loggedInUser={loggedInUser} />
              )}
              {activeTab === 'specs' && (
                <SchemaDocumentation />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
