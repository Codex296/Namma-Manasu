import React, { useState, useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import L from 'leaflet';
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

function RecenterMap({ center, recenterTrigger }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, map.getZoom(), { animate: true });
    }
  }, [center, recenterTrigger, map]);
  return null;
}

function getDevicePosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject({ code: 0, message: 'Geolocation is not supported by your browser.' });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      resolve,
      (err) => {
        // Retry once with standard accuracy if high accuracy timed out or was unavailable
        if (err.code === 2 || err.code === 3) {
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: false,
            timeout: 12000,
            maximumAge: 60000,
          });
        } else {
          reject(err);
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
    );
  });
}

function formatGeolocationError(err) {
  if (err?.code === 1) {
    return 'Location permission was denied in your browser. Allow location access in your browser settings and retry, or browse Buddy profiles without location.';
  }
  if (err?.code === 2) {
    return 'Your device location is currently unavailable. Check that Location Services are enabled on your device/OS and retry.';
  }
  if (err?.code === 3) {
    return 'Getting your location timed out. Please ensure Location Services are enabled and retry.';
  }
  return err?.message || 'Could not determine your current location. Please check browser permissions and retry.';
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
  const [accuracyMeters, setAccuracyMeters] = useState(null);
  const [recenterTrigger, setRecenterTrigger] = useState(0);
  const [nearbyBuddies, setNearbyBuddies] = useState([]);
  const [viewMode, setViewMode] = useState('map'); // 'map' | 'list'
  const [locationSharing, setLocationSharing] = useState(false);
  const [sharingNotice, setSharingNotice] = useState('');

  useEffect(() => {
    let mounted = true;
    apiClient.getBuddyLocationStatus().then((res) => {
      if (mounted && res.ok && typeof res.data?.location_enabled === 'boolean') {
        setLocationSharing(res.data.location_enabled);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Live auto-refresh nearby buddies every 7s while viewing results
  useEffect(() => {
    if (phase !== 'results' || !userCoords) return;
    const interval = setInterval(async () => {
      if (locationSharing) {
        await apiClient.updateBuddyLocation({
          location_enabled: true,
          lat: userCoords[0],
          lng: userCoords[1],
        });
      }
      const res = await apiClient.scanNearbyBuddies({
        lat: userCoords[0],
        lng: userCoords[1],
        radius_meters: radiusMeters,
      });
      if (res.ok && res.data?.buddies) {
        setNearbyBuddies(res.data.buddies);
      }
    }, 7000);
    return () => clearInterval(interval);
  }, [phase, userCoords, radiusMeters, locationSharing]);

  const youAreHereIcon = useMemo(
    () =>
      L.divIcon({
        className: 'namma-you-marker',
        html: '<div style="width:18px;height:18px;border-radius:9999px;background:#46546D;border:3px solid #FFFFFF;box-shadow:0 0 0 4px rgba(146,149,199,0.45);"></div>',
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      }),
    []
  );

  const buddyMarkerIcon = useMemo(
    () =>
      L.divIcon({
        className: 'namma-buddy-marker',
        html: '<div style="width:16px;height:16px;border-radius:9999px;background:#9295C7;border:2.5px solid #FFFFFF;box-shadow:0 2px 6px rgba(70,84,109,0.35);"></div>',
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      }),
    []
  );

  const runScan = async (overrideRadius = radiusMeters, forceShare = locationSharing) => {
    if (typeof window !== 'undefined' && !window.isSecureContext) {
      setPhase('error');
      setErrorMessage(
        'Browser geolocation requires a secure HTTPS connection (or localhost). If you opened this from another device over http://, use an HTTPS link so your browser can access GPS.'
      );
      return;
    }

    if (!navigator.geolocation) {
      setPhase('error');
      setErrorMessage('Geolocation is not supported by your browser. You can still browse Buddy profiles without location.');
      return;
    }

    setPhase('scanning');
    setErrorMessage('');
    setStatusText('Requesting location permission...');

    try {
      setStatusText('Getting current coordinates...');
      const pos = await getDevicePosition();
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      const acc = typeof pos.coords.accuracy === 'number' ? Math.round(pos.coords.accuracy) : null;
      setUserCoords([lat, lng]);
      setAccuracyMeters(acc);
      setRecenterTrigger((n) => n + 1);

      setStatusText('Checking location-sharing preference...');
      if (forceShare) {
        const locRes = await apiClient.updateBuddyLocation({
          location_enabled: true,
          lat,
          lng,
        });
        if (!locRes.ok) {
          console.warn('[BuddyRadar] Location update failed:', locRes.error);
          setPhase('error');
          setErrorMessage(locRes.error || 'Could not update your location sharing status on the backend.');
          return;
        }
        setLocationSharing(true);
      }

      setStatusText('Searching for nearby students...');
      const res = await apiClient.scanNearbyBuddies({
        lat,
        lng,
        radius_meters: overrideRadius,
      });

      if (!res.ok) {
        console.warn('[BuddyRadar] Scan request failed:', res.error);
        setPhase('error');
        setErrorMessage(
          res.error ||
            'Unable to reach the Buddy Radar backend service. Please ensure the FastAPI backend is running and you are signed in.'
        );
        return;
      }

      setNearbyBuddies(res.data?.buddies || []);
      setPhase('results');
    } catch (err) {
      console.warn('[BuddyRadar] Geolocation failed:', err?.code || err?.message);
      setPhase('error');
      setErrorMessage(formatGeolocationError(err));
    }
  };

  const handleToggleLocationSharing = async () => {
    const next = !locationSharing;
    setSharingNotice('');

    if (!next) {
      setLocationSharing(false);
      const res = await apiClient.updateBuddyLocation({ location_enabled: false });
      if (!res.ok) {
        setSharingNotice(res.error || 'Could not clear your shared location on the server.');
      } else {
        setSharingNotice('Location sharing stopped. You are no longer visible on Buddy Radar.');
      }
      return;
    }

    if (typeof window !== 'undefined' && !window.isSecureContext) {
      setSharingNotice(
        'Browser geolocation requires HTTPS (or localhost). Open the app over HTTPS to share your live location.'
      );
      return;
    }

    try {
      let coords = userCoords;
      if (!coords) {
        setSharingNotice('Requesting your current location...');
        const pos = await getDevicePosition();
        coords = [pos.coords.latitude, pos.coords.longitude];
        setUserCoords(coords);
        if (typeof pos.coords.accuracy === 'number') {
          setAccuracyMeters(Math.round(pos.coords.accuracy));
        }
      }
      const res = await apiClient.updateBuddyLocation({
        location_enabled: true,
        lat: coords[0],
        lng: coords[1],
      });
      if (!res.ok) {
        setLocationSharing(false);
        setSharingNotice(res.error || 'Could not enable location sharing.');
        return;
      }
      setLocationSharing(true);
      setSharingNotice('Location sharing is on (approximate area only, expires automatically after 30 minutes).');
    } catch (err) {
      setLocationSharing(false);
      setSharingNotice(formatGeolocationError(err));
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
          {locationSharing ? 'Stop Sharing Location' : 'Share My Location'}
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
          {!locationSharing && (
            <div className="p-3.5 rounded-2xl bg-lavender-mist/70 border border-lavender-lilac flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-deep">
              <span>
                You are scanning privately. Turn on location sharing so nearby friends can see you on their Radar too.
              </span>
              <button
                onClick={handleToggleLocationSharing}
                className="px-4 py-1.5 rounded-full bg-slate-deep text-pure font-semibold shrink-0"
              >
                Share My Location
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-pure/90 border border-lavender-lilac/70">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-slate-deep">
                {nearbyBuddies.length} {nearbyBuddies.length === 1 ? 'student' : 'students'} nearby
              </span>
              {accuracyMeters !== null && (
                <>
                  <span className="text-slate-muted">·</span>
                  <span className="text-slate-soft">Location accuracy: ~{accuracyMeters} m</span>
                </>
              )}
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
                <RecenterMap center={userCoords} recenterTrigger={recenterTrigger} />
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Circle
                  center={userCoords}
                  radius={radiusMeters}
                  pathOptions={{ color: '#9295C7', fillColor: '#CDE7F5', fillOpacity: 0.2 }}
                />
                <Marker position={userCoords} icon={youAreHereIcon}>
                  <Popup>You are here</Popup>
                </Marker>
                {nearbyBuddies.map((b) => (
                  <Marker key={b.id} position={[b.approxLat, b.approxLng]} icon={buddyMarkerIcon}>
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
                onClick={() => setRecenterTrigger((n) => n + 1)}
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
