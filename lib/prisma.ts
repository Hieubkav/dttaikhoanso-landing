import { PrismaClient } from '@prisma/client';

// Tạo global variable để tránh tạo nhiều instance trong development
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Tạo Prisma client với cấu hình tối ưu
export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  errorFormat: 'pretty',
});

// Trong development, lưu instance vào global để tránh hot reload tạo nhiều connection
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

// Graceful shutdown
process.on('beforeExit', async () => {
  await prisma.$disconnect();
});

// Database helpers cho Products
export const productHelpers = {
  // Lấy tất cả sản phẩm active
  async getAll() {
    return await prisma.product.findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'desc' },
    });
  },

  // Lấy sản phẩm theo ID
  async getById(id: string) {
    return await prisma.product.findUnique({
      where: { id },
      include: {
        orders: {
          select: { id: true, status: true, createdAt: true },
          orderBy: { createdAt: 'desc' },
          take: 5,
        },
      },
    });
  },

  // Lấy sản phẩm theo category
  async getByCategory(category: string) {
    return await prisma.product.findMany({
      where: { 
        category,
        isActive: true 
      },
      orderBy: { createdAt: 'desc' },
    });
  },

  // Tạo sản phẩm mới
  async create(data: {
    name: string;
    description: string;
    price: number;
    category: string;
    imageUrl?: string;
    features: string[];
  }) {
    return await prisma.product.create({
      data: {
        ...data,
        price: data.price,
      },
    });
  },

  // Cập nhật sản phẩm
  async update(id: string, data: Partial<{
    name: string;
    description: string;
    price: number;
    category: string;
    imageUrl: string;
    features: string[];
    isActive: boolean;
  }>) {
    return await prisma.product.update({
      where: { id },
      data,
    });
  },

  // Xóa sản phẩm (soft delete)
  async softDelete(id: string) {
    return await prisma.product.update({
      where: { id },
      data: { isActive: false },
    });
  },

  // Thống kê sản phẩm
  async getStats() {
    const [total, active, byCategory] = await Promise.all([
      prisma.product.count(),
      prisma.product.count({ where: { isActive: true } }),
      prisma.product.groupBy({
        by: ['category'],
        _count: { id: true },
        where: { isActive: true },
      }),
    ]);

    return { total, active, byCategory };
  },
};

// Database helpers cho Orders
export const orderHelpers = {
  // Tạo đơn hàng mới
  async create(data: {
    email: string;
    productId: string;
  }) {
    return await prisma.order.create({
      data,
      include: {
        product: true,
      },
    });
  },

  // Lấy đơn hàng theo ID
  async getById(id: string) {
    return await prisma.order.findUnique({
      where: { id },
      include: {
        product: true,
      },
    });
  },

  // Lấy đơn hàng theo email
  async getByEmail(email: string) {
    return await prisma.order.findMany({
      where: { email },
      include: {
        product: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  },

  // Cập nhật trạng thái đơn hàng
  async updateStatus(id: string, status: string) {
    return await prisma.order.update({
      where: { id },
      data: { status },
      include: {
        product: true,
      },
    });
  },

  // Thống kê đơn hàng
  async getStats() {
    const [total, byStatus, recentOrders] = await Promise.all([
      prisma.order.count(),
      prisma.order.groupBy({
        by: ['status'],
        _count: { id: true },
      }),
      prisma.order.findMany({
        take: 10,
        orderBy: { createdAt: 'desc' },
        include: {
          product: {
            select: { name: true, price: true },
          },
        },
      }),
    ]);

    return { total, byStatus, recentOrders };
  },

  // Lấy đơn hàng theo khoảng thời gian
  async getByDateRange(startDate: Date, endDate: Date) {
    return await prisma.order.findMany({
      where: {
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
      },
      include: {
        product: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  },
};

// Database helpers cho Contact
export const contactHelpers = {
  // Tạo contact mới
  async create(data: {
    name: string;
    email: string;
    message: string;
  }) {
    return await prisma.contact.create({
      data,
    });
  },

  // Lấy tất cả contacts
  async getAll() {
    return await prisma.contact.findMany({
      orderBy: { createdAt: 'desc' },
    });
  },

  // Cập nhật trạng thái contact
  async updateStatus(id: string, status: string) {
    return await prisma.contact.update({
      where: { id },
      data: { status },
    });
  },
};

// Database helpers cho Analytics
export const analyticsHelpers = {
  // Ghi lại page view
  async recordPageView(data: {
    page: string;
    userAgent?: string;
    ip?: string;
    referrer?: string;
  }) {
    return await prisma.pageView.create({
      data,
    });
  },

  // Thống kê page views
  async getPageViewStats(days: number = 7) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    return await prisma.pageView.groupBy({
      by: ['page'],
      _count: { id: true },
      where: {
        createdAt: {
          gte: startDate,
        },
      },
      orderBy: {
        _count: {
          id: 'desc',
        },
      },
    });
  },
};

export default prisma;
