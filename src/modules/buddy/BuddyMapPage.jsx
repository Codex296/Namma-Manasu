import React, { useState, useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MapPin, ShieldCheck } from 'lucide-react';
import { CAMPUS_MAP_CONFIG } from './services/sampleBuddyData';

function FocusSpot({ coords }) {
  const map = useMap();
  useEffect(() => {
    if (coords) {
      map.setView(coords, CAMPUS_MAP_CONFIG.zoom, { animate: true });
    }
  }, [coords, map]);
  return null;
}

export default function BuddyMapPage() {
  const [selectedSpot, setSelectedSpot] = useState(CAMPUS_MAP_CONFIG.spots[0]);

  const spotIcon = useMemo(
    () =>
      L.divIcon({
        className: 'namma-campus-spot-marker',
        html: '<div style="width:16px;height:16px;border-radius:9999px;background:#9295C7;border:2.5px solid #FFFFFF;box-shadow:0 2px 6px rgba(70,84,109,0.4);"></div>',
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      }),
    []
  );

  const selectedSpotIcon = useMemo(
    () =>
      L.divIcon({
        className: 'namma-campus-spot-marker-active',
        html: '<div style="width:20px;height:20px;border-radius:9999px;background:#46546D;border:3px solid #FFFFFF;box-shadow:0 0 0 4px rgba(146,149,199,0.45);"></div>',
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      }),
    []
  );

  return (
    <div className="space-y-6">
      {/* Privacy & Campus Location Notice */}
      <div className="p-4 rounded-2xl bg-sky-pale/50 border border-sky-muted/60 text-xs text-slate-soft flex items-start space-x-2.5">
        <ShieldCheck className="w-4 h-4 text-lavender-periwinkle shrink-0 mt-0.5" />
        <p>
          <strong className="text-slate-deep">{CAMPUS_MAP_CONFIG.collegeName}:</strong>{' '}
          {CAMPUS_MAP_CONFIG.address}. These are public campus meeting spots only—no live student GPS locations or private addresses are displayed here.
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
            <FocusSpot coords={selectedSpot?.coords} />
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {CAMPUS_MAP_CONFIG.spots.map((spot) => (
              <Marker
                key={spot.id}
                position={spot.coords}
                icon={spot.id === selectedSpot.id ? selectedSpotIcon : spotIcon}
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

        {/* Selected Spot Details & Spot List */}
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
              Public Campus Spots at BIT:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {CAMPUS_MAP_CONFIG.spots.map((spot) => (
                <button
                  key={spot.id}
                  onClick={() => setSelectedSpot(spot)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-calm ${
                    selectedSpot.id === spot.id
                      ? 'bg-slate-deep text-pure'
                      : 'bg-cloud border border-lavender-lilac/60 text-slate-soft hover:bg-lavender-mist'
                  }`}
                >
                  {spot.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
