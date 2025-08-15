# Landing Page Bán Tài Khoản Premium

Một landing page hiện đại được xây dựng với Next.js 15, TypeScript, Tailwind CSS 4, và Supabase để bán các tài khoản premium (GPT, Grok, CapCut, Canva, Veo3).

## 🚀 Tech Stack

- **Framework**: Next.js 15 với App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4 (alpha)
- **Database**: Supabase + Prisma ORM
- **Storage**: Supabase Storage
- **Deployment**: Vercel
- **Build Tool**: Turbopack

## ⚠️ QUAN TRỌNG - Bước tiếp theo

**Trước khi tiếp tục phát triển, bạn cần:**

1. 📖 Đọc [docs/SUPABASE_SETUP.md](docs/SUPABASE_SETUP.md)
2. 🔧 Thiết lập Supabase project
3. ⚙️ Cấu hình `.env.local`
4. ✅ Chạy `npm run check-env`
5. 🗄️ Chạy `npm run db:migrate`

## 🛠️ Cài đặt

### 1. Cài đặt dependencies (Đã hoàn thành ✅)

```bash
npm install
```

### 2. Thiết lập Supabase

**⚠️ BƯỚC NÀY CẦN THỰC HIỆN NGAY**:

1. Đọc hướng dẫn chi tiết: [docs/SUPABASE_SETUP.md](docs/SUPABASE_SETUP.md)
2. Tạo Supabase project
3. Cấu hình file `.env.local`

### 3. Kiểm tra cấu hình

```bash
npm run check-env
```

### 4. Chạy database migration

```bash
npm run db:migrate
```

### 5. Seed dữ liệu mẫu

```bash
npm run db:seed
```

### 6. Khởi chạy development server

```bash
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) để xem kết quả.

## 🔧 Scripts có sẵn

```bash
# Development
npm run dev              # Khởi chạy dev server với Turbopack
npm run build           # Build production
npm run start           # Khởi chạy production server
npm run lint            # Chạy ESLint

# Database
npm run check-env       # Kiểm tra environment variables
npm run db:migrate      # Chạy database migration
npm run db:generate     # Generate Prisma client
npm run db:seed         # Seed dữ liệu mẫu
npm run db:reset        # Reset database
npm run db:studio       # Mở Prisma Studio
```
