import { useState, useEffect, useRef } from 'react';
import { Search, Star, Calendar, Tv } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fadeIn, fadeInLeft, staggerFadeIn } from '../utils/gsapAnimations';
import { tvShowsDatabase } from '../data/moviesData';

export function BrowseShows() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All Genres');

  const headerRef = useRef<HTMLDivElement>(null);
  const filtersRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (headerRef.current) {
      fadeInLeft(headerRef.current, { duration: 0.8 });
    }

    if (filtersRef.current) {
      fadeIn(filtersRef.current, { delay: 0.2 });
    }

    if (searchRef.current) {
      fadeIn(searchRef.current, { delay: 0.3 });
    }

    if (cardsRef.current) {
      const cards = cardsRef.current.querySelectorAll('.show-card');
      staggerFadeIn(Array.from(cards), { delay: 0.4, stagger: 0.1 });
    }
  }, []);

  // Get all unique genres
  const allGenres = Array.from(
    new Set(tvShowsDatabase.flatMap((show) => show.genre))
  );

  // Filter shows
  const filteredShows = tvShowsDatabase.filter((show) => {
    const matchesSearch = show.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = selectedGenre === 'All Genres' || show.genre.includes(selectedGenre);
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <div className="bg-black/20 backdrop-blur-md border-b border-white/10">
        <div ref={headerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" style={{ opacity: 0 }}>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-4">Browse TV Shows</h1>
          <p className="text-white/80 text-lg">
            Explore our collection of binge-worthy TV shows and series
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div ref={filtersRef} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg shadow-xl p-6 sticky top-24" style={{ opacity: 0 }}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white font-semibold text-lg">Filters</h3>
                <button
                  onClick={() => {
                    setSelectedGenre('All Genres');
                    setSearchQuery('');
                  }}
                  className="text-purple-400 hover:text-purple-300 transition-colors"
                >
                  Clear All
                </button>
              </div>

              {/* Genre Filter */}
              <div className="mb-6">
                <label className="block text-white font-medium mb-3">Genre</label>
                <select
                  value={selectedGenre}
                  onChange={(e) => setSelectedGenre(e.target.value)}
                  className="w-full px-4 py-2 bg-black/20 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option>All Genres</option>
                  {allGenres.map((genre) => (
                    <option key={genre}>{genre}</option>
                  ))}
                </select>
              </div>

              {/* Rating Filter */}
              <div className="mb-6">
                <label className="block text-white font-medium mb-3">Rating</label>
                <div className="space-y-2">
                  {[9, 8, 7].map((rating) => (
                    <label key={rating} className="flex items-center">
                      <input type="checkbox" className="rounded text-purple-600 mr-2" />
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 mr-1" />
                        <span className="text-white/80">{rating}+ & up</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Seasons Filter */}
              <div>
                <label className="block text-white font-medium mb-3">Seasons</label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded text-purple-600 mr-2" />
                    <span className="text-white/80">1-3 Seasons</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded text-purple-600 mr-2" />
                    <span className="text-white/80">4-6 Seasons</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded text-purple-600 mr-2" />
                    <span className="text-white/80">7+ Seasons</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* TV Shows Grid */}
          <div className="lg:col-span-3">
            {/* Search Bar */}
            <div ref={searchRef} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg shadow-xl p-4 mb-6 flex flex-col sm:flex-row gap-4" style={{ opacity: 0 }}>
              <div className="flex-1 flex items-center px-4 py-2 bg-black/20 rounded-lg">
                <Search className="w-5 h-5 text-white/60 mr-3" />
                <input
                  type="text"
                  placeholder="Search TV shows by title..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-white/40"
                />
              </div>
            </div>

            {/* Results Count */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-white/80">{filteredShows.length} TV shows found</p>
              <select className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-white">
                <option>Most Popular</option>
                <option>Highest Rated</option>
                <option>Most Seasons</option>
                <option>Newest First</option>
              </select>
            </div>

            {/* TV Shows Grid */}
            <div ref={cardsRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredShows.map((show) => (
                <Link
                  key={show.id}
                  to={`/show/${show.id}`}
                  className="show-card group"
                  style={{ opacity: 0 }}
                >
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden">
                    {/* Show Poster */}
                    <div className="relative aspect-[2/3] overflow-hidden">
                      <img
                        src={show.poster}
                        alt={show.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                      {/* Rating Badge */}
                      <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="text-white font-semibold text-sm">{show.rating}</span>
                      </div>

                      {/* TV Badge */}
                      <div className="absolute top-3 left-3 bg-purple-600/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
                        <Tv className="w-3 h-3 text-white" />
                        <span className="text-white font-semibold text-xs">TV</span>
                      </div>
                    </div>

                    {/* Show Info */}
                    <div className="p-4">
                      <h3 className="text-white font-bold text-lg mb-2 line-clamp-1 group-hover:text-purple-400 transition-colors">
                        {show.title}
                      </h3>

                      <div className="flex items-center gap-3 text-white/70 text-sm mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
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

                      <div className="flex flex-wrap gap-1 mb-3">
                        {show.genre.slice(0, 2).map((g) => (
                          <span
                            key={g}
                            className="px-2 py-1 bg-white/10 text-white/80 text-xs rounded-full"
                          >
                            {g}
                          </span>
                        ))}
                      </div>

                      <p className="text-white/70 text-sm line-clamp-2">
                        {show.description}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* No Results */}
            {filteredShows.length === 0 && (
              <div className="text-center py-12">
                <p className="text-white/60 text-lg">No TV shows found matching your criteria</p>
              </div>
            )}

            {/* Pagination */}
            {filteredShows.length > 0 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <button className="px-4 py-2 border border-white/20 rounded-lg text-white/50 hover:bg-white/10 disabled:opacity-50" disabled>
                  Previous
                </button>
                <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg">1</button>
                <button className="px-4 py-2 border border-white/20 rounded-lg text-white hover:bg-white/10">
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
