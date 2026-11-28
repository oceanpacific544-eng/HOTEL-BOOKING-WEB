import React, { useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import { MapPin, Navigation, Phone, MessageCircle, Mail } from 'lucide-react';

export interface NearbyPlace {
  id: string;
  name: string;
  category: string;
  distance: string;
  travelTime: string;
  lat: number;
  lng: number;
  note: string;
  isHotel?: boolean;
}

export const NEARBY_PLACES: NearbyPlace[] = [
  {
    id: 'aurelia',
    name: 'The Aurelia Udaipur',
    category: 'Palace Property',
    distance: '0.0 km',
    travelTime: 'Lakefront Ghat',
    lat: 24.5764,
    lng: 73.6808,
    note: 'No. 14 Jagdish Ghat Road, Lake Pichola, Udaipur 313001',
    isHotel: true,
  },
  {
    id: 'jagdish-temple',
    name: 'Jagdish Temple',
    category: 'Heritage Landmark',
    distance: '1.1 km',
    travelTime: '4 mins',
    lat: 24.5798,
    lng: 73.6836,
    note: '17th-century Indo-Aryan sandstone temple in the old city.',
  },
  {
    id: 'city-palace',
    name: 'City Palace Museum',
    category: 'Royal Monument',
    distance: '1.4 km',
    travelTime: '6 mins',
    lat: 24.5764,
    lng: 73.6835,
    note: 'Direct palace boat crossing available from our private jetty.',
  },
  {
    id: 'railway',
    name: 'Udaipur City Railway Station',
    category: 'Rail Transit',
    distance: '4.2 km',
    travelTime: '14 mins',
    lat: 24.5695,
    lng: 73.7003,
    note: 'Private sedan transfers coordinated for Palace on Wheels & express arrivals.',
  },
  {
    id: 'airport',
    name: 'Maharana Pratap Airport (UDR)',
    category: 'Aviation',
    distance: '22.0 km',
    travelTime: '25 mins',
    lat: 24.6177,
    lng: 73.8961,
    note: 'Direct flights from Delhi, Mumbai, Bengaluru & Jaipur.',
  },
];

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

interface PlaceMarkerProps {
  place: NearbyPlace;
  isSelected: boolean;
  onSelect: (place: NearbyPlace) => void;
  onClose: () => void;
}

const PlaceMarker: React.FC<PlaceMarkerProps> = ({
  place,
  isSelected,
  onSelect,
  onClose,
}) => {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: place.lat, lng: place.lng }}
        title={place.name}
        onClick={() => onSelect(place)}
      >
        <Pin
          background={place.isHotel ? '#0B132B' : '#C6A45C'}
          borderColor={place.isHotel ? '#C6A45C' : '#0B132B'}
          glyphColor={place.isHotel ? '#C6A45C' : '#0B132B'}
          scale={place.isHotel ? 1.25 : 1.0}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow anchor={marker} onCloseClick={onClose} maxWidth={240}>
          <div className="p-1 text-[#0B132B]">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8C6D2E]">
              {place.category} · {place.travelTime}
            </p>
            <p className="mt-0.5 text-sm font-semibold">{place.name}</p>
            <p className="mt-1 text-xs leading-snug text-[#0B132B]/75">{place.note}</p>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

const MapCanvasInner: React.FC<{
  selectedPlace: NearbyPlace;
  onSelectPlace: (place: NearbyPlace) => void;
}> = ({ selectedPlace, onSelectPlace }) => {
  const status = useApiLoadingStatus();
  const [openInfoId, setOpenInfoId] = useState<string | null>('aurelia');

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return <FallbackNeighborhoodPreview selectedPlace={selectedPlace} />;
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      center={{ lat: selectedPlace.lat, lng: selectedPlace.lng }}
      defaultZoom={14}
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      className="h-full w-full"
    >
      {NEARBY_PLACES.map((place) => (
        <PlaceMarker
          key={place.id}
          place={place}
          isSelected={openInfoId === place.id}
          onSelect={(p) => {
            onSelectPlace(p);
            setOpenInfoId(p.id);
          }}
          onClose={() => setOpenInfoId(null)}
        />
      ))}
    </GoogleMap>
  );
};

const FallbackNeighborhoodPreview: React.FC<{ selectedPlace: NearbyPlace }> = ({
  selectedPlace,
}) => (
  <div className="relative flex h-full w-full flex-col justify-between bg-[#0B132B] p-6 text-[#FAF8F4]">
    <div
      className="pointer-events-none absolute inset-0 opacity-20"
      style={{
        backgroundImage:
          'radial-gradient(circle at 35% 45%, rgba(198,164,92,0.35), transparent 55%), linear-gradient(to right, rgba(250,248,244,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(250,248,244,0.08) 1px, transparent 1px)',
        backgroundSize: '100% 100%, 36px 36px, 36px 36px',
      }}
    />
    <div className="relative z-10 flex items-center justify-between text-xs text-[#C6A45C]">
      <span className="font-semibold uppercase tracking-widest">Lake Pichola · Udaipur</span>
      <span className="tabular-nums">
        {selectedPlace.lat.toFixed(4)}° N, {selectedPlace.lng.toFixed(4)}° E
      </span>
    </div>
    <div className="relative z-10 my-auto max-w-md border border-[#C6A45C]/45 bg-[#121D3D]/95 p-5">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C6A45C]">
        {selectedPlace.category} · {selectedPlace.distance} ({selectedPlace.travelTime})
      </p>
      <p className="mt-1 font-display text-2xl font-medium text-[#FAF8F4]">
        {selectedPlace.name}
      </p>
      <p className="mt-2 text-xs leading-relaxed text-[#FAF8F4]/75">{selectedPlace.note}</p>
    </div>
    <div className="relative z-10 flex items-center justify-between text-xs text-[#FAF8F4]/70">
      <span>No. 14 Jagdish Ghat Road, Pichola, Udaipur</span>
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${selectedPlace.lat},${selectedPlace.lng}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 font-semibold text-[#C6A45C] underline underline-offset-4"
      >
        <Navigation className="h-3.5 w-3.5" />
        Open in Google Maps
      </a>
    </div>
  </div>
);

