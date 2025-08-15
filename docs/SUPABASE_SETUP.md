# Hướng dẫn Thiết lập Supabase

## Bước 1: Tạo Supabase Project

1. Truy cập [Supabase Dashboard](https://supabase.com/dashboard)
2. Đăng nhập hoặc tạo tài khoản mới
3. Click "New Project"
4. Chọn Organization (hoặc tạo mới)
5. Điền thông tin project:
   - **Name**: `dttaikhoanso-landing`
   - **Database Password**: Tạo password mạnh (lưu lại)
   - **Region**: `Southeast Asia (Singapore)` (gần Việt Nam nhất)
   - **Pricing Plan**: `Free tier`

## Bước 2: Lấy API Keys và Connection String

### API Keys
1. Vào **Settings** > **API**
2. Copy các thông tin sau:
   - **Project URL**: `https://your-project-ref.supabase.co`
   - **anon public**: Key này dùng cho client-side
   - **service_role**: Key này dùng cho server-side (BẢO MẬT)

### Database URL
1. Vào **Settings** > **Database**
2. Scroll xuống **Connection string**
3. Chọn **URI** tab
4. Copy connection string có dạng:
   ```
   postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres
   ```
5. Thay `[YOUR-PASSWORD]` bằng password bạn đã tạo ở bước 1

## Bước 3: Cập nhật Environment Variables

Mở file `.env.local` và điền thông tin:

```env
# Thay thế bằng thông tin từ Supabase Dashboard
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
DATABASE_URL=postgresql://postgres:your_password@db.your-project-ref.supabase.co:5432/postgres
```

## Bước 4: Thiết lập Storage

1. Vào **Storage** trong Supabase Dashboard
2. Click **Create a new bucket**
3. Tạo bucket với tên: `product-images`
4. Cấu hình:
   - **Public bucket**: ✅ (để có thể truy cập public URLs)
   - **File size limit**: 5MB
   - **Allowed MIME types**: `image/*`

### Cấu hình RLS (Row Level Security) cho Storage

Vào **Storage** > **Policies** > **product-images** và tạo policy:

```sql
-- Policy cho phép đọc public
CREATE POLICY "Public read access" ON storage.objects
FOR SELECT USING (bucket_id = 'product-images');

-- Policy cho phép upload (nếu cần)
CREATE POLICY "Authenticated upload access" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'product-images');
```

## Bước 5: Kiểm tra Kết nối

Sau khi cập nhật `.env.local`, chạy lệnh sau để kiểm tra:

```bash
npm run dev
```

Nếu không có lỗi về Supabase connection, bạn đã thiết lập thành công!

## Lưu ý Bảo mật

⚠️ **QUAN TRỌNG**:
- **KHÔNG** commit file `.env.local` lên Git
- **KHÔNG** chia sẻ `service_role` key
- Chỉ sử dụng `anon` key cho client-side
- Sử dụng `service_role` key chỉ cho server-side operations

## Troubleshooting

### Lỗi "Invalid API key"
- Kiểm tra lại API keys trong `.env.local`
- Đảm bảo không có khoảng trắng thừa
- Restart development server

### Lỗi "Connection refused"
- Kiểm tra DATABASE_URL
- Đảm bảo password đúng
- Kiểm tra project region

### Lỗi CORS
- Vào **Settings** > **API** > **CORS**
- Thêm `http://localhost:3000` vào allowed origins

## Tiếp theo

Sau khi thiết lập Supabase thành công, bạn có thể:
1. Chạy Prisma migrations để tạo database schema
2. Seed dữ liệu mẫu
3. Test các API endpoints
