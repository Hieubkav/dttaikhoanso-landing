import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard - DT Tài Khoản Số",
  description: "Quản lý sản phẩm và đơn hàng tài khoản premium",
  robots: "noindex, nofollow", // Không cho search engine index trang admin
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      {children}
    </div>
  );
}
