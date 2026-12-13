import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MapPin, ShieldCheck } from 'lucide-react';
import { CAMPUS_MAP_CONFIG, SAMPLE_BUDDY_PROFILES } from './services/sampleBuddyData';

// Fix default Leaflet marker icon paths in Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

export default function BuddyMapPage() {
  const [selectedSpot, setSelectedSpot] = useState(CAMPUS_MAP_CONFIG.spots[0]);

  const buddiesAtSpot = SAMPLE_BUDDY_PROFILES.filter(
    (b) => b.preferredSpotId === selectedSpot.id
  );

  return (
    <div className="space-y-6">
      {/* Privacy Notice */}
      <div className="p-4 rounded-2xl bg-sky-pale/50 border border-sky-muted/60 text-xs text-slate-soft flex items-start space-x-2.5">
        <ShieldCheck className="w-4 h-4 text-lavender-periwinkle shrink-0 mt-0.5" />
        <p>
          <strong className="text-slate-deep">Privacy-First Campus Map:</strong> Shows approximate, predefined public campus meeting spots only. Live student GPS locations and dorm addresses are never tracked or displayed.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leaflet OpenStreetMap */}
        <div className="lg:col-span-2 h-[380px] rounded-2xl overflow-hidden border border-lavender-lilac shadow-calm-sm z-10">
          <MapContainer
            center={CAMPUS_MAP_CONFIG.center}
            zoom={CAMPUS_MAP_CONFIG.zoom}
            scrollWheelZoom={false}
            className="h-full w-full"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {CAMPUS_MAP_CONFIG.spots.map((spot) => (
              <Marker
                key={spot.id}
                position={spot.coords}
                eventHandlers={{
                  click: () => setSelectedSpot(spot),
                }}
              >
                <Popup>
                  <div className="text-xs text-slate-deep space-y-1">
                    <p className="font-semibold">{spot.name}</p>
                    <p className="text-slate-soft">{spot.category}</p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Selected Spot Details */}
        <div className="p-6 rounded-2xl bg-pure/95 border border-lavender-lilac/70 shadow-calm-sm space-y-4">
          <div className="flex items-center space-x-2 text-lavender-periwinkle text-xs font-semibold">
            <MapPin className="w-4 h-4" />
            <span>{selectedSpot.category}</span>
          </div>
          <h3 className="font-display font-semibold text-xl text-slate-deep">
            {selectedSpot.name}
          </h3>
          <p className="text-xs text-slate-soft leading-relaxed">
            {selectedSpot.description}
          </p>

          <div className="pt-3 border-t border-lavender-lilac/40 space-y-2">
            <p className="text-xs font-semibold text-slate-deep">
              Sample buddies who like this spot:
            </p>
            {buddiesAtSpot.length === 0 ? (
              <p className="text-xs text-slate-muted">No sample buddies listed here yet.</p>
            ) : (
              buddiesAtSpot.map((b) => (
                <div key={b.id} className="p-3 rounded-xl bg-cloud border border-lavender-lilac/50 text-xs">
                  <p className="font-semibold text-slate-deep">{b.displayName}</p>
                  <p className="text-slate-soft">{b.buddyTypes.join(' · ')}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
