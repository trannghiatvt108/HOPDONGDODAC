/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { User, Contract, SurveySchedule, SystemLog } from './types';

export const mockUsers: User[] = [
  {
    id: 'USR-001',
    email: 'admin@do-dac.gov.vn',
    fullName: 'Nguyễn Văn Trưởng',
    role: 'admin',
    phone: '0901.234.567',
    department: 'Ban Giám Đốc / Ban Quản Trị',
    status: 'active',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  },
  {
    id: 'USR-002',
    email: 'quanly@do-dac.gov.vn',
    fullName: 'Trần Quốc Hùng',
    role: 'manager',
    phone: '0908.999.888',
    department: 'Phòng Điều Hành Đo Đạc',
    status: 'active',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  },
  {
    id: 'USR-003',
    email: 'cuong@do-dac.gov.vn',
    fullName: 'Lê Mạnh Cường',
    role: 'staff',
    phone: '0912.345.678',
    department: 'Đội Đo Đạc Hiện Trường',
    status: 'active',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  },
  {
    id: 'USR-004',
    email: 'hoa@do-dac.gov.vn',
    fullName: 'Phạm Quỳnh Hoa',
    role: 'staff',
    phone: '0934.555.666',
    department: 'Tổ Bản Đồ Nội Nghiệp',
    status: 'active',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  },
  {
    id: 'USR-005',
    email: 'nam@do-dac.gov.vn',
    fullName: 'Hoàng Hải Nam',
    role: 'staff',
    phone: '0988.123.456',
    department: 'Tổ Bản Đồ Nội Nghiệp',
    status: 'active',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  }
];

