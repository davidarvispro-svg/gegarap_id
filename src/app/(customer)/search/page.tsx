import prisma from '@/lib/prisma';
import Link from 'next/link';

export default async function SearchPage() {
  const providers = await prisma.providerProfile.findMany({
    include: { user: true }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Cari Tukang</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {providers.map(p => (
          <div key={p.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <h3 className="text-xl font-bold text-gray-900">{p.user.name}</h3>
            <span className="inline-block px-3 py-1 bg-primary-light text-primary text-sm font-medium rounded-full mt-2">
              {p.category}
            </span>
            <div className="mt-4">
              <p className="text-gray-600">Tarif Harian:</p>
              <p className="text-2xl font-bold text-gray-900">Rp {p.dailyRate.toLocaleString('id-ID')}</p>
            </div>
            <Link 
              href={`/book/${p.id}`}
              className="mt-6 block text-center w-full bg-primary hover:bg-primary-hover text-white py-2 rounded-lg font-medium transition-colors"
            >
              Booking Sekarang
            </Link>
          </div>
        ))}
        {providers.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-500">
            Belum ada data tukang.
          </div>
        )}
      </div>
    </div>
  );
}
