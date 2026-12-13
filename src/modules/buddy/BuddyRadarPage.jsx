import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Radar,
  RefreshCw,
  Map as MapIcon,
  List,
  Crosshair,
  UserPlus,
  Check,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { apiClient } from '../../services/api';

const RADIUS_OPTIONS = [
  { label: '500 m', value: 500 },
  { label: '1 km', value: 1000 },
  { label: '3 km', value: 3000 },
  { label: '5 km', value: 5000 },
];

function RecenterMap({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

export default function BuddyRadarPage({
  userProfile,
  sentRequests,
  onSendRequest,
  onBrowseProfiles,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState('idle'); // 'idle' | 'scanning' | 'results' | 'error'
  const [statusText, setStatusText] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [radiusMeters, setRadiusMeters] = useState(1000);
  const [userCoords, setUserCoords] = useState(null);
  const [nearbyBuddies, setNearbyBuddies] = useState([]);
  const [viewMode, setViewMode] = useState('map'); // 'map' | 'list'
  const [locationSharing, setLocationSharing] = useState(false);
  const [sharingNotice, setSharingNotice] = useState('');

  const participantId = userProfile?.collegeEmail || 'local-student-preview';

  const runScan = async (overrideRadius = radiusMeters) => {
    if (!navigator.geolocation) {
      setPhase('error');
      setErrorMessage('Geolocation is not supported by your browser.');
      return;
    }

    setPhase('scanning');
    setErrorMessage('');
    setStatusText('Getting your location...');

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;
          setUserCoords([lat, lng]);
          setStatusText('Looking around your campus...');

          if (locationSharing && userProfile?.isDiscoverable) {
            const locRes = await apiClient.updateBuddyLocation({
              participant_id: participantId,
              display_name: userProfile.displayName || 'Student',
              college_verified: Boolean(userProfile.isVerifiedPreview),
              is_discoverable: Boolean(userProfile.isDiscoverable),
              location_enabled: true,
              lat,
              lng,
              interests: userProfile.interests || [],
              buddy_types: userProfile.buddyTypes || [],
            });
            if (!locRes.ok) {
              setPhase('error');
              setErrorMessage(locRes.error || 'Could not update your location sharing status.');
              return;
            }
          }

          setStatusText('Searching for nearby buddies...');
          const res = await apiClient.scanNearbyBuddies({
            participant_id: participantId,
            lat,
            lng,
            radius_meters: overrideRadius,
          });

          if (!res.ok) {
            setPhase('error');
            setErrorMessage(
              res.error ||
                'Unable to reach the Buddy Radar backend service. Please ensure the FastAPI backend is running.'
            );
            return;
          }

          setNearbyBuddies(res.data?.buddies || []);
          setPhase('results');
        } catch (e) {
          setPhase('error');
          setErrorMessage(e?.message || 'Unexpected error during nearby scan.');
        }
      },
      (err) => {
        setPhase('error');
        if (err.code === 1) {
          setErrorMessage(
            'Location permission was denied. You can still browse buddy profiles without sharing your location.'
          );
        } else if (err.code === 2) {
          setErrorMessage(
            'Your device location is currently unavailable. Check that Location Services are enabled in your OS/browser.'
          );
        } else if (err.code === 3) {
          setErrorMessage(
            'Getting your location timed out. Please ensure Location Services are enabled and try again.'
          );
        } else {
          setErrorMessage('Could not determine your current location. Please try again.');
        }
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 }
    );
  };

  const handleToggleLocationSharing = async () => {
    const next = !locationSharing;
    setSharingNotice('');
    if (next && (!userProfile || !userProfile.isDiscoverable)) {
      setSharingNotice('Create and opt in to a Buddy Profile first to share your location.');
      return;
    }
    setLocationSharing(next);
    if (!next) {
      await apiClient.updateBuddyLocation({
        participant_id: participantId,
        display_name: userProfile?.displayName || 'Student',
        college_verified: Boolean(userProfile?.isVerifiedPreview),
        is_discoverable: Boolean(userProfile?.isDiscoverable),
        location_enabled: false,
      });
    } else if (userCoords && userProfile?.isDiscoverable) {
      await apiClient.updateBuddyLocation({
        participant_id: participantId,
        display_name: userProfile.displayName || 'Student',
        college_verified: Boolean(userProfile.isVerifiedPreview),
        is_discoverable: Boolean(userProfile.isDiscoverable),
        location_enabled: true,
        lat: userCoords[0],
        lng: userCoords[1],
        interests: userProfile.interests || [],
        buddy_types: userProfile.buddyTypes || [],
      });
    }
  };

  const formatDistance = (meters) => {
    if (meters < 1000) return `~${meters} m away`;
    return `~${(meters / 1000).toFixed(1)} km away`;
  };

  return (
    <div className="space-y-8">
      {/* Privacy & Location Sharing Toggle */}
      <div className="p-4 rounded-2xl bg-sky-pale/50 border border-sky-muted/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-soft">
        <div className="flex items-start space-x-2.5">
          <ShieldCheck className="w-4 h-4 text-lavender-periwinkle shrink-0 mt-0.5" />
          <p>
            Your location helps us find nearby students who have also chosen to be discoverable.{' '}
            <strong className="text-slate-deep">Your precise location is never shown to other students.</strong>
          </p>
        </div>
        <button
          onClick={handleToggleLocationSharing}
          className={`px-3.5 py-1.5 rounded-full font-semibold shrink-0 transition-calm ${
            locationSharing
              ? 'bg-slate-deep text-pure'
              : 'bg-pure border border-lavender-lilac text-slate-deep hover:bg-lavender-mist'
          }`}
        >
          {locationSharing ? 'Location Sharing: On' : 'Location Sharing: Off'}
        </button>
      </div>

      {sharingNotice && (
        <p className="text-xs font-semibold text-slate-deep bg-lavender-mist/70 px-4 py-2.5 rounded-xl border border-lavender-lilac">
          {sharingNotice}
        </p>
      )}

      {/* IDLE: Buddy Radar Home Screen */}
      {phase === 'idle' && (
        <div className="py-12 px-6 rounded-3xl bg-pure/85 border border-lavender-lilac/70 shadow-calm-sm text-center space-y-8">
          <div className="space-y-2 max-w-md mx-auto">
            <h2 className="text-3xl sm:text-4xl font-display font-semibold text-slate-deep">
              Who's around?
            </h2>
            <p className="text-sm text-slate-soft leading-relaxed">
              Discover students nearby who are open to making new connections.
            </p>
          </div>

          <div className="flex justify-center">
            <motion.button
              onClick={() => runScan(radiusMeters)}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              className="relative w-44 h-44 rounded-full flex flex-col items-center justify-center text-pure font-semibold shadow-calm-md focus:outline-none"
              style={{
                background: 'linear-gradient(135deg, #9295C7 0%, #BBD7EE 100%)',
              }}
            >
              <Radar className="w-10 h-10 mb-2" />
              <span className="text-sm tracking-wider uppercase">SCAN NEARBY</span>
            </motion.button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-slate-muted">Search radius:</span>
            {RADIUS_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setRadiusMeters(opt.value)}
                className={`px-3 py-1 rounded-full font-semibold transition-calm ${
                  radiusMeters === opt.value
                    ? 'bg-slate-deep text-pure'
                    : 'bg-cloud text-slate-soft border border-lavender-lilac/60 hover:bg-lavender-mist'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* SCANNING: Calming Radar Animation */}
      {phase === 'scanning' && (
        <div className="py-16 px-6 rounded-3xl bg-pure/90 border border-lavender-lilac/70 shadow-calm-sm text-center space-y-8">
          <div className="relative w-56 h-56 mx-auto flex items-center justify-center">
            {!shouldReduceMotion && (
              <>
                <motion.span
                  className="absolute inset-0 rounded-full border-2 border-lavender-lilac"
                  animate={{ scale: [0.4, 1.3], opacity: [0.8, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
                />
                <motion.span
                  className="absolute inset-0 rounded-full border-2 border-sky-light"
                  animate={{ scale: [0.4, 1.3], opacity: [0.8, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut', delay: 0.8 }}
                />
                <motion.div
                  className="absolute inset-4 rounded-full opacity-30"
                  style={{
                    background:
                      'conic-gradient(from 0deg, rgba(146,149,199,0.5) 0deg, transparent 70deg)',
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                />
              </>
            )}
            <div className="relative w-14 h-14 rounded-full bg-lavender-periwinkle text-pure flex items-center justify-center shadow-calm-sm">
              <Radar className="w-6 h-6" />
            </div>
          </div>

          <div className="space-y-1">
            <p className="font-display font-semibold text-xl text-slate-deep">{statusText}</p>
            <p className="text-xs text-slate-soft">Radius: {radiusMeters >= 1000 ? `${radiusMeters / 1000} km` : `${radiusMeters} m`}</p>
          </div>
        </div>
      )}

      {/* ERROR STATE */}
      {phase === 'error' && (
        <div className="p-8 rounded-3xl bg-pure/90 border border-lavender-lilac/70 text-center space-y-4">
          <AlertCircle className="w-8 h-8 text-lavender-periwinkle mx-auto" />
          <p className="font-display font-semibold text-lg text-slate-deep">
            Could not complete nearby scan
          </p>
          <p className="text-xs sm:text-sm text-slate-soft max-w-md mx-auto">{errorMessage}</p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              onClick={() => runScan(radiusMeters)}
              className="px-5 py-2.5 rounded-full bg-slate-deep text-pure text-xs font-semibold"
            >
              Try Again
            </button>
            <button
              onClick={onBrowseProfiles}
              className="px-5 py-2.5 rounded-full border border-lavender-lilac text-slate-deep text-xs font-semibold hover:bg-lavender-mist"
            >
              Browse Buddy Profiles without location
            </button>
          </div>
        </div>
      )}

      {/* RESULTS: Live Map + Nearby Student Cards (or Genuine Empty State) */}
      {phase === 'results' && (
        <div className="space-y-6">
          {/* Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-pure/90 border border-lavender-lilac/70">
            <div className="flex items-center space-x-2 text-xs">
              <span className="font-semibold text-slate-deep">
                {nearbyBuddies.length} {nearbyBuddies.length === 1 ? 'student' : 'students'} nearby
              </span>
              <span className="text-slate-muted">·</span>
              <select
                value={radiusMeters}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setRadiusMeters(val);
                  runScan(val);
                }}
                className="px-2.5 py-1 rounded-full border border-lavender-lilac bg-cloud text-xs font-semibold text-slate-deep"
              >
                {RADIUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode(viewMode === 'map' ? 'list' : 'map')}
                className="px-3 py-1.5 rounded-full border border-lavender-lilac text-xs font-semibold text-slate-deep hover:bg-cloud flex items-center space-x-1"
              >
                {viewMode === 'map' ? <List className="w-3.5 h-3.5" /> : <MapIcon className="w-3.5 h-3.5" />}
                <span>{viewMode === 'map' ? 'List View' : 'Map View'}</span>
              </button>
              <button
                onClick={() => runScan(radiusMeters)}
                className="px-3 py-1.5 rounded-full bg-slate-deep text-pure text-xs font-semibold flex items-center space-x-1"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Refresh</span>
              </button>
            </div>
          </div>

          {/* Map View */}
          {viewMode === 'map' && userCoords && (
            <div className="relative h-[360px] rounded-2xl overflow-hidden border border-lavender-lilac shadow-calm-sm z-10">
              <MapContainer center={userCoords} zoom={15} scrollWheelZoom={false} className="h-full w-full">
                <RecenterMap center={userCoords} />
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Circle
                  center={userCoords}
                  radius={radiusMeters}
                  pathOptions={{ color: '#9295C7', fillColor: '#CDE7F5', fillOpacity: 0.2 }}
                />
                <Marker position={userCoords}>
                  <Popup>You are here</Popup>
                </Marker>
                {nearbyBuddies.map((b) => (
                  <Marker key={b.id} position={[b.approxLat, b.approxLng]}>
                    <Popup>
                      <div className="text-xs text-slate-deep space-y-1">
                        <p className="font-semibold">{b.displayName}</p>
                        <p className="text-slate-soft">{formatDistance(b.approxDistanceMeters)}</p>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
              <button
                onClick={() => setUserCoords([...userCoords])}
                className="absolute bottom-3 right-3 z-[400] p-2.5 rounded-full bg-pure border border-lavender-lilac shadow-calm-sm text-slate-deep hover:bg-cloud"
                title="Recenter map"
                aria-label="Recenter map"
              >
                <Crosshair className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Genuine Empty State or Real Nearby Student Cards */}
          {nearbyBuddies.length === 0 ? (
            <div className="p-10 rounded-3xl bg-pure/90 border border-lavender-lilac/70 text-center space-y-4">
              <h3 className="font-display font-semibold text-xl text-slate-deep">
                Looks a little quiet around here.
              </h3>
              <p className="text-xs sm:text-sm text-slate-soft max-w-md mx-auto leading-relaxed">
                No students nearby have enabled Buddy Radar yet. You can try a wider search area or check again later.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  onClick={() => runScan(radiusMeters)}
                  className="px-5 py-2.5 rounded-full bg-slate-deep text-pure text-xs font-semibold"
                >
                  Scan Again
                </button>
                {radiusMeters < 5000 && (
                  <button
                    onClick={() => {
                      const nextRadius = 5000;
                      setRadiusMeters(nextRadius);
                      runScan(nextRadius);
                    }}
                    className="px-5 py-2.5 rounded-full bg-sky-pale text-slate-deep text-xs font-semibold"
                  >
                    Expand Search Radius (5 km)
                  </button>
                )}
                <button
                  onClick={onBrowseProfiles}
                  className="px-5 py-2.5 rounded-full border border-lavender-lilac text-slate-deep text-xs font-semibold hover:bg-lavender-mist"
                >
                  Browse Buddy Profiles without location
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {nearbyBuddies.map((buddy) => {
                const isRequested = sentRequests.some((r) => r.receiverId === buddy.id);
                return (
                  <div
                    key={buddy.id}
                    className="p-5 rounded-2xl bg-pure/95 border border-lavender-lilac/70 shadow-calm-sm flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-display font-semibold text-lg text-slate-deep">
                          {buddy.displayName}
                        </h4>
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-sky-pale text-slate-deep">
                          {formatDistance(buddy.approxDistanceMeters)}
                        </span>
                      </div>
                      {buddy.interests?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {buddy.interests.map((tag) => (
                            <span
                              key={tag}
                              className="text-[11px] px-2.5 py-0.5 rounded-full bg-cloud border border-lavender-lilac/60 text-slate-soft"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      disabled={isRequested}
                      onClick={() => onSendRequest(buddy)}
                      className={`w-full py-2.5 px-4 rounded-full text-xs font-semibold flex items-center justify-center space-x-1.5 transition-calm ${
                        isRequested
                          ? 'bg-lavender-mist text-slate-soft'
                          : 'bg-slate-deep hover:bg-slate-soft text-pure'
                      }`}
                    >
                      {isRequested ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Request Sent</span>
                        </>
                      ) : (
                        <>
                          <UserPlus className="w-3.5 h-3.5" />
                          <span>Send Buddy Request</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
