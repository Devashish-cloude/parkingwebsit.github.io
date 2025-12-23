import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import ParkingCard from '../components/ParkingCard';
import SkeletonCard from '../components/SkeletonCard';
import MapView from '../components/MapView';

const DUMMY_PARKING = [
  {
    id: '1',
    name: 'Sitabuldi Metro Parking',
    address: 'Zero Mile – Sitabuldi Metro Station, Nagpur',
    distance: 0.8,
    availableSlots: 24,
    pricePerHour: 30,
    rating: 4.6,
    isOpen: true,
    isCheapest: false,
    isEasiest: true,
    lat: 21.1458,
    lng: 79.0882
  },
  {
    id: '2',
    name: 'MIHAN Business Park Parking',
    address: 'MIHAN IT Park, Wardha Road, Nagpur',
    distance: 3.4,
    availableSlots: 38,
    pricePerHour: 25,
    rating: 4.4,
    isOpen: true,
    isCheapest: true,
    isEasiest: false,
    lat: 21.0624,
    lng: 79.0606
  },
  {
    id: '3',
    name: 'Airport Multi-level Parking',
    address: 'Dr. Babasaheb Ambedkar International Airport, Nagpur',
    distance: 7.1,
    availableSlots: 52,
    pricePerHour: 40,
    rating: 4.7,
    isOpen: true,
    isCheapest: false,
    isEasiest: true,
    lat: 21.092,
    lng: 79.0556
  }
];

const SORT_OPTIONS = [
  { id: 'nearest', label: 'Nearest first' },
  { id: 'cheapest', label: 'Cheapest first' },
  { id: 'slots', label: 'Most available slots' }
];

function Discover() {
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const [sort, setSort] = useState('nearest');

  const [center] = useState(() => {
    if (location.state?.coords) {
      return { lat: location.state.coords.lat, lng: location.state.coords.lng };
    }
    // fallback: Nagpur city center
    return { lat: 21.1458, lng: 79.0882 };
  });

  useEffect(() => {
    const timeout = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timeout);
  }, []);

  const sortedParking = useMemo(() => {
    const items = [...DUMMY_PARKING];
    if (sort === 'cheapest') {
      items.sort((a, b) => a.pricePerHour - b.pricePerHour);
    } else if (sort === 'slots') {
      items.sort((a, b) => b.availableSlots - a.availableSlots);
    } else {
      items.sort((a, b) => a.distance - b.distance);
    }
    return items;
  }, [sort]);

  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-bold text-slate-50 sm:text-3xl"
          >
            Nearby parking spaces
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-sm text-slate-400 sm:text-base"
          >
            Showing smart recommendations using live distance, pricing, and availability in Nagpur.
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
          className="flex items-center gap-3"
        >
          <span className="text-xs font-medium text-slate-400">Sort by</span>
          <div className="flex gap-1 rounded-full glass-card p-1 text-xs">
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSort(opt.id)}
                className={`rounded-full px-4 py-1.5 font-medium transition-all ${
                  sort === opt.id
                    ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/40'
                    : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </motion.div>
      </header>

      <div className="grid gap-4 md:grid-cols-[1.2fr,1fr] lg:gap-6">
        <div className="space-y-3">
          {isLoading
            ? Array.from({ length: 3 }).map((_, idx) => <SkeletonCard key={idx} />)
            : sortedParking.map((p, index) => (
                <ParkingCard
                  key={p.id}
                  parking={p}
                  highlighted={index === 0}
                />
              ))}
        </div>

        <div className="h-72 md:h-full">
          <MapView
            center={center}
            markers={DUMMY_PARKING}
            onMarkerClick={(marker) => {
              const el = document.getElementById(`parking-${marker.id}`);
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }}
          />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: 0.2 }}
        className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl glass-badge bg-gradient-to-r from-emerald-100/50 to-primary-100/50 dark:from-emerald-500/10 dark:to-accent-500/10 px-4 py-3 text-xs text-emerald-700 dark:text-emerald-200 border-emerald-200/50 dark:border-emerald-500/20"
      >
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
          </span>
          <span>Real-time slot updates and traffic-aware ETAs</span>
        </div>
        <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-[10px] font-medium ring-1 ring-emerald-500/30">
          Demo mode – using sample data
        </span>
      </motion.div>
    </section>
  );
}

export default Discover;


