# Website Quản lý Nhân sự HRM 
Hệ thống quản lý nhân sự toàn diện, hỗ trợ nắm rõ tình hình nhân sự, lịch làm việc và các quy trình HR trong công ty. Xây dựng theo mô hình Role-Based Access Control (RBAC) với 4 vai trò: ADMIN, HR, DIRECTOR, EMPLOYEE.

---

## 🚀 Công nghệ sử dụng

### Backend
- **Node.js** + **Express.js** - Framework REST API
- **MongoDB** + **Mongoose** - Database NoSQL
- **JWT** - Xác thực và phân quyền
- **Socket.io** - Real-time notifications
- **Nodemailer** - Gửi email (OTP, thông báo)
- **bcryptjs** - Mã hóa mật khẩu
- **Chart.js** (backend hỗ trợ data) - Báo cáo thống kê
- **PDFKit** - Xuất phiếu lương PDF

### Frontend
- **React 18** + **Vite** - UI framework và build tool
- **React Router v6** - Điều hướng SPA
- **Chart.js** + **react-chartjs-2** - Biểu đồ thống kê
- **FontAwesome** - Icons
- **CSS Modules** - Styling (không dùng Tailwind)
- **Socket.io-client** - Real-time updates

### DevOps & Tools
- **ESLint** - Linting code
- **Concurrently** - Chạy đồng thời frontend + backend

---


## 🏗️ Kiến trúc hệ thống

### Cơ chế phân quyền (RBAC)
- **ADMIN**: Toàn quyền hệ thống, quản lý tài khoản, cấu hình
- **HR**: Quản lý nhân sự, tuyển dụng, lương, chấm công
- **DIRECTOR**: Xem báo cáo, phê duyệt đơn phép cấp dưới
- **EMPLOYEE**: Xem thông tin cá nhân, xin phép, xem lương

### Luồng phê duyệt nghỉ phép
1. Employee tạo đơn → Status: `CHO_QL_DUYET`
2. Manager (DIRECTOR/EMPLOYEE có cấp dưới) duyệt → Status: `CHO_HR_XAC_NHAN`
3. HR xác nhận → Status: `DA_DUYET` hoặc `TU_CHOI`

### Real-time Notifications
- Socket.io server trên backend
- Broadcast notifications tới tất cả user online
- Private notifications tới từng user cụ thể
- Unread count badge trên UI

---

## 📁 Cấu trúc thư mục

```
WebsiteQuanLyNhanSu/
├── backend/                     # Node.js API
│   ├── src/
│   │   ├── services/           # 11 business services
│   │   ├── models/             # MongoDB schemas
│   │   ├── middleware/           # Auth middleware
│   │   ├── utils/              # Helpers
│   │   ├── authRoutes.js       # Public routes
│   │   ├── protectedRoutes.js  # JWT protected routes
│   │   └── socketService.js    # Real-time service
│   └── .env                    # Config
├── frontend/                    # React SPA
│   ├── src/
│   │   ├── pages/dashboard/    # 24 page components
│   │   ├── components/         # Shared + role components
│   │   ├── api/               # Client API + storage
│   │   ├── utils/             # Display helpers
│   │   └── styles/app.css     # Global styles
│   └── .env                   # Vite config
└── README.md
```

---

## ⚙️ Cài đặt và chạy

### Yêu cầu
- Node.js 18+
- MongoDB 5.0+

### Bước 1: Backend
```bash
cd backend
cp .env.example .env
# Cấu hình MONGO_URI, JWT_SECRET trong .env
npm install
npm run dev          # Chạy trên port 8082
```

### Bước 2: Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev          # Chạy trên port 5173
```

### Chạy đồng thời (dev)
```bash
npm run dev          # Root folder - chạy cả 2
```

---

## 🔐 Môi trường (.env)

### Backend
```env
PORT=8082
MONGO_URI=mongodb://localhost:27017/hrm
JWT_SECRET=your-secret-key
SMTP_HOST=smtp.gmail.com
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

### Frontend
```env
VITE_API_BASE_URL=http://localhost:8082
```
---

## 📝 License

MIT License - Hệ thống mã nguồn mở cho cộng đồng.

---

**Phiên bản:** 1.0.0  
**Cập nhật:** Tháng 4/2026  

