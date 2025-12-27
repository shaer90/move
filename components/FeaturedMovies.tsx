import { Star } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { scrollReveal, staggerFadeIn } from '../utils/gsapAnimations';
import { Link } from 'react-router-dom';
import { LogoLoop } from './LogoLoop';

const movies = [
  {
    id: 1,
    title: 'The Stellar Odyssey',
    poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&h=750&fit=crop',
    rating: 8.9,
    year: 2024,
    duration: '2h 28m',
    genre: ['Sci-Fi', 'Adventure'],
    description: 'An epic journey across the galaxy to save humanity from extinction.',
  },
  {
    id: 2,
    title: 'Midnight Runner',
    poster: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=500&h=750&fit=crop',
    rating: 9.1,
    year: 2024,
    duration: '2h 15m',
    genre: ['Action', 'Thriller'],
    description: 'A high-stakes chase through neon-lit streets as time runs out.',
  },
  {
    id: 3,
    title: 'Echoes of Tomorrow',
    poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&h=750&fit=crop',
    rating: 8.5,
    year: 2024,
    duration: '1h 58m',
    genre: ['Drama', 'Mystery'],
    description: 'A time-bending mystery that challenges the fabric of reality.',
  },
  {
    id: 4,
    title: 'Crimson Sky',
    poster: 'https://images.unsplash.com/photo-1574267432644-f65e7900bf56?w=500&h=750&fit=crop',
    rating: 8.7,
    year: 2023,
    duration: '2h 42m',
    genre: ['Action', 'War'],
    description: 'The untold story of heroes who fought against impossible odds.',
  },
  {
    id: 5,
    title: 'Laugh Out Loud',
    poster: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=500&h=750&fit=crop',
    rating: 7.8,
    year: 2024,
    duration: '1h 45m',
    genre: ['Comedy'],
    description: 'A hilarious journey through the absurdities of modern life.',
  },
  {
    id: 6,
    title: 'The Last Horizon',
    poster: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500&h=750&fit=crop',
    rating: 9.3,
    year: 2023,
    duration: '2h 55m',
    genre: ['Sci-Fi', 'Drama'],
    description: 'Humanity\'s final stand on a dying Earth.',
  },
  {
    id: 7,
    title: 'Shadow Protocol',
    poster: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500&h=750&fit=crop',
    rating: 8.3,
    year: 2024,
    duration: '2h 05m',
    genre: ['Thriller', 'Mystery'],
    description: 'A cybersecurity expert uncovers a conspiracy that goes deeper than anyone imagined.',
  },
  {
    id: 8,
    title: 'Love in Paris',
    poster: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=500&h=750&fit=crop',
    rating: 7.6,
    year: 2024,
    duration: '1h 52m',
    genre: ['Romance', 'Drama'],
    description: 'Two strangers meet in the city of love and discover that fate has bigger plans.',
  },
  {
    id: 9,
    title: 'Quantum Shift',
    poster: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500&h=750&fit=crop',
    rating: 8.8,
    year: 2023,
    duration: '2h 30m',
    genre: ['Sci-Fi', 'Action'],
    description: 'When quantum computing breaks reality, one scientist must fix the fabric of spacetime.',
  },
  {
    id: 10,
    title: 'The Heist',
    poster: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?w=500&h=750&fit=crop',
    rating: 8.4,
    year: 2024,
    duration: '2h 10m',
    genre: ['Action', 'Thriller'],
    description: 'A master thief assembles a team for the ultimate score: stealing from the unstealable vault.',
  },
  {
    id: 11,
    title: 'Wildfire',
    poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500&h=750&fit=crop',
    rating: 7.9,
    year: 2023,
    duration: '1h 48m',
    genre: ['Drama', 'Adventure'],
    description: 'A firefighter battles personal demons while fighting the largest wildfire in history.',
  },
  {
    id: 12,
    title: 'Code Red',
    poster: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&h=750&fit=crop',
    rating: 8.6,
    year: 2024,
    duration: '2h 20m',
    genre: ['Action', 'Thriller'],
    description: 'An elite military unit has 48 hours to prevent a global catastrophe.',
  },
];

export function FeaturedMovies() {
  const headerRef = useRef<HTMLDivElement>(null);

  // Convert movie cards to LogoLoop items
  const movieItems = movies.map((movie) => ({
    node: (
      <div
        className="movie-card bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden group flex flex-col"
        style={{ width: '280px' }}
      >
        <div className="relative h-80 overflow-hidden flex-shrink-0">
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

          <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full flex items-center">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 mr-1" />
            <span className="text-white font-semibold">{movie.rating}</span>
          </div>
        </div>

        <div className="p-5 flex flex-col flex-1">
          <div className="mb-2">
            <h3 className="text-lg font-bold text-white mb-1 group-hover:text-purple-400 transition-colors line-clamp-1">{movie.title}</h3>
            <div className="flex items-center text-white/60 text-xs space-x-2">
              <span>{movie.year}</span>
              <span>•</span>
              <span>{movie.duration}</span>
            </div>
          </div>

          <p className="text-white/70 text-xs mb-2 line-clamp-2">
            {movie.description}
          </p>

          <div className="flex flex-wrap gap-1 mb-auto">
            {movie.genre.slice(0, 2).map((genre) => (
              <span
                key={genre}
                className="px-2 py-1 bg-white/10 backdrop-blur-sm text-white/90 border border-white/20 rounded-full text-xs"
              >
                {genre}
              </span>
            ))}
          </div>

          <Link
            to={`/movie/${movie.id}`}
            className="mt-3 px-4 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all text-sm font-semibold text-center block"
          >
            Watch Now
          </Link>
        </div>
      </div>
    ),
    title: movie.title,
  }));

  useEffect(() => {
    if (headerRef.current) {
      scrollReveal(headerRef.current);
    }
  }, []);

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-2">Trending Movies</h2>
            <p className="text-white/80 text-lg">
              Discover the most popular movies streaming right now
            </p>
          </div>
          <Link to="/browse-movies" className="hidden sm:block text-purple-400 hover:text-purple-300 transition-colors font-semibold">
            View All →
          </Link>
        </div>
      </div>

      {/* LogoLoop with Movie Cards - Full Width */}
      <div className="py-8 w-full">
        <LogoLoop
          logos={movieItems}
          speed={40}
          direction="right"
          logoHeight={550}
          gap={24}
          pauseOnHover={true}
          fadeOut={true}
          fadeOutColor="rgba(0, 0, 0, 0)"
          scaleOnHover={false}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mt-8">
          <Link to="/browse-movies" className="text-purple-400 hover:text-purple-300 font-semibold">
            View All Movies →
          </Link>
        </div>
      </div>
    </section>
  );
}