export const mockContracts: Contract[] = [
  {
    id: 'HĐ/2026/012',
    name: 'Đo vẽ hiện trạng xác định ranh giới số 142 Bến Nghé, Quận 1',
    customerName: 'Bà Nguyễn Thị Như Mai',
    customerPhone: '0903.112.233',
    customerAddress: '142 Bến Nghé, Phường Bến Nghé, Quận 1, TP. HCM',
    value: 12500000,
    signedDate: '2026-05-10',
    deadlineDate: '2026-05-24', // Overdue since current date is 2026-05-29
    status: 'reviewing',
    progress: 85,
    assignedStaffId: 'USR-004', // Phạm Quỳnh Hoa
    description: 'Đo vẽ hiện trạng nhà đất phục vụ mục đích hoàn công và cấp đổi Giấy chứng nhận quyền sử dụng đất. Diện tích khoảng 120m2.',
    location: '142 Bến Nghé, Quận 1, TP. HCM',
    areaSize: 120,
    surveyType: 'cadastral',
    documents: [
      {
        id: 'DOC-001',
        name: 'Giấy chứng nhận QSDĐ hiện hữu (Sổ hồng).pdf',
        type: 'legal',
        uploadedAt: '2026-05-10 09:30',
        uploadedBy: 'Trần Quốc Hùng',
        size: '2.4 MB',
        downloadUrl: '#'
      },
      {
        id: 'DOC-002',
        name: 'Sổ thông tin địa chính phường Bến Nghé.docx',
        type: 'legal',
        uploadedAt: '2026-05-10 10:15',
        uploadedBy: 'Trần Quốc Hùng',
        size: '1.1 MB',
        downloadUrl: '#'
      },
      {
        id: 'DOC-003',
        name: 'Bản vẽ thô số liệu hiện trường sơ bộ.dwg',
        type: 'field_note',
        uploadedAt: '2026-05-14 16:45',
        uploadedBy: 'Lê Mạnh Cường',
        size: '4.8 MB',
        downloadUrl: '#'
      }
    ],
    schedule: {
      id: 'SCH-001',
      contractId: 'HĐ/2026/012',
      contractName: 'Đo vẽ hiện trạng ranh giới số 142 Bến Nghé, Quận 1',
      date: '2026-05-12',
      time: '08:30',
      location: '142 Bến Nghé, Quận 1',
      assignedStaffIds: ['USR-003'],
      notes: 'Đã hoàn tất đo đạc hiện trường bằng máy RTK và máy toàn đạc Leica.',
      status: 'done'
    }
  },
  {
    id: 'HĐ/2026/015',
    name: 'Khảo sát địa hình tỷ lệ 1/500 Dự án Khu đô thị Thảo Điền mở rộng',
    customerName: 'Công ty Cổ phần Bất Động Sản Khải Hoàn Land',
    customerPhone: '028.3821.9999',
    customerAddress: '72 Lê Thánh Tôn, Quận 1, TP. HCM',
    value: 145000000,
    signedDate: '2026-05-18',
    deadlineDate: '2026-06-15',
    status: 'measuring',
    progress: 40,
    assignedStaffId: 'USR-003', // Lê Mạnh Cường
    description: 'Đo khảo sát địa hình tỷ lệ 1/500, lập lưới khống chế cao độ để phục vụ quy hoạch xây dựng chi tiết khu vực lấn sông Thảo Điền.',
    location: 'Đường Nguyễn Văn Hưởng, Phường Thảo Điền, TP. Thủ Đức',
    areaSize: 15400,
    surveyType: 'topographic',
    documents: [
      {
        id: 'DOC-004',
        name: 'Quyết định phê duyệt quy hoạch ranh giới 1/500.pdf',
        type: 'legal',
        uploadedAt: '2026-05-18 14:00',
        uploadedBy: 'Trần Quốc Hùng',
        size: '5.2 MB',
        downloadUrl: '#'
      },
      {
        id: 'DOC-005',
        name: 'Bản vẽ quy hoạch ranh đất tổng thể.dwg',
        type: 'drawing',
        uploadedAt: '2026-05-19 09:00',
        uploadedBy: 'Phạm Quỳnh Hoa',
        size: '12.5 MB',
        downloadUrl: '#'
      }
    ],
    schedule: {
      id: 'SCH-002',
      contractId: 'HĐ/2026/015',
      contractName: 'Khảo sát địa hình tỷ lệ 1/500 Dự án Khu đô thị Thảo Điền',
      date: '2026-05-30', // Scheduled for tomorrow (current date is May 29, 2026)
      time: '07:30',
      location: 'Phường Thảo Điền, TP. Thủ Đức',
      assignedStaffIds: ['USR-003', 'USR-005'],
      notes: 'Mang theo 2 máy GPS RTK và thiết bị máy bay không người lái UAV (Flycam) để quét ảnh hàng không lập mô hình 3D.',
      status: 'scheduled'
    }
  },
  {
    id: 'HĐ/2026/018',
    name: 'Đo đạc cắm mốc ranh ranh thửa đất nông nghiệp rạch Bình Khánh',
    customerName: 'Ông Lê Văn Tám',
    customerPhone: '0918.445.667',
    customerAddress: 'Ấp 3, xã Bình Khánh, huyện Cần Giờ, TP. HCM',
    value: 8500000,
    signedDate: '2026-05-20',
    deadlineDate: '2026-05-27', // Overdue and status 'measuring'
    status: 'measuring',
    progress: 30,
    assignedStaffId: 'USR-003', // Lê Mạnh Cường
    description: 'Trích lục thông tin thửa đất rừng ngập mặn và đo dạc định vị cắm mốc 6 điểm góc ranh giới tránh tranh chấp lấn chiếm diện tích.',
    location: 'Rạch Bình Khánh, Xã Bình Khánh, Huyện Cần Giờ, TP. HCM',
    areaSize: 3200,
    surveyType: 'boundary',
    documents: [
      {
        id: 'DOC-006',
        name: 'Giấy chứng nhận QSDĐ nông nghiệp cũ 1999.pdf',
        type: 'legal',
        uploadedAt: '2026-05-20 11:20',
        uploadedBy: 'Lê Mạnh Cường',
        size: '1.8 MB',
        downloadUrl: '#'
      }
    ],
    schedule: {
      id: 'SCH-003',
      contractId: 'HĐ/2026/018',
      contractName: 'Đo cắm mốc thửa đất nông nghiệp Bình Khánh',
      date: '2026-05-24',
      time: '09:00',
      location: 'Cần Giờ, TP. HCM',
      assignedStaffIds: ['USR-003'],
      notes: 'Thời tiết xấu có mưa giông lớn nước dâng, tạm hoãn thực địa, cần dời đo lại vào tuần sau.',
      status: 'cancelled'
    }
  },
  {
    id: 'HĐ/2026/020',
    name: 'Trích lục bản đồ địa chính phục vụ chuyển nhượng và tách thửa tách sổ',
    customerName: 'Ông Nguyễn Hoàng Nam và bà Trần Kim Oanh',
    customerPhone: '0989.333.444',
    customerAddress: '24 Đường số 8, Phường Trường Thọ, TP. Thủ Đức, TP. HCM',
    value: 6000000,
    signedDate: '2026-05-25',
    deadlineDate: '2026-06-03',
    status: 'pending',
    progress: 0,
    assignedStaffId: 'USR-005', // Hoàng Hải Nam
    description: 'Đo hiện trạng thửa đất nông nghiệp diện tích 450 m2 tách làm 3 thửa để thực hiện chia thừa kế cho các con.',
    location: 'Phường Trường Thọ, TP. Thủ Đức',
    areaSize: 450,
    surveyType: 'subdivision',
    documents: [],
    schedule: null
  },
  {
    id: 'HĐ/2026/008',
    name: 'Khảo sát đo vẽ hoàn công tuyến ống dẫn nước và thoát lũ KCN Hiệp Phước',
    customerName: 'Ban Quản Lý Khu Công Nghiệp Hiệp Phước',
    customerPhone: '028.3780.0123',
    customerAddress: 'Khu công nghiệp Hiệp Phước, Huyện Nhà Bè, TP. HCM',
    value: 75000000,
    signedDate: '2026-05-02',
    deadlineDate: '2026-05-24', // Completed on time
    status: 'completed',
    progress: 100,
    assignedStaffId: 'USR-004', // Phạm Quỳnh Hoa
    description: 'Khảo sát định vị hoàn công hạ tầng kỹ thuật hành lang lắp đặt ống thoát nước cấp nước nội bộ KCN Hiệp Phước.',
    location: 'Khu công nghiệp Hiệp Phước, Huyện Nhà Bè, TP. HCM',
    areaSize: 12000,
    surveyType: 'construction',
    documents: [
      {
        id: 'DOC-007',
        name: 'Báo cáo kỹ thuật đo đạc hoàn công ký đóng dấu pháp lý.pdf',
        type: 'report',
        uploadedAt: '2026-05-23 15:30',
        uploadedBy: 'Phạm Quỳnh Hoa',
        size: '8.4 MB',
        downloadUrl: '#'
      },
      {
        id: 'DOC-008',
        name: 'Bản vẽ bình đồ hoàn công tuyến ống thoát nước.dwg',
        type: 'drawing',
        uploadedAt: '2026-05-22 17:00',
        uploadedBy: 'Hoàng Hải Nam',
        size: '15.1 MB',
        downloadUrl: '#'
      }
    ],
    schedule: {
      id: 'SCH-004',
      contractId: 'HĐ/2026/008',
      contractName: 'Khảo sát định vị hoàn công KCN Hiệp Phước',
      date: '2026-05-05',
      time: '08:00',
      location: 'Hiệp Phước, Nhà Bè',
      assignedStaffIds: ['USR-003', 'USR-004'],
      notes: 'Đã định vị thành công 340 điểm công trình ngầm hạ tầng dẫn nước sạch xả thải.',
      status: 'done'
    }
  }
];

