#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔍 Kiểm tra Environment Variables...\n');

// Đọc file .env.local
const envPath = path.join(process.cwd(), '.env.local');

if (!fs.existsSync(envPath)) {
  console.error('❌ File .env.local không tồn tại!');
  console.log('📝 Vui lòng tạo file .env.local từ .env.example');
  process.exit(1);
}

// Đọc nội dung file .env.local
const envContent = fs.readFileSync(envPath, 'utf8');
const envLines = envContent.split('\n').filter(line => line.trim() && !line.startsWith('#'));

// Các biến môi trường bắt buộc
const requiredVars = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  'DATABASE_URL'
];

const missingVars = [];
const emptyVars = [];

// Kiểm tra từng biến
requiredVars.forEach(varName => {
  const envLine = envLines.find(line => line.startsWith(`${varName}=`));
  
  if (!envLine) {
    missingVars.push(varName);
  } else {
    const value = envLine.split('=')[1]?.trim();
    if (!value || value === '') {
      emptyVars.push(varName);
    }
  }
});

// Hiển thị kết quả
if (missingVars.length > 0) {
  console.error('❌ Thiếu các biến môi trường:');
  missingVars.forEach(varName => {
    console.error(`   - ${varName}`);
  });
}

if (emptyVars.length > 0) {
  console.error('❌ Các biến môi trường chưa được cấu hình:');
  emptyVars.forEach(varName => {
    console.error(`   - ${varName}`);
  });
}

if (missingVars.length > 0 || emptyVars.length > 0) {
  console.log('\n📖 Hướng dẫn thiết lập:');
  console.log('1. Đọc file docs/SUPABASE_SETUP.md');
  console.log('2. Tạo Supabase project');
  console.log('3. Cập nhật file .env.local với thông tin từ Supabase');
  console.log('4. Chạy lại script này để kiểm tra');
  process.exit(1);
}

console.log('✅ Tất cả environment variables đã được cấu hình!');
console.log('🚀 Bạn có thể tiếp tục với database migration.');
