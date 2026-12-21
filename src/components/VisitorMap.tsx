import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  fetchAggregatedVisitors,
  recordVisitorOnce,
  type VisitorStats,
} from '../services/visitors';

interface VisitorMapProps {
  compact?: boolean;
}

export const VisitorMap: React.FC<VisitorMapProps> = ({ compact = false }) => {
  const mapElRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [stats, setStats] = useState<VisitorStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function initVisitors() {
      try {
        await recordVisitorOnce();
        const aggregated = await fetchAggregatedVisitors();
        if (active) {
          setStats(aggregated);
          setLoading(false);
        }
      } catch {
        if (active) {
          setErrorMessage('Visitor statistics are temporarily unavailable.');
          setLoading(false);
        }
      }
    }

    void initVisitors();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (compact || !mapElRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapElRef.current, {
        scrollWheelZoom: false,
      }).setView([18, 12], 2);

      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 12,
      }).addTo(map);

      mapInstanceRef.current = map;
    }

    const map = mapInstanceRef.current;
    const markers: L.Marker[] = [];

    if (stats?.locations) {
      stats.locations.forEach((loc) => {
        const size = Math.min(22, Math.max(10, 9 + Math.round(Math.log2(loc.count + 1) * 3)));
        const icon = L.divIcon({
          className: 'visitor-marker-dot',
          iconSize: [size, size],
          iconAnchor: [size / 2, size / 2],
        });

        const popupEl = document.createElement('div');
        popupEl.style.fontFamily = 'Inter, system-ui, sans-serif';
        popupEl.style.fontSize = '13px';
        popupEl.style.lineHeight = '1.45';

        const title = document.createElement('strong');
        title.textContent = loc.country;
        popupEl.appendChild(title);

        const countLine = document.createElement('div');
        countLine.textContent = `${loc.count} ${loc.count === 1 ? 'visit' : 'visits'} (approximate region)`;
        popupEl.appendChild(countLine);

        if (loc.lastVisit.getTime() > 0) {
          const dateLine = document.createElement('div');
          dateLine.style.color = '#64748b';
          dateLine.style.fontSize = '11.5px';
          dateLine.textContent = `Latest: ${loc.lastVisit.toLocaleDateString('en-AU')}`;
          popupEl.appendChild(dateLine);
        }

        const marker = L.marker([loc.lat, loc.lng], { icon }).addTo(map).bindPopup(popupEl);
        markers.push(marker);
      });
    }

    return () => {
      markers.forEach((m) => m.remove());
    };
  }, [compact, stats]);

  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div className="visitor-widget">
      <div className="visitor-stats-row" aria-live="polite">
        <div className="stat-card">
          <div className="stat-label">Total Visits</div>
          <div className="stat-value" id="total-visitors">
            {loading ? '—' : stats ? stats.totalVisitors.toLocaleString('en-AU') : '—'}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Visits Today</div>
          <div className="stat-value" id="today-visitors">
            {loading ? '—' : stats ? stats.todayVisitors.toLocaleString('en-AU') : '—'}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Countries Reached</div>
          <div className="stat-value">
            {loading ? '—' : stats ? stats.uniqueCountries.toLocaleString('en-AU') : '—'}
          </div>
        </div>
      </div>

      {!compact && (
        <>
          <div
            ref={mapElRef}
            id="map"
            className="visitor-map-container"
            role="region"
            aria-label="Aggregated approximate portfolio visitor locations map"
          />
          <p className="visitor-privacy-note">
            {errorMessage
              ? errorMessage
              : 'Displays aggregated visit counts and approximate country/region markers from Firebase Firestore. Individual IP addresses are never stored or displayed.'}
          </p>
        </>
      )}
    </div>
  );
};
