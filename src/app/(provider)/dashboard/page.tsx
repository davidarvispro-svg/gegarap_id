export default function ProviderDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Dashboard Tukang</h1>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-600">Status:</span>
          <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-bold rounded-full">Tersedia</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 mb-1">Total Pendapatan</h3>
          <p className="text-3xl font-bold text-gray-900">Rp 4.500.000</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 mb-1">Pekerjaan Selesai</h3>
          <p className="text-3xl font-bold text-gray-900">12</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 mb-1">Pekerjaan Berjalan</h3>
          <p className="text-3xl font-bold text-gray-900">1</p>
        </div>
      </div>

      <h2 className="text-xl font-bold mb-4">Pekerjaan Masuk (Menunggu)</h2>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-3 text-sm font-medium text-gray-500">Pelanggan</th>
              <th className="px-6 py-3 text-sm font-medium text-gray-500">Alamat</th>
              <th className="px-6 py-3 text-sm font-medium text-gray-500">Estimasi</th>
              <th className="px-6 py-3 text-sm font-medium text-gray-500">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            <tr>
              <td className="px-6 py-4">
                <div className="font-medium text-gray-900">Bapak Susanto</div>
                <div className="text-sm text-gray-500">08122334455</div>
              </td>
              <td className="px-6 py-4 text-sm text-gray-600">Jl. Kaliurang KM 5, Sleman</td>
              <td className="px-6 py-4">
                <div className="text-sm font-medium text-gray-900">2 Hari</div>
                <div className="text-xs text-gray-500">Rp 300.000 (Total)</div>
              </td>
              <td className="px-6 py-4">
                <button className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Terima
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
