import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { Home } from './pages/Home';
import { BrowseMovies } from './pages/BrowseMovies';
import { BrowseShows } from './pages/BrowseShows';
import { MovieDetail } from './pages/MovieDetail';
import { ShowDetail } from './pages/ShowDetail';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { AboutUs } from './pages/AboutUs';
import { ContactUs } from './pages/ContactUs';
import LiquidEther from './components/LiquidEther';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-gray-900 flex flex-col relative">
        {/* Global LiquidEther Background */}
        <div className="fixed inset-0 z-0">
          <LiquidEther
            colors={['#5227FF', '#FF9FFC', '#B19EEF']}
            mouseForce={20}
            cursorSize={100}
            isViscous={false}
            viscous={30}
            iterationsViscous={32}
            iterationsPoisson={32}
            resolution={0.5}
            isBounce={false}
            autoDemo={true}
            autoSpeed={0.5}
            autoIntensity={2.2}
            takeoverDuration={0.25}
            autoResumeDelay={3000}
            autoRampDuration={0.6}
          />
        </div>

        {/* Dark overlay for better contrast */}
        <div className="fixed inset-0 bg-black/40 z-[1]"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col min-h-screen">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/browse-movies" element={<BrowseMovies />} />
              <Route path="/browse-shows" element={<BrowseShows />} />
              <Route path="/movie/:id" element={<MovieDetail />} />
              <Route path="/show/:id" element={<ShowDetail />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/contact" element={<ContactUs />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
    </Router>
  );
}
