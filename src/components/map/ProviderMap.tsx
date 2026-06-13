'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import Link from 'next/link';

const customIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

interface MapProps {
  providers: {
    id: string;
    user: { name: string };
    category: string;
    dailyRate: number;
    latitude: number;
    longitude: number;
  }[];
}

export default function ProviderMap({ providers }: MapProps) {
  const position: [number, number] = [-7.7956, 110.3695]; // Center Yogyakarta

  return (
    <div className="h-[500px] w-full rounded-2xl overflow-hidden shadow-xl border border-gray-200 relative z-0">
      <MapContainer center={position} zoom={13} scrollWheelZoom={false} className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* User Location */}
        <Marker position={position} icon={customIcon}>
          <Popup>
            <div className="font-semibold text-primary">Lokasi Anda</div>
          </Popup>
        </Marker>

        {providers.map((provider) => (
          <Marker 
            key={provider.id} 
            position={[provider.latitude, provider.longitude]} 
            icon={customIcon}
          >
            <Popup className="rounded-lg">
              <div className="flex flex-col gap-2 min-w-[200px]">
                <div className="font-bold text-gray-900 text-lg">{provider.user.name}</div>
                <div className="text-sm font-medium text-primary bg-primary-light px-2 py-1 rounded-md inline-block w-fit">
                  {provider.category}
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  Tarif: <span className="font-semibold">Rp {provider.dailyRate.toLocaleString('id-ID')}/hari</span>
                </div>
                <Link 
                  href={`/book/${provider.id}`}
                  className="mt-3 bg-primary hover:bg-primary-hover text-white text-center text-sm py-2 px-4 rounded-md font-medium transition-colors shadow-sm"
                >
                  Hubungi Tukang
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
