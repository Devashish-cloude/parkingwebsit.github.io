import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';
import { motion } from 'framer-motion';

const containerStyle = {
  width: '100%',
  height: '100%'
};

function MapView({ center, markers = [], onMarkerClick }) {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''
  });

  if (!isLoaded) {
    return (
      <div className="flex h-full items-center justify-center rounded-3xl border border-white/5 bg-slate-900/80">
        <motion.div
          className="h-8 w-8 rounded-full border-2 border-accent-500 border-t-transparent"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
        />
      </div>
    );
  }

  return (
    <div className="h-full overflow-hidden rounded-3xl border border-white/5 bg-slate-900/80">
      <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={14} options={{ styles: [] }}>
        {markers.map((m) => (
          <Marker
            key={m.id}
            position={{ lat: m.lat, lng: m.lng }}
            onClick={() => onMarkerClick?.(m)}
          />
        ))}
      </GoogleMap>
    </div>
  );
}

export default MapView;