export const mockLogs: SystemLog[] = [
  {
    id: 'LOG-001',
    userId: 'USR-002',
    userFullName: 'Trần Quốc Hùng',
    action: 'Tạo Hợp Đồng',
    details: 'Đã khởi tạo hợp đồng khảo sát ranh đất HĐ/2026/020',
    timestamp: '2026-05-25 10:14'
  },
  {
    id: 'LOG-002',
    userId: 'USR-003',
    userFullName: 'Lê Mạnh Cường',
    action: 'Cập nhật tiến độ',
    details: 'Cập nhật tiến độ HĐ/2026/015 đạt 40% và bàn giao tập tin quy hoạch',
    timestamp: '2026-05-26 14:10'
  },
  {
    id: 'LOG-003',
    userId: 'USR-002',
    userFullName: 'Trần Quốc Hùng',
    action: 'Thiết lập Lịch đo',
    details: 'Lên lịch đo đạc thực địa ngày 30/05 cho HĐ/2026/015',
    timestamp: '2026-05-28 09:45'
  }
];

export const databaseSchemaDoc = {
  title: "Sơ Đồ Cơ Sở Dữ Liệu - Phần Mềm Quản Lý Hợp Đồng Đo Đạc (SurveyContractDB)",
  collections: [
    {
      name: "users (Bộ sưu tập Người dùng)",
      description: "Lưu thông tin thành viên đăng ký sở hữu tài khoản bao gồm Ban Giám đốc, Quản lý điều hành và Kỹ sư thực địa.",
      fields: [
        { name: "id", type: "String (Primary Key)", key: "Bắt buộc", desc: "Mã định danh duy nhất (Ví dụ: USR-001)" },
        { name: "email", type: "String", key: "Duy nhất", desc: "Địa chỉ email dùng để đăng nhập hệ thống" },
        { name: "password", type: "String (Hashed)", key: "Bắt buộc", desc: "Mật khẩu mã hóa bảo mật" },
        { name: "fullName", type: "String", key: "Mặc định", desc: "Họ và tên đầy đủ của cán bộ đo đạc" },
        { name: "phone", type: "String", key: "Mặc định", desc: "Số điện thoại di động liên lạc" },
        { name: "role", type: "String (Enum)", key: "Bắt buộc", desc: "'admin' (Quản lý hệ thống), 'manager' (Phòng điều hành), 'staff' (Cán bộ kỹ thuật hiện trường / văn phòng)" },
        { name: "department", type: "String", key: "Mặc định", desc: "Phòng ban công tác (Ví dụ: Đội Đo Đạc Bản ĐồĐịa Chính)" },
        { name: "status", type: "String (Enum)", key: "Bắt buộc", desc: "'active' (Đang kích hoạt), 'inactive' (Tất toán tài khoản)" }
      ]
    },
    {
      name: "contracts (Bộ sưu tập Hợp đồng & Hồ sơ)",
      description: "Thực thể chính quản lý các thỏa thuận đo đạc bản đồ địa chính, địa hình, cắm mốc ranh giới đất đai.",
      fields: [
        { name: "id", type: "String (Primary Key)", key: "Bắt buộc", desc: "Mã hợp đồng (Ví dụ: HĐ/2026/012)" },
        { name: "name", type: "String", key: "Bắt buộc", desc: "Tên hồ sơ / Tên hợp đồng chi tiết" },
        { name: "customerName", type: "String", key: "Bắt buộc", desc: "Họ tên chủ sử dụng đất hoặc người giao việc" },
        { name: "customerPhone", type: "String", key: "Bắt buộc", desc: "Số điện thoại liên lạc của khách hàng" },
        { name: "customerAddress", type: "String", key: "Tùy chọn", desc: "Địa chỉ thường trú của khách hàng" },
        { name: "value", type: "Number", key: "Mặc định", desc: "Giá trị hợp đồng đo đạc (VND)" },
        { name: "signedDate", type: "DateString", key: "Bắt buộc", desc: "Ngày ký hợp đồng kết giao (Format: YYYY-MM-DD)" },
        { name: "deadlineDate", type: "DateString", key: "Bắt buộc", desc: "Hạn cuối nộp kết xuất báo cáo bản vẽ (Gây cảnh báo trễ hạn nếu vượt quả thời gian này)" },
        { name: "status", type: "String (Enum)", key: "Bắt buộc", desc: "'pending' (Chưa triển khai), 'measuring' (Đang đo hiện trường), 'drafting' (Xử lý bản đồ phòng nội nghiệp), 'reviewing' (Đang kiểm tra chất lượng / Thẩm định), 'completed' (Hoàn thành nghiệm thu), 'cancelled' (Đã hủy bỏ)" },
        { name: "progress", type: "Number", key: "Mặc định", desc: "Tiến độ cơ học từ 0 - 100%" },
        { name: "assignedStaffId", type: "String (Foreign Key)", key: "Tùy chọn", desc: "Liên kết với users.id (Phân công cán bộ chịu trách nhiệm chính)" },
        { name: "location", type: "String", key: "Bắt buộc", desc: "Vị trí địa lý cần tiến hành đo đạc địa chính" },
        { name: "areaSize", type: "Number", key: "Tùy chọn", desc: "Diện tích khu kỹ thuật cần xử lý (m2)" },
        { name: "surveyType", type: "String (Enum)", key: "Bắt buộc", desc: "'cadastral' (Đo địa chính ranh đất), 'topographic' (Đo cao độ địa hình), 'boundary' (Cắm mốc ranh ranh), 'construction' (Hoàn công công trình), 'subdivision' (Đo đạc phục vụ tách thửa)" },
        { name: "documents", type: "Array (Embedded)", key: "Tùy chọn", desc: "Mảng danh sách các tài liệu hồ sơ điện tử đính kèm" },
        { name: "schedule", type: "Object (Embedded)", key: "Tùy chọn", desc: "Chi tiết lịch hẹn bay UAV hoặc đặt máy toàn đạc đo trực tiếp" }
      ]
    },
    {
      name: "documents (embedded / sub-collection in contracts)",
      description: "Kho lưu trữ tài liệu số hóa của đất đai, biên bản ký giáp ranh, bản vẽ kỹ thuật gốc .dwg, bản báo cáo thẩm định.",
      fields: [
        { name: "id", type: "String", key: "Khóa phụ", desc: "Mã định danh văn bản kỹ thuật số (DOC-XXX)" },
        { name: "name", type: "String", key: "Bắt buộc", desc: "Tên tập tin lưu trữ gốc (Ví dụ: Giấy_Chứng_Nhận_QSDĐ.pdf)" },
        { name: "type", type: "String (Enum)", key: "Bắt buộc", desc: "'legal' (Giấy tờ pháp lý sổ đỏ/giấy tờ thừa kế), 'drawing' (Bản vẽ DWG/PDF kết quả), 'boundary' (Biên bản thỏa thuận giáp ranh đất đai), 'field_note' (Sổ đo chi tiết ngoài thực địa), 'report' (Báo cáo kết quả đo đạc thẩm định)" },
        { name: "uploadedAt", type: "DateString", key: "Bắt buộc", desc: "Thời điểm cập nhật tập tin lên hệ thống" },
        { name: "uploadedBy", type: "String (Reference)", desc: "Họ tên người số hóa tải lên tài nguyên đám mây" },
        { name: "size", type: "String", desc: "Kích thước mô phỏng của file (VD: 5.4 MB)" },
        { name: "downloadUrl", type: "String", desc: "Đường dẫn tải tài nguyên file hồ sơ về máy tính nội bộ" }
      ]
    }
  ],
  relationships: [
    { from: "users.id", to: "contracts.assignedStaffId", type: "1 - Nhiều (One-to-Many)", desc: "Một cán bộ có thể được phân công hỗ trợ, giám hộ và giải quyết nhiều hợp đồng đo đạc đồng thời." },
    { from: "contracts.id", to: "schedules.contractId", type: "1 - 1 (One-to-One)", desc: "Mỗi hợp đồng tại một thời điểm tích cực có thể lên một lịch hẹn đo đạc thực tế chính thức." }
  ]
};
