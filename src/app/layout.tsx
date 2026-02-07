import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import ClientLayout from "@/components/ClientLayout";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "KKN BERDAMPAK — Mengabdi untuk Negeri",
  description: "KKN BERDAMPAK - Mengabdi untuk Negeri, Berdampak untuk Masyarakat. Transformasi pengabdian menjadi aksi nyata yang berkelanjutan.",
  keywords: ["KKN", "Kuliah Kerja Nyata", "Pengabdian Masyarakat", "BERDAMPAK"],
  authors: [{ name: "KKN BERDAMPAK" }],
  openGraph: {
    title: "KKN BERDAMPAK — Mengabdi untuk Negeri",
    description: "Transformasi pengabdian menjadi aksi nyata yang berkelanjutan.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" data-theme="light" suppressHydrationWarning>
      <head>
        <Script src="https://code.iconify.design/iconify-icon/2.1.0/iconify-icon.min.js" strategy="beforeInteractive" />
      </head>
      <body className={`${jakarta.variable} font-sans antialiased`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
