import { createClient } from '@supabase/supabase-js';
import type { Database } from '../types';

// Kiểm tra environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing Supabase environment variables. Please check your .env.local file.'
  );
}

// Tạo Supabase client cho client-side
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

// Tạo Supabase client với service role cho server-side operations
export const supabaseAdmin = createClient<Database>(
  supabaseUrl,
  process.env.SUPABASE_SERVICE_ROLE_KEY || supabaseAnonKey,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);

// Storage helpers
export const uploadFile = async (
  bucket: string,
  path: string,
  file: File
): Promise<{ data: unknown; error: unknown }> => {
  return await supabase.storage.from(bucket).upload(path, file, {
    cacheControl: '3600',
    upsert: false,
  });
};

export const getPublicUrl = (bucket: string, path: string): string => {
  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
};

export const deleteFile = async (
  bucket: string,
  path: string
): Promise<{ data: unknown; error: unknown }> => {
  return await supabase.storage.from(bucket).remove([path]);
};

// Database helpers
export const getProducts = async () => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('isActive', true)
    .order('createdAt', { ascending: false });

  if (error) {
    console.error('Error fetching products:', error);
    return { products: [], error };
  }

  return { products: data || [], error: null };
};

export const getProductById = async (id: string) => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .eq('isActive', true)
    .single();

  if (error) {
    console.error('Error fetching product:', error);
    return { product: null, error };
  }

  return { product: data, error: null };
};

export const createOrder = async (orderData: {
  email: string;
  productId: string;
}) => {
  const { data, error } = await supabase
    .from('orders')
    .insert([
      {
        email: orderData.email,
        productId: orderData.productId,
        status: 'pending',
      },
    ])
    .select()
    .single();

  if (error) {
    console.error('Error creating order:', error);
    return { order: null, error };
  }

  return { order: data, error: null };
};

export const getOrderById = async (id: string) => {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      *,
      product:products(*)
    `)
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching order:', error);
    return { order: null, error };
  }

  return { order: data, error: null };
};

// Real-time subscriptions
export const subscribeToProducts = (callback: (payload: unknown) => void) => {
  return supabase
    .channel('products')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'products',
      },
      callback
    )
    .subscribe();
};

export const subscribeToOrders = (callback: (payload: unknown) => void) => {
  return supabase
    .channel('orders')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'orders',
      },
      callback
    )
    .subscribe();
};

// Error handling helper
export const handleSupabaseError = (error: unknown): string => {
  if (error && typeof error === 'object') {
    const errorObj = error as { message?: string; error_description?: string };
    if (errorObj.message) {
      return errorObj.message;
    }
    if (errorObj.error_description) {
      return errorObj.error_description;
    }
  }
  return 'Đã xảy ra lỗi không xác định';
};

// Type guards
export const isSupabaseError = (error: unknown): boolean => {
  if (error && typeof error === 'object') {
    const errorObj = error as { message?: string; error_description?: string };
    return !!(errorObj.message || errorObj.error_description);
  }
  return false;
};
