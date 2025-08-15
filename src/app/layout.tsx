import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tài Khoản Premium - GPT, Grok, CapCut, Canva, Veo3",
  description: "Mua tài khoản premium chất lượng cao cho GPT, Grok, CapCut, Canva, Veo3. Giá tốt, uy tín, giao hàng nhanh chóng.",
  keywords: ["tài khoản premium", "GPT", "Grok", "CapCut", "Canva", "Veo3", "AI", "design"],
  authors: [{ name: "DT Tài Khoản Số" }],
  creator: "DT Tài Khoản Số",
  publisher: "DT Tài Khoản Số",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    title: "Tài Khoản Premium - GPT, Grok, CapCut, Canva, Veo3",
    description: "Mua tài khoản premium chất lượng cao cho GPT, Grok, CapCut, Canva, Veo3. Giá tốt, uy tín, giao hàng nhanh chóng.",
    siteName: "DT Tài Khoản Số",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tài Khoản Premium - GPT, Grok, CapCut, Canva, Veo3",
    description: "Mua tài khoản premium chất lượng cao cho GPT, Grok, CapCut, Canva, Veo3. Giá tốt, uy tín, giao hàng nhanh chóng.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={inter.variable}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
