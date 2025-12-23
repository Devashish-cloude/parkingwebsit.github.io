import { Route, Routes } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './contexts/ThemeContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Discover from './pages/Discover';
import ParkingDetails from './pages/ParkingDetails';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import BookSlot from './pages/BookSlot';
import SelectSlot from './pages/SelectSlot';
import Payment from './pages/Payment';
import BookingHistory from './pages/BookingHistory';
import Management from './pages/Management';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-800 dark:text-slate-50 transition-colors duration-300">
        <Navbar />
        <main className="pt-20 pb-10">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/discover" element={<Discover />} />
              <Route path="/parking/:id" element={<ParkingDetails />} />
              <Route path="/parking/:id/book" element={<BookSlot />} />
              <Route path="/parking/:id/select-slot" element={<SelectSlot />} />
              <Route path="/parking/:id/payment" element={<Payment />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/booking-history" element={<BookingHistory />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/management" element={<Management />} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;


