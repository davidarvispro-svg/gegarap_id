export default function OnboardingPage() {
  return (
    <div className="max-w-xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">Daftar sebagai Tukang</h1>
      <p className="text-gray-600 mb-8">Isi data diri Anda untuk mulai mendapatkan pekerjaan di gegarap.id</p>
      
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-gray-100">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kategori Keahlian</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none">
              <option>Tukang Ledeng</option>
              <option>Tukang Listrik</option>
              <option>Pembersih Rumah</option>
              <option>Tukang Kebun</option>
              <option>Tukang Bangunan</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tarif Harian (Rp)</label>
            <input type="number" defaultValue={150000} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nomor GoPay (Untuk Pencairan)</label>
            <input type="tel" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" placeholder="08123456789" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Upload KTP (KYC)</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex items-center justify-center bg-gray-50 text-gray-500 hover:bg-gray-100 transition-colors cursor-pointer">
              Klik untuk upload foto KTP
            </div>
          </div>
          
          <button className="w-full mt-6 bg-dark hover:bg-black text-white py-3 rounded-xl font-bold text-lg transition-colors">
            Kirim Profil untuk Verifikasi
          </button>
        </div>
      </div>
    </div>
  );
}
