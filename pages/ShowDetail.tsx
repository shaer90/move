import { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Play, Plus, Share2, Star, Calendar, Tv } from 'lucide-react';
import { fadeIn, scaleIn, staggerFadeIn } from '../utils/gsapAnimations';
import { tvShowsDatabase } from '../data/moviesData';

export function ShowDetail() {
  const { id } = useParams();
  const [show, setShow] = useState<typeof tvShowsDatabase[0] | null>(null);

  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const castRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Find show by ID
    const foundShow = tvShowsDatabase.find(s => s.id === Number(id));
    setShow(foundShow || null);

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
  }, [show]);

  if (!show) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">TV Show Not Found</h1>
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
            src={show.backdrop}
            alt={show.title}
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
                src={show.poster}
                alt={show.title}
                className="w-full rounded-xl shadow-2xl border border-white/20"
              />
            </div>

            {/* Show Info */}
            <div className="lg:col-span-2 flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-purple-600/90 backdrop-blur-sm px-3 py-1 rounded-lg flex items-center gap-1">
                  <Tv className="w-4 h-4 text-white" />
                  <span className="text-white font-semibold text-sm">TV SERIES</span>
                </div>
              </div>

              <h1 className="text-6xl font-bold text-white mb-4">{show.title}</h1>

              <div className="flex items-center gap-4 mb-6 text-white/80">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span className="font-semibold text-white">{show.rating}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{show.year}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <span>{show.seasons} Season{show.seasons > 1 ? 's' : ''}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <span>{show.episodes} Episodes</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {show.genre.map((g) => (
                  <span
                    key={g}
                    className="px-4 py-1 bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-full"
                  >
                    {g}
                  </span>
                ))}
              </div>

              <p className="text-white/90 text-lg mb-8 max-w-3xl leading-relaxed">
                {show.description}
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
                  src={show.trailer}
                  title={`${show.title} Trailer`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>

            {/* Cast */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Cast</h2>
              <div ref={castRef} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {show.cast.map((actor, index) => (
                  <div key={index} className="cast-item text-center" style={{ opacity: 0 }}>
                    <div className="w-full aspect-square bg-white/10 backdrop-blur-md border border-white/20 rounded-xl mb-2 flex items-center justify-center">
                      <Tv className="w-12 h-12 text-white/40" />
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
                  <p className="text-white/60 text-sm">Creator</p>
                  <p className="text-white font-medium">{show.creator}</p>
                </div>
                <div>
                  <p className="text-white/60 text-sm">First Aired</p>
                  <p className="text-white font-medium">{show.year}</p>
                </div>
                <div>
                  <p className="text-white/60 text-sm">Seasons</p>
                  <p className="text-white font-medium">{show.seasons}</p>
                </div>
                <div>
                  <p className="text-white/60 text-sm">Episodes</p>
                  <p className="text-white font-medium">{show.episodes}</p>
                </div>
                <div>
                  <p className="text-white/60 text-sm">Rating</p>
                  <p className="text-white font-medium">{show.rating}/10</p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">More Like This</h3>
              <div className="space-y-3">
                {tvShowsDatabase
                  .filter((s) => s.id !== show.id && s.genre.some((g) => show.genre.includes(g)))
                  .slice(0, 3)
                  .map((relatedShow) => (
                    <Link
                      key={relatedShow.id}
                      to={`/show/${relatedShow.id}`}
                      className="flex gap-3 hover:bg-white/5 p-2 rounded-lg transition-colors"
                    >
                      <img
                        src={relatedShow.poster}
                        alt={relatedShow.title}
                        className="w-16 h-24 object-cover rounded"
                      />
                      <div>
                        <h4 className="text-white font-medium line-clamp-1">{relatedShow.title}</h4>
                        <p className="text-white/60 text-sm">{relatedShow.year}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                          <span className="text-white/80 text-sm">{relatedShow.rating}</span>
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
