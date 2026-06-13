import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });

export const metadata: Metadata = {
  title: "gegarap.id - Jasa Tukang Yogyakarta",
  description: "Cari jasa tukang ledeng, listrik, dan kebersihan terbaik di DIY.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.variable} font-sans bg-gray-50 text-gray-900`}>
        <header className="bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <div className="flex-shrink-0 flex items-center">
                <span className="text-2xl font-bold text-primary tracking-tight">gegarap.id</span>
              </div>
              <div className="flex items-center gap-4">
                <a href="#" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">Masuk</a>
                <a href="#" className="bg-primary hover:bg-primary-hover text-white text-sm px-4 py-2 rounded-full font-medium transition-colors shadow-sm">Daftar</a>
              </div>
            </div>
          </div>
        </header>
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-white mt-12 py-8 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-500">
            &copy; {new Date().getFullYear()} gegarap.id. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
