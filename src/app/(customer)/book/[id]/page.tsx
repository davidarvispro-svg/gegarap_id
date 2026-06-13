'use client';

import { useState } from 'react';
import { calculateJobFinancials } from '@/lib/calculations';

// Mock data since we can't fetch it dynamically in client without an API route easily here.
// In a real app we'd fetch this or use a server component wrapping this client form.

export default function BookingPage() {
  const [days, setDays] = useState(1);
  const [consent, setConsent] = useState(false);
  
  // Hardcoded for demo, normally fetched from Prisma using params.id
  const dummyRate = 150000; 
  const financials = calculateJobFinancials(dummyRate, days);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      alert("Anda harus menyetujui penyimpanan data.");
      return;
    }
    alert(`Booking berhasil! Melanjutkan ke pembayaran DP sebesar Rp ${financials.dpAmount.toLocaleString('id-ID')}`);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Formulir Booking</h1>
      
      <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-gray-100">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
            <input required type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="Budi Santoso" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nomor WhatsApp</label>
            <input required type="tel" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="08123456789" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Alamat Lengkap (DIY)</label>
            <textarea required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" rows={3} placeholder="Jl. Kaliurang KM 5..."></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Estimasi Hari Kerja</label>
            <input 
              required 
              type="number" 
              min={1} 
              value={days}
              onChange={(e) => setDays(Number(e.target.value) || 1)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" 
            />
          </div>
          
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 mt-6">
            <h3 className="font-bold text-gray-900 mb-4">Rincian Biaya</h3>
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Tarif Harian</span>
              <span>Rp {dummyRate.toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Total Jasa ({days} hari)</span>
              <span>Rp {financials.totalFee.toLocaleString('id-ID')}</span>
            </div>
            <hr className="my-2 border-gray-200" />
            <div className="flex justify-between font-bold text-gray-900 text-lg">
              <span>DP Dibayarkan Sekarang</span>
              <span className="text-primary">Rp {financials.dpAmount.toLocaleString('id-ID')}</span>
            </div>
            <p className="text-xs text-gray-500 mt-2">*Sisa pembayaran diselesaikan setelah pekerjaan selesai.</p>
          </div>

          <label className="flex items-start gap-3 mt-6 cursor-pointer">
            <input 
              type="checkbox" 
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1 w-4 h-4 text-primary focus:ring-primary rounded border-gray-300"
            />
            <span className="text-sm text-gray-600">
              Saya setuju data WhatsApp dan Alamat disimpan untuk keperluan pekerjaan.
            </span>
          </label>

          <button 
            type="submit"
            className="w-full mt-6 bg-primary hover:bg-primary-hover text-white py-3 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-primary/30"
          >
            Bayar DP via Midtrans (Mock)
          </button>
        </div>
      </form>
    </div>
  );
}
