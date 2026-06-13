import MapWrapper from '@/components/map/MapWrapper';
import Link from 'next/link';
import { Briefcase, Search, ShieldCheck } from 'lucide-react';
import prisma from '@/lib/prisma';

export default async function Home() {
  // Fetch providers for the map. 
  // Normally we would filter by location and isVerified.
  const providers = await prisma.providerProfile.findMany({
    include: { user: true }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-6">
          Solusi <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-400">Jasa Tukang</span> Terpercaya di Yogyakarta
        </h1>
        <p className="text-xl text-gray-600 mb-10">
          Temukan tukang ledeng, listrik, dan layanan kebersihan profesional di sekitar Anda dengan mudah dan aman.
        </p>
        
        {/* Split Role Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            href="/search"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-primary hover:bg-primary-hover text-white rounded-xl font-bold text-lg transition-transform hover:scale-105 shadow-lg shadow-primary/30"
          >
            <Search size={24} />
            Cari Tukang (User)
          </Link>
          <Link 
            href="/onboarding"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white border-2 border-gray-200 hover:border-primary text-gray-800 rounded-xl font-bold text-lg transition-transform hover:scale-105 shadow-md"
          >
            <Briefcase size={24} className="text-primary" />
            Daftar sebagai Tukang
          </Link>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-primary-light text-primary rounded-full flex items-center justify-center mb-4">
            <ShieldCheck size={28} />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Tukang Terverifikasi</h3>
          <p className="text-gray-500">Semua penyedia jasa telah melewati proses KYC untuk keamanan Anda.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-primary-light text-primary rounded-full flex items-center justify-center mb-4">
            <Search size={28} />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Hyper-Local</h3>
          <p className="text-gray-500">Temukan tukang terdekat di wilayah DIY dengan cepat melalui peta interaktif kami.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-primary-light text-primary rounded-full flex items-center justify-center mb-4">
            <Briefcase size={28} />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Pembayaran Aman</h3>
          <p className="text-gray-500">Sistem DP aman via Midtrans memastikan pekerjaan diselesaikan dengan baik.</p>
        </div>
      </div>

      {/* Map Section */}
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-gray-100 mb-16">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Tukang Tersedia di Sekitar Anda</h2>
            <p className="text-gray-500 mt-1">Pilih pin pada peta untuk melihat profil dan tarif harian.</p>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-primary bg-primary-light px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Live di Yogyakarta
          </div>
        </div>
        <MapWrapper providers={providers} />
      </div>
    </div>
  );
}
