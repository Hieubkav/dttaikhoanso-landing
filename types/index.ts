// Types cho Landing Page Bán Tài Khoản Premium

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl?: string;
  features: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Order {
  id: string;
  email: string;
  productId: string;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  createdAt: Date;
  product?: Product;
}

export interface CreateOrderRequest {
  email: string;
  productId: string;
}

export interface CreateOrderResponse {
  orderId: string;
  status: string;
  message?: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
}

// Component Props Types
export interface ProductCardProps {
  product: Product;
  onOrderClick: (productId: string) => void;
}

export interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  onOrderClick: (productId: string) => void;
}

export interface HeroProps {
  title: string;
  subtitle: string;
  ctaText: string;
  onCtaClick: () => void;
}

export interface HeaderProps {
  logo?: string;
  navigation?: NavigationItem[];
}

export interface NavigationItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterProps {
  companyName: string;
  contactEmail: string;
  socialLinks?: SocialLink[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

// Form Types
export interface OrderFormData {
  email: string;
  productId: string;
  terms: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ApiError {
  message: string;
  code?: string;
  details?: any;
}

// Utility Types
export type ProductCategory = 'AI' | 'Design' | 'Video' | 'Productivity';

export type OrderStatus = 'pending' | 'completed' | 'failed' | 'cancelled';

export type Theme = 'light' | 'dark';

// Environment Variables Types
export interface EnvironmentVariables {
  NEXT_PUBLIC_SUPABASE_URL: string;
  NEXT_PUBLIC_SUPABASE_ANON_KEY: string;
  SUPABASE_SERVICE_ROLE_KEY: string;
  DATABASE_URL: string;
}

// Supabase Types
export interface Database {
  public: {
    Tables: {
      products: {
        Row: Product;
        Insert: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>;
        Update: Partial<Omit<Product, 'id' | 'createdAt' | 'updatedAt'>>;
      };
      orders: {
        Row: Order;
        Insert: Omit<Order, 'id' | 'createdAt'>;
        Update: Partial<Omit<Order, 'id' | 'createdAt'>>;
      };
    };
  };
}
