import { Menu, X } from 'lucide-react';
import { useState, useMemo, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import GooeyNav from './GooeyNav';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;

  const navItems = useMemo(() => [
    { label: 'Home', href: '/' },
    { label: 'Movies', href: '/browse-movies' },
    { label: 'TV Shows', href: '/browse-shows' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ], []);

  // Update active index when location changes
  useEffect(() => {
    const index = navItems.findIndex(item => item.href === location.pathname);
    if (index >= 0) {
      setActiveIndex(index);
    }
  }, [location.pathname, navItems]);

  return (
    <header className="sticky top-0 z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-white hover:scale-105 transition-transform duration-300">
              Move
            </Link>
          </div>

          {/* Desktop Navigation - GooeyNav */}
          <div className="hidden md:flex items-center">
            <GooeyNav
              items={navItems}
              particleCount={12}
              particleDistances={[70, 8]}
              particleR={90}
              initialActiveIndex={activeIndex}
              animationTime={500}
              timeVariance={250}
              colors={[1, 2, 3, 1, 2, 3, 1, 4]}
            />
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/login"
              className={
                isActive('/login')
                  ? 'text-white pointer-events-none cursor-default'
                  : 'text-white/80 hover:text-white transition-colors'
              }
            >
              Log In
            </Link>
            <Link
              to="/register"
              className={
                isActive('/register')
                  ? 'bg-white/20 text-white border-white/30 px-6 py-2 rounded-lg border pointer-events-none cursor-default'
                  : 'bg-white/10 backdrop-blur-sm text-white px-6 py-2 rounded-lg border border-white/20 hover:bg-white/20 hover:scale-105 transition-all duration-300'
              }
            >
              Start Watching
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10 bg-black/40 backdrop-blur-md">
            <nav className="flex flex-col space-y-4">
              <Link
                to="/"
                className={`transition-colors ${isActive('/') ? 'text-purple-400' : 'text-white/80 hover:text-white'}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/browse-movies"
                className={`transition-colors ${isActive('/browse-movies') ? 'text-purple-400' : 'text-white/80 hover:text-white'}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Movies
              </Link>
              <Link
                to="/browse-shows"
                className={`transition-colors ${isActive('/browse-shows') ? 'text-purple-400' : 'text-white/80 hover:text-white'}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                TV Shows
              </Link>
              <Link
                to="/about"
                className={`transition-colors ${isActive('/about') ? 'text-purple-400' : 'text-white/80 hover:text-white'}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                About Us
              </Link>
              <Link
                to="/contact"
                className={`transition-colors ${isActive('/contact') ? 'text-purple-400' : 'text-white/80 hover:text-white'}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>
              <div className="flex flex-col space-y-2 pt-4 border-t border-white/10">
                <Link
                  to="/login"
                  className="text-white/80 hover:text-white transition-colors text-left"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="bg-white/10 backdrop-blur-sm text-white px-6 py-2 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300 text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Start Watching
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
