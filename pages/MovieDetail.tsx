import { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Play, Plus, Share2, Star, Clock, Calendar, Film } from 'lucide-react';
import { fadeIn, scaleIn, staggerFadeIn } from '../utils/gsapAnimations';

// Extended movie database
const moviesDatabase = [
  {
    id: 1,
    title: 'The Stellar Odyssey',
    poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&h=750&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1920&h=1080&fit=crop',
    rating: 8.9,
    year: 2024,
    duration: '2h 28m',
    genre: ['Sci-Fi', 'Adventure'],
    description: 'An epic journey across the galaxy to save humanity from extinction. When Earth faces imminent destruction, a crew of brave astronauts must navigate through uncharted space to find a new home for mankind.',
    director: 'James Anderson',
    cast: ['Emma Stone', 'Tom Hardy', 'Zendaya', 'Oscar Isaac'],
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 2,
    title: 'Midnight Runner',
    poster: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=500&h=750&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=1920&h=1080&fit=crop',
    rating: 9.1,
    year: 2024,
    duration: '2h 15m',
    genre: ['Action', 'Thriller'],
    description: 'A high-stakes chase through neon-lit streets as time runs out. An elite agent has 24 hours to stop a global conspiracy that threatens millions of lives.',
    director: 'Christopher Nolan',
    cast: ['Ryan Gosling', 'Ana de Armas', 'Idris Elba', 'Charlize Theron'],
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 3,
    title: 'Echoes of Tomorrow',
    poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&h=750&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1920&h=1080&fit=crop',
    rating: 8.5,
    year: 2024,
    duration: '1h 58m',
    genre: ['Drama', 'Mystery'],
    description: 'A time-bending mystery that challenges the fabric of reality. A physicist discovers she can send messages to her past self, but each change creates devastating consequences.',
    director: 'Denis Villeneuve',
    cast: ['Florence Pugh', 'Benedict Cumberbatch', 'Tilda Swinton'],
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 4,
    title: 'Crimson Sky',
    poster: 'https://images.unsplash.com/photo-1574267432644-f65e7900bf56?w=500&h=750&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1574267432644-f65e7900bf56?w=1920&h=1080&fit=crop',
    rating: 8.7,
    year: 2023,
    duration: '2h 42m',
    genre: ['Action', 'War'],
    description: 'The untold story of heroes who fought against impossible odds. Based on true events from WWII, this epic follows a squadron of pilots on a mission that will change the course of history.',
    director: 'Steven Spielberg',
    cast: ['Tom Holland', 'Austin Butler', 'Saoirse Ronan', 'Michael B. Jordan'],
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 5,
    title: 'Laugh Out Loud',
    poster: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=500&h=750&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=1920&h=1080&fit=crop',
    rating: 7.8,
    year: 2024,
    duration: '1h 45m',
    genre: ['Comedy'],
    description: 'A hilarious journey through the absurdities of modern life. When a struggling comedian accidentally becomes a viral sensation, he must navigate newfound fame while staying true to himself.',
    director: 'Greta Gerwig',
    cast: ['Chris Pratt', 'Awkwafina', 'Will Ferrell', 'Issa Rae'],
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 6,
    title: 'The Last Horizon',
    poster: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500&h=750&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1920&h=1080&fit=crop',
    rating: 9.3,
    year: 2023,
    duration: '2h 55m',
    genre: ['Sci-Fi', 'Drama'],
    description: "Humanity's final stand on a dying Earth. As climate catastrophe reaches its peak, a group of scientists race to complete a last-ditch terraforming project.",
    director: 'Alfonso Cuarón',
    cast: ['Cate Blanchett', 'Mahershala Ali', 'Lupita Nyong\'o', 'Adam Driver'],
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
];

export function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState<typeof moviesDatabase[0] | null>(null);

  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const castRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Find movie by ID
    const foundMovie = moviesDatabase.find(m => m.id === Number(id));
    setMovie(foundMovie || null);

    // Scroll to top
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (heroRef.current) {
      fadeIn(heroRef.current, { duration: 1 });
    }
    if (contentRef.current) {
      scaleIn(contentRef.current, { delay: 0.3 });
    }
    if (castRef.current) {
      const items = castRef.current.querySelectorAll('.cast-item');
      staggerFadeIn(Array.from(items), { delay: 0.5, stagger: 0.1 });
    }
  }, [movie]);

  if (!movie) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Movie Not Found</h1>
          <Link to="/" className="text-purple-400 hover:text-purple-300">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section with Backdrop */}
      <div className="relative h-[70vh] overflow-hidden">
        {/* Backdrop Image */}
        <div className="absolute inset-0">
          <img
            src={movie.backdrop}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
        </div>

        {/* Content */}
        <div ref={heroRef} className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-end pb-16" style={{ opacity: 0 }}>
          <div className="grid lg:grid-cols-3 gap-8 w-full">
            {/* Poster */}
            <div className="hidden lg:block">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full rounded-xl shadow-2xl border border-white/20"
              />
            </div>

            {/* Movie Info */}
            <div className="lg:col-span-2 flex flex-col justify-end">
              <h1 className="text-6xl font-bold text-white mb-4">{movie.title}</h1>

              <div className="flex items-center gap-4 mb-6 text-white/80">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span className="font-semibold text-white">{movie.rating}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{movie.year}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{movie.duration}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {movie.genre.map((g) => (
                  <span
                    key={g}
                    className="px-4 py-1 bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-full"
                  >
                    {g}
                  </span>
                ))}
              </div>

              <p className="text-white/90 text-lg mb-8 max-w-3xl leading-relaxed">
                {movie.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div ref={contentRef} className="grid lg:grid-cols-3 gap-12" style={{ opacity: 0 }}>
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Trailer */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">Trailer</h2>
              <div className="aspect-video bg-white/10 backdrop-blur-md border border-white/20 rounded-xl overflow-hidden">
                <iframe
                  className="w-full h-full"
                  src={movie.trailer}
                  title={`${movie.title} Trailer`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>

            {/* Cast */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Cast</h2>
              <div ref={castRef} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {movie.cast.map((actor, index) => (
                  <div key={index} className="cast-item text-center" style={{ opacity: 0 }}>
                    <div className="w-full aspect-square bg-white/10 backdrop-blur-md border border-white/20 rounded-xl mb-2 flex items-center justify-center">
                      <Film className="w-12 h-12 text-white/40" />
                    </div>
                    <p className="text-white font-medium">{actor}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">Details</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-white/60 text-sm">Director</p>
                  <p className="text-white font-medium">{movie.director}</p>
                </div>
                <div>
                  <p className="text-white/60 text-sm">Release Year</p>
                  <p className="text-white font-medium">{movie.year}</p>
                </div>
                <div>
                  <p className="text-white/60 text-sm">Duration</p>
                  <p className="text-white font-medium">{movie.duration}</p>
                </div>
                <div>
                  <p className="text-white/60 text-sm">Rating</p>
                  <p className="text-white font-medium">{movie.rating}/10</p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">More Like This</h3>
              <div className="space-y-3">
                {moviesDatabase
                  .filter((m) => m.id !== movie.id && m.genre.some((g) => movie.genre.includes(g)))
                  .slice(0, 3)
                  .map((relatedMovie) => (
                    <Link
                      key={relatedMovie.id}
                      to={`/movie/${relatedMovie.id}`}
                      className="flex gap-3 hover:bg-white/5 p-2 rounded-lg transition-colors"
                    >
                      <img
                        src={relatedMovie.poster}
                        alt={relatedMovie.title}
                        className="w-16 h-24 object-cover rounded"
                      />
                      <div>
                        <h4 className="text-white font-medium line-clamp-1">{relatedMovie.title}</h4>
                        <p className="text-white/60 text-sm">{relatedMovie.year}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                          <span className="text-white/80 text-sm">{relatedMovie.rating}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>

        {/* Watch Now Button - Fixed at Bottom */}
        <div className="mt-12 flex justify-center pb-8">
          <button className="flex items-center gap-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-12 py-5 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 hover:scale-105 shadow-2xl font-bold text-xl">
            <Play className="w-8 h-8" fill="white" />
            Watch Now
          </button>
        </div>
      </div>
    </div>
  );
}
