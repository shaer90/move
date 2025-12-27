import { Film, Zap, Sparkles, Play, Drama, Smile } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { scrollReveal, staggerFadeIn } from '../utils/gsapAnimations';

const categories = [
  {
    icon: Zap,
    title: 'Action',
    count: '850+ movies',
    color: 'bg-purple-100 text-purple-600',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Smile,
    title: 'Comedy',
    count: '620+ movies',
    color: 'bg-pink-100 text-pink-600',
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    icon: Drama,
    title: 'Drama',
    count: '940+ movies',
    color: 'bg-blue-100 text-blue-600',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Sparkles,
    title: 'Sci-Fi',
    count: '530+ movies',
    color: 'bg-indigo-100 text-indigo-600',
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    icon: Film,
    title: 'Thriller',
    count: '710+ movies',
    color: 'bg-violet-100 text-violet-600',
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    icon: Play,
    title: 'Romance',
    count: '480+ movies',
    color: 'bg-fuchsia-100 text-fuchsia-600',
    gradient: 'from-fuchsia-500 to-pink-500',
  },
];

export function Categories() {
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate header
    scrollReveal(headerRef.current!);

    // Stagger animate category cards
    if (cardsRef.current) {
      const cards = cardsRef.current.querySelectorAll('.category-card');
      staggerFadeIn(Array.from(cards), {
        scrollTrigger: {
          trigger: cardsRef.current,
          start: 'top 75%',
        },
        stagger: 0.1,
      });
    }
  }, []);

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div ref={headerRef} className="text-center mb-16">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-4">
            Browse by Genre
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Explore thousands of movies across all your favorite genres
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.title}
                className="category-card group relative p-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl hover:border-purple-400/50 hover:shadow-2xl hover:scale-105 transition-all duration-500 text-left overflow-hidden"
                style={{ opacity: 0 }}
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>

                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-white/70 font-medium">{category.count}</p>
                </div>

                {/* Animated corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 opacity-0 group-hover:opacity-30 transition-opacity duration-500 blur-2xl"></div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
