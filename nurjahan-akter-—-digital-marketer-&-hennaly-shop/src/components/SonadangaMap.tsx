import { useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMapView,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

const SONADANGA_COORDS = SITE_INFO.coordinates;

function SonadangaMapContent() {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const status = useApiLoadingStatus();

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center"
        style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-ink)' }}
      >
        <MapPin className="h-8 w-8" style={{ color: 'var(--theme-accent)' }} />
        <p className="text-sm font-semibold">Sonadanga, Khulna — Studio Pin</p>
        <p className="max-w-sm text-xs" style={{ color: 'var(--theme-muted)' }}>
          Interactive map tiles could not load right now. You can still view exact directions in Google Maps.
        </p>
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${SONADANGA_COORDS.lat},${SONADANGA_COORDS.lng}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white"
          style={{ backgroundColor: 'var(--theme-accent)' }}
        >
          <span>Open Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    );
  }

  return (
    <GoogleMapView
      mapId="DEMO_MAP_ID"
      defaultCenter={SONADANGA_COORDS}
      defaultZoom={15}
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '100%' }}
    >
      <AdvancedMarker
        ref={markerRef}
        position={SONADANGA_COORDS}
        title="Nurjahan Akter & Hennaly Studio — Sonadanga, Khulna"
        onClick={() => setInfoOpen(true)}
      >
        <Pin
          background="#7B466A"
          borderColor="#0C0420"
          glyphColor="#F6F4F0"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={240}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#171412]">
            <p className="text-[13px] font-bold">Nurjahan Akter Studio</p>
            <p className="mt-0.5 text-[11px] text-[#5D3C64] font-medium">
              Hennaly Bridal &amp; Digital Marketing
            </p>
            <p className="mt-1 text-[11px] text-[#68605C]">
              Sonadanga, Khulna, Bangladesh
            </p>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${SONADANGA_COORDS.lat},${SONADANGA_COORDS.lng}`}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#0A5F8A] underline"
            >
              <span>Directions</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMapView>
  );
}

export function SonadangaMap({ heightClass = 'h-[360px]' }: { heightClass?: string }) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{
        borderColor: 'var(--theme-border)',
        backgroundColor: 'var(--theme-surface)',
      }}
    >
      <div className={`relative w-full ${heightClass}`}>
        {apiKey ? (
          <APIProvider apiKey={apiKey} libraries={['marker']} language="en" region="BD">
            <SonadangaMapContent />
          </APIProvider>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
            <MapPin className="h-7 w-7" style={{ color: 'var(--theme-accent)' }} />
            <p className="text-sm font-semibold">Sonadanga, Khulna, Bangladesh</p>
            <p className="text-xs" style={{ color: 'var(--theme-muted)' }}>
              22.8165° N, 89.5464° E · Maps API key loading
            </p>
          </div>
        )}
      </div>

      <div
        className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3 text-xs"
        style={{
          borderColor: 'var(--theme-border)',
          backgroundColor: 'var(--theme-card)',
        }}
      >
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4" style={{ color: 'var(--theme-accent)' }} />
          <span className="font-semibold" style={{ color: 'var(--theme-ink)' }}>
            Sonadanga, Khulna, Bangladesh
          </span>
        </div>
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${SONADANGA_COORDS.lat},${SONADANGA_COORDS.lng}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 font-semibold underline"
          style={{ color: 'var(--theme-accent)' }}
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
