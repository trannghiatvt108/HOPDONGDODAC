/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'admin' | 'manager' | 'staff';

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  phone: string;
  department: string;
  status: 'active' | 'inactive';
  avatarUrl?: string;
}

export type ContractStatus = 'pending' | 'measuring' | 'drafting' | 'reviewing' | 'completed' | 'cancelled';

export interface SurveyDocument {
  id: string;
  name: string;
  type: 'legal' | 'drawing' | 'boundary' | 'field_note' | 'report' | 'other';
  uploadedAt: string;
  uploadedBy: string;
  size: string;
  downloadUrl: string;
}

export interface SurveySchedule {
  id: string;
  contractId: string;
  contractName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  location: string;
  assignedStaffIds: string[];
  notes: string;
  status: 'scheduled' | 'done' | 'cancelled';
}

export interface Contract {
  id: string; // e.g. "HD-2026-001"
  name: string;
  customerName: string;
  customerPhone: string;
  customerAddress?: string;
  value: number; // in VND
  signedDate: string; // YYYY-MM-DD
  deadlineDate: string; // YYYY-MM-DD
  status: ContractStatus;
  progress: number; // 0 to 100
  assignedStaffId: string; // User.id
  description: string;
  location: string;
  documents: SurveyDocument[];
  schedule: SurveySchedule | null;
  areaSize?: number; // m2
  surveyType: 'cadastral' | 'topographic' | 'boundary' | 'construction' | 'subdivision'; 
}

export interface SystemLog {
  id: string;
  userId: string;
  userFullName: string;
  action: string;
  details: string;
  timestamp: string;
}
