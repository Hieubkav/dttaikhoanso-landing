import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Bắt đầu seed dữ liệu...');

  // Xóa dữ liệu cũ
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.contact.deleteMany();
  await prisma.pageView.deleteMany();

  console.log('🗑️ Đã xóa dữ liệu cũ');

  // Tạo sản phẩm
  const products = await prisma.product.createMany({
    data: [
      {
        name: 'ChatGPT Plus',
        description: 'Truy cập không giới hạn GPT-4, tốc độ nhanh hơn, ưu tiên trong giờ cao điểm và các tính năng mới nhất',
        price: 299000,
        category: 'AI',
        imageUrl: '/images/chatgpt.png',
        features: [
          'GPT-4 Unlimited',
          'Tốc độ phản hồi nhanh',
          'Ưu tiên truy cập',
          'Plugin & Browse web'
        ],
        isActive: true
      },
      {
        name: 'Grok Premium',
        description: 'AI của Elon Musk với khả năng truy cập real-time X (Twitter), phân tích dữ liệu và tư duy sáng tạo',
        price: 399000,
        category: 'AI',
        imageUrl: '/images/grok.png',
        features: [
          'Real-time X data',
          'Phân tích xu hướng',
          'Tư duy sáng tạo',
          'Không giới hạn chat'
        ],
        isActive: true
      },
      {
        name: 'Canva Pro',
        description: 'Hàng triệu template premium, AI Magic Studio, background remover và brand kit chuyên nghiệp',
        price: 199000,
        category: 'Design',
        imageUrl: '/images/canva.png',
        features: [
          '100M+ premium content',
          'AI Magic Studio',
          'Background Remover',
          'Brand Kit & Fonts'
        ],
        isActive: true
      },
      {
        name: 'CapCut Pro',
        description: 'Chỉnh sửa video chuyên nghiệp với AI, effects premium, 4K export và cloud storage không giới hạn',
        price: 149000,
        category: 'Video',
        imageUrl: '/images/capcut.png',
        features: [
          '4K Video Export',
          'AI Video Effects',
          'Premium Templates',
          'Cloud Storage'
        ],
        isActive: true
      },
      {
        name: 'Veo3 Premium',
        description: 'AI tạo video từ text mới nhất của Google, chất lượng 4K, thời lượng dài và hiệu ứng chuyên nghiệp',
        price: 499000,
        category: 'Video',
        imageUrl: '/images/veo3.png',
        features: [
          'Text-to-Video AI',
          '4K Resolution',
          'Extended Duration',
          'Professional Effects'
        ],
        isActive: true
      },
      {
        name: 'All-in-One Combo',
        description: 'Tất cả 5 tài khoản premium: ChatGPT + Grok + Canva + CapCut + Veo3 với giá siêu ưu đãi',
        price: 999000,
        category: 'Combo',
        imageUrl: '/images/combo.png',
        features: [
          'ChatGPT Plus (299k)',
          'Grok Premium (399k)',
          'Canva Pro (199k)',
          'CapCut Pro (149k)',
          'Veo3 Premium (499k)'
        ],
        isActive: true
      }
    ]
  });

  console.log(`✅ Đã tạo ${products.count} sản phẩm`);

  // Lấy danh sách sản phẩm để tạo orders
  const allProducts = await prisma.product.findMany();

  // Tạo đơn hàng mẫu
  const orders = await prisma.order.createMany({
    data: [
      {
        email: 'nguyen.van.a@gmail.com',
        productId: allProducts[0].id, // ChatGPT Plus
        status: 'completed'
      },
      {
        email: 'tran.thi.b@gmail.com',
        productId: allProducts[2].id, // Canva Pro
        status: 'pending'
      },
      {
        email: 'le.van.c@gmail.com',
        productId: allProducts[5].id, // All-in-One Combo
        status: 'completed'
      },
      {
        email: 'pham.thi.d@gmail.com',
        productId: allProducts[3].id, // CapCut Pro
        status: 'completed'
      },
      {
        email: 'hoang.van.e@gmail.com',
        productId: allProducts[1].id, // Grok Premium
        status: 'pending'
      },
      {
        email: 'vo.thi.f@gmail.com',
        productId: allProducts[4].id, // Veo3 Premium
        status: 'completed'
      },
      {
        email: 'dao.van.g@gmail.com',
        productId: allProducts[0].id, // ChatGPT Plus
        status: 'completed'
      },
      {
        email: 'bui.thi.h@gmail.com',
        productId: allProducts[2].id, // Canva Pro
        status: 'completed'
      }
    ]
  });

  console.log(`✅ Đã tạo ${orders.count} đơn hàng`);

  // Tạo contacts mẫu
  const contacts = await prisma.contact.createMany({
    data: [
      {
        name: 'Nguyễn Văn An',
        email: 'an.nguyen@gmail.com',
        message: 'Tôi muốn hỏi về tài khoản ChatGPT Plus có bảo hành không?',
        status: 'new'
      },
      {
        name: 'Trần Thị Bình',
        email: 'binh.tran@gmail.com',
        message: 'Combo All-in-One có giảm giá thêm không ạ?',
        status: 'read'
      },
      {
        name: 'Lê Văn Cường',
        email: 'cuong.le@gmail.com',
        message: 'Tôi cần hỗ trợ thanh toán qua banking',
        status: 'replied'
      }
    ]
  });

  console.log(`✅ Đã tạo ${contacts.count} contacts`);

  // Tạo page views mẫu
  const pageViews = await prisma.pageView.createMany({
    data: [
      { page: '/', userAgent: 'Mozilla/5.0...', ip: 'xxx.xxx.xxx.xxx', referrer: 'https://google.com' },
      { page: '/', userAgent: 'Mozilla/5.0...', ip: 'xxx.xxx.xxx.xxx', referrer: 'https://facebook.com' },
      { page: '/dashboard', userAgent: 'Mozilla/5.0...', ip: 'xxx.xxx.xxx.xxx', referrer: null },
      { page: '/', userAgent: 'Mozilla/5.0...', ip: 'xxx.xxx.xxx.xxx', referrer: 'https://google.com' },
      { page: '/', userAgent: 'Mozilla/5.0...', ip: 'xxx.xxx.xxx.xxx', referrer: 'direct' }
    ]
  });

  console.log(`✅ Đã tạo ${pageViews.count} page views`);

  console.log('🎉 Seed dữ liệu hoàn thành!');
}

main()
  .catch((e) => {
    console.error('❌ Lỗi khi seed dữ liệu:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
