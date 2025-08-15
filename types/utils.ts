// Utility Types cho Landing Page

import { type ClassValue } from 'clsx';

// Tailwind CSS utility types
export type TailwindColor = 
  | 'primary' 
  | 'primary-light' 
  | 'secondary' 
  | 'accent' 
  | 'muted' 
  | 'background' 
  | 'foreground' 
  | 'border';

export type TailwindSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

export type TailwindSpacing = 
  | '0' | '1' | '2' | '3' | '4' | '5' | '6' | '8' | '10' | '12' 
  | '16' | '20' | '24' | '32' | '40' | '48' | '56' | '64';

// Component variant types
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export type CardVariant = 'default' | 'elevated' | 'outlined';

export type InputVariant = 'default' | 'filled' | 'outlined';

// Layout types
export type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';

export type GridCols = 1 | 2 | 3 | 4 | 5 | 6 | 12;

export type FlexDirection = 'row' | 'col' | 'row-reverse' | 'col-reverse';

export type JustifyContent = 
  | 'start' | 'end' | 'center' | 'between' | 'around' | 'evenly';

export type AlignItems = 'start' | 'end' | 'center' | 'baseline' | 'stretch';

// Animation types
export type AnimationType = 
  | 'fade-in' | 'fade-out' | 'slide-in' | 'slide-out' 
  | 'scale-in' | 'scale-out' | 'bounce' | 'pulse';

export type AnimationDuration = 'fast' | 'normal' | 'slow';

// Responsive breakpoint types
export type Breakpoint = 'sm' | 'md' | 'lg' | 'xl' | '2xl';

export type ResponsiveValue<T> = T | Partial<Record<Breakpoint, T>>;

// Form validation types
export type ValidationRule = {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: any) => boolean | string;
};

export type FormFieldType = 
  | 'text' | 'email' | 'password' | 'number' 
  | 'tel' | 'url' | 'textarea' | 'select' | 'checkbox' | 'radio';

// Loading states
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

// Modal types
export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

export type ModalPosition = 'center' | 'top' | 'bottom';

// Toast notification types
export type ToastType = 'success' | 'error' | 'warning' | 'info';

export type ToastPosition = 
  | 'top-left' | 'top-center' | 'top-right'
  | 'bottom-left' | 'bottom-center' | 'bottom-right';

// Utility function types
export type ClassNameFunction = (...classes: ClassValue[]) => string;

export type DebounceFunction<T extends (...args: any[]) => any> = (
  func: T,
  delay: number
) => (...args: Parameters<T>) => void;

export type ThrottleFunction<T extends (...args: any[]) => any> = (
  func: T,
  delay: number
) => (...args: Parameters<T>) => void;

// SEO types
export interface SEOMetadata {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  ogUrl?: string;
  twitterCard?: 'summary' | 'summary_large_image';
  canonical?: string;
}

// Analytics types
export interface AnalyticsEvent {
  name: string;
  properties?: Record<string, any>;
  timestamp?: Date;
}

export type AnalyticsProvider = 'google' | 'mixpanel' | 'amplitude';

// Error handling types
export interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
  errorInfo?: any;
}

export type ErrorFallbackComponent = React.ComponentType<{
  error: Error;
  resetError: () => void;
}>;

// Performance monitoring types
export interface PerformanceMetrics {
  fcp?: number; // First Contentful Paint
  lcp?: number; // Largest Contentful Paint
  fid?: number; // First Input Delay
  cls?: number; // Cumulative Layout Shift
  ttfb?: number; // Time to First Byte
}

// Feature flag types
export type FeatureFlag = {
  name: string;
  enabled: boolean;
  description?: string;
  rolloutPercentage?: number;
};

export type FeatureFlagContext = Record<string, boolean>;
