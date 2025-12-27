import { Search } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { fadeIn, fadeInLeft, fadeInRight, staggerFadeIn, scaleIn } from '../utils/gsapAnimations';
import LiquidEther from './LiquidEther';
import { useNavigate } from 'react-router-dom';

export function Hero() {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const searchBarRef = useRef<HTMLDivElement>(null);
  const popularTagsRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const floatingCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate elements on mount
    const ctx = fadeInLeft(headingRef.current!, { duration: 1 });
    fadeIn(descriptionRef.current!, { delay: 0.2 });
    fadeIn(searchBarRef.current!, { delay: 0.4 });

    // Stagger animation for popular tags
    if (popularTagsRef.current) {
      const tags = popularTagsRef.current.querySelectorAll('button');
      staggerFadeIn(Array.from(tags), { delay: 0.6, stagger: 0.1 });
    }

    // Animate right side
    fadeInRight(imageRef.current!, { delay: 0.3, duration: 1 });
    scaleIn(floatingCardRef.current!, { delay: 0.8 });

    return () => {
      ctx.kill();
    };
  }, []);

  return (
    <section className="relative overflow-hidden py-20" ref={heroRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 ref={headingRef} className="text-6xl font-bold text-white" style={{ opacity: 0 }}>
                Unlimited Movies, TV Shows & More
              </h1>
              <p ref={descriptionRef} className="text-white/80 text-xl" style={{ opacity: 0 }}>
                Watch anywhere. Cancel anytime. Discover thousands of movies and shows from around the world. Stream in stunning HD quality.
              </p>
            </div>

            {/* Search Bar */}
            <div ref={searchBarRef} className="bg-white/10 backdrop-blur-md rounded-xl shadow-2xl p-2 flex flex-col sm:flex-row gap-2 border border-white/20" style={{ opacity: 0 }}>
              <div className="flex-1 flex items-center px-4 py-3 bg-black/20 rounded-lg">
                <Search className="w-5 h-5 text-white/60 mr-3" />
                <input
                  type="text"
                  placeholder="Search movies, TV shows, actors..."
                  className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-white/40"
                />
              </div>
              <button
                onClick={() => navigate('/movie/1')}
                className="bg-white/20 backdrop-blur-sm text-white px-8 py-3 rounded-lg hover:bg-white/30 hover:shadow-2xl transition-all duration-300 hover:scale-105 whitespace-nowrap border border-white/30"
              >
                Watch Now
              </button>
            </div>

            {/* Popular Searches */}
            <div ref={popularTagsRef} className="flex flex-wrap gap-2">
              <span className="text-white/70 font-medium">Trending:</span>
              {['Action', 'Thriller', 'Comedy', 'Sci-Fi'].map((tag) => (
                <button
                  key={tag}
                  className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white/90 hover:border-white/40 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-sm"
                  style={{ opacity: 0 }}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Right Visual */}
          <div ref={imageRef} className="relative hidden lg:block" style={{ opacity: 0 }}>
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8">
              {/* Animated shapes */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 bg-white/10 backdrop-blur-sm rounded-3xl rotate-12 animate-pulse"></div>
                <div className="absolute w-48 h-48 bg-white/15 backdrop-blur-sm rounded-full animate-bounce"></div>
                <div className="absolute w-32 h-32 bg-white/10 backdrop-blur-sm rounded-2xl -rotate-12 animate-spin-slow"></div>
              </div>
              {/* Overlay text */}
              <div className="relative z-10 h-full flex items-center justify-center">
                <div className="text-center text-white">
                  <svg className="w-24 h-24 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-2xl font-bold">Motion in Action</p>
                </div>
              </div>
            </div>
            {/* Floating Card */}
            <div ref={floatingCardRef} className="absolute -bottom-6 -left-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-2xl p-6 max-w-xs" style={{ opacity: 0 }}>
              <div className="flex items-center space-x-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">2500+</p>
                  <p className="text-white/70">Animations Delivered</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
