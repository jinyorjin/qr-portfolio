import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  addDoc,
  collection,
  getDocs,
  getFirestore,
  Timestamp,
  type Firestore,
} from 'firebase/firestore';

export interface AggregatedLocation {
  key: string;
  country: string;
  countryCode: string;
  lat: number;
  lng: number;
  count: number;
  lastVisit: Date;
}

export interface VisitorStats {
  totalVisitors: number;
  todayVisitors: number;
  uniqueCountries: number;
  locations: AggregatedLocation[];
}

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDV_T31W-_FV95paA6v9tICDLjtU4qO2zY',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'qrportfolio-dca92.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'qrportfolio-dca92',
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'qrportfolio-dca92.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '1038363567989',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:1038363567989:web:c6920f62ca9cdb8ccc553c',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-D63KS5JNJ7',
};

function getDb(): Firestore {
  const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  return getFirestore(app);
}

const SESSION_LOG_KEY = 'qr_portfolio_visit_logged_v2';

export function shouldRecordVisitor(hostname: string): boolean {
  const h = hostname.trim().toLowerCase();
  if (!h) return false;
  if (
    h === 'localhost' ||
    h === '127.0.0.1' ||
    h === '0.0.0.0' ||
    h === '[::1]' ||
    h.endsWith('.local')
  ) {
    return false;
  }
  if (h.endsWith('.vercel.app') && h !== 'qr-portfolio.vercel.app') {
    return false;
  }
  return true;
}

function parseTimestamp(raw: unknown): Date {
  if (raw instanceof Timestamp) {
    return raw.toDate();
  }
  if (raw && typeof raw === 'object' && 'toDate' in raw && typeof (raw as { toDate: () => Date }).toDate === 'function') {
    return (raw as { toDate: () => Date }).toDate();
  }
  if (typeof raw === 'string' || typeof raw === 'number') {
    const d = new Date(raw);
    if (!Number.isNaN(d.getTime())) return d;
  }
  return new Date(0);
}

/**
 * Records an approximate visitor geolocation entry in the existing `visitors`
 * Firestore collection without storing or exposing individual IP addresses.
 */
export async function recordVisitorOnce(): Promise<void> {
  try {
    if (
      typeof window === 'undefined' ||
      !shouldRecordVisitor(window.location.hostname) ||
      window.sessionStorage.getItem(SESSION_LOG_KEY)
    ) {
      return;
    }

    const res = await fetch('https://ipwho.is/');
    if (!res.ok) return;
    const data = (await res.json()) as {
      success?: boolean;
      country?: string;
      country_code?: string;
      latitude?: number;
      longitude?: number;
    };

    if (!data || data.success === false) return;
    if (typeof data.latitude !== 'number' || typeof data.longitude !== 'number') return;

    // Round coordinates to 1 decimal place (~11 km) so only approximate location is saved.
    const approxLat = Math.round(data.latitude * 10) / 10;
    const approxLng = Math.round(data.longitude * 10) / 10;

    const db = getDb();
    await addDoc(collection(db, 'visitors'), {
      country: typeof data.country === 'string' ? data.country.slice(0, 80) : 'Unknown',
      country_code:
        typeof data.country_code === 'string' ? data.country_code.trim().toUpperCase().slice(0, 2) : '',
      lat: approxLat,
      lng: approxLng,
      timestamp: new Date(),
    });

    window.sessionStorage.setItem(SESSION_LOG_KEY, '1');
  } catch {
    // Non-blocking: visitor stats remain readable even if geolocation is blocked by client privacy tools.
  }
}

/**
 * Loads historical and current records from the existing `visitors` collection
 * and aggregates them by country/approximate region for privacy-safe display.
 */
export async function fetchAggregatedVisitors(): Promise<VisitorStats> {
  const db = getDb();
  const snapshot = await getDocs(collection(db, 'visitors'));

  let totalVisitors = 0;
  let todayVisitors = 0;
  const todayStr = new Date().toDateString();
  const countrySet = new Set<string>();
  const locationMap = new Map<string, AggregatedLocation>();

  snapshot.forEach((doc) => {
    const v = doc.data() as {
      country?: unknown;
      country_code?: unknown;
      lat?: unknown;
      lng?: unknown;
      timestamp?: unknown;
    };

    totalVisitors += 1;
    const ts = parseTimestamp(v.timestamp);
    if (ts.toDateString() === todayStr) {
      todayVisitors += 1;
    }

    const country = typeof v.country === 'string' && v.country.trim() ? v.country.trim() : 'Unknown';
    const countryCode =
      typeof v.country_code === 'string' ? v.country_code.trim().toUpperCase().slice(0, 2) : '';

    if (country !== 'Unknown') {
      countrySet.add(countryCode || country);
    }

    if (typeof v.lat === 'number' && typeof v.lng === 'number' && Number.isFinite(v.lat) && Number.isFinite(v.lng)) {
      // Group into approximate regional buckets (~110 km / 1 degree) for clean, privacy-safe aggregation
      const bucketLat = Math.round(v.lat);
      const bucketLng = Math.round(v.lng);
      const key = `${countryCode || country}:${bucketLat}:${bucketLng}`;

      const existing = locationMap.get(key);
      if (existing) {
        existing.count += 1;
        if (ts.getTime() > existing.lastVisit.getTime()) {
          existing.lastVisit = ts;
        }
      } else {
        locationMap.set(key, {
          key,
          country,
          countryCode,
          lat: bucketLat,
          lng: bucketLng,
          count: 1,
          lastVisit: ts,
        });
      }
    }
  });

  const locations = Array.from(locationMap.values()).sort((a, b) => b.count - a.count);

  return {
    totalVisitors,
    todayVisitors,
    uniqueCountries: countrySet.size,
    locations,
  };
}