export const UdaipurMapSection: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [selectedPlace, setSelectedPlace] = useState<NearbyPlace>(NEARBY_PLACES[0]);
  const hasMapsKey = Boolean(MAPS_API_KEY && MAPS_API_KEY !== 'MY_GOOGLE_MAPS_API_KEY');

  return (
    <section className={compact ? 'border-t border-[#E6E0D4] bg-[#FAF8F4] py-16 lg:py-24' : ''}>
      <div className={compact ? 'mx-auto max-w-[1360px] px-6 lg:px-10' : ''}>
        {compact && (
          <div className="flex flex-col gap-4 border-b border-[#E6E0D4] pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C6A45C]">
                Location &amp; Connectivity
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.5vw,3.15rem)] font-medium leading-[1.08] text-[#0B132B] text-balance">
                Lake Pichola Map &amp; Nearby Landmarks
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#0B132B]/70">
              No. 14 Jagdish Ghat Road, Pichola, Udaipur 313001 · 25 mins from Udaipur Airport (UDR).
            </p>
          </div>
        )}

        <div className={`${compact ? 'mt-10' : ''} grid grid-cols-1 gap-8 lg:grid-cols-12`}>
          {/* Interactive Map Canvas */}
          <div className="h-[380px] overflow-hidden border border-[#E6E0D4] bg-[#0B132B] lg:col-span-7 lg:h-[440px]">
            {hasMapsKey ? (
              <APIProvider apiKey={MAPS_API_KEY!} libraries={['marker']} language="en" region="IN">
                <MapCanvasInner
                  selectedPlace={selectedPlace}
                  onSelectPlace={setSelectedPlace}
                />
              </APIProvider>
            ) : (
              <FallbackNeighborhoodPreview selectedPlace={selectedPlace} />
            )}
          </div>

          {/* Nearby Landmarks & Instant Support */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="divide-y divide-[#E6E0D4] border border-[#E6E0D4] bg-white">
              {NEARBY_PLACES.map((place) => {
                const active = selectedPlace.id === place.id;
                return (
                  <button
                    key={place.id}
                    type="button"
                    onClick={() => setSelectedPlace(place)}
                    className={`flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors cursor-pointer ${
                      active ? 'bg-[#0B132B] text-[#FAF8F4]' : 'hover:bg-[#FAF8F4]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p
                        className={`text-[11px] font-semibold uppercase tracking-wider ${
                          active ? 'text-[#C6A45C]' : 'text-[#8C6D2E]'
                        }`}
                      >
                        {place.category}
                      </p>
                      <p className="mt-0.5 truncate text-sm font-semibold">{place.name}</p>
                    </div>
                    <div className="shrink-0 text-right tabular-nums">
                      <p className="text-xs font-semibold">{place.travelTime}</p>
                      <p
                        className={`text-[11px] ${
                          active ? 'text-[#FAF8F4]/70' : 'text-[#0B132B]/55'
                        }`}
                      >
                        {place.distance}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quick Support Contact Strip */}
            <div className="border border-[#E6E0D4] bg-[#F3EFE6]/70 p-5">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0B132B]/70">
                24-Hour Concierge &amp; Arrival Desk
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <a
                  href="tel:+912942428800"
                  className="inline-flex h-11 items-center justify-center gap-2 border border-[#E6E0D4] bg-white px-3 text-xs font-semibold text-[#0B132B] transition-colors hover:border-[#0B132B]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#C6A45C]" />
                  <span>Call Desk</span>
                </a>
                <a
                  href="https://wa.me/912942428800?text=Hello%20The%20Aurelia%20Concierge%2C%20I%20would%20like%20assistance%20with%20a%20reservation."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 bg-[#0B132B] px-3 text-xs font-semibold text-[#FAF8F4] transition-colors hover:bg-[#17244A]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#C6A45C]" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="mailto:concierge@theaureliaudaipur.com"
                  className="inline-flex h-11 items-center justify-center gap-2 border border-[#E6E0D4] bg-white px-3 text-xs font-semibold text-[#0B132B] transition-colors hover:border-[#0B132B]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#C6A45C]" />
                  <span>Email</span>
                </a>
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-[#0B132B]/65">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C6A45C]" />
                <span>Direct check-in at No. 14 Jagdish Ghat Road · Pay-at-hotel available</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
