import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LiquidEther from './LiquidEther';

gsap.registerPlugin(ScrollTrigger);

export function AnimationShowcase() {
  const floatingRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Floating animation
    if (floatingRef.current) {
      gsap.to(floatingRef.current, {
        y: -20,
        duration: 2,
        ease: 'power1.inOut',
        yoyo: true,
        repeat: -1,
      });
    }

    // Parallax scroll effect
    if (parallaxRef.current) {
      gsap.to(parallaxRef.current, {
        y: 100,
        ease: 'none',
        scrollTrigger: {
          trigger: parallaxRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    // Counter animation
    if (counterRef.current) {
      const counters = counterRef.current.querySelectorAll('.counter');
      counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute('data-target') || '0');

        gsap.to(counter, {
          innerText: target,
          duration: 2,
          ease: 'power1.out',
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: counter,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    }
  }, []);

  return (
    <div className="py-16 space-y-32">
      {/* Stats Section with Counter Animation */}
      <section className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 py-20">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Stream Anywhere, Anytime</h2>
            <p className="text-xl text-white/90">Your ultimate entertainment destination</p>
          </div>

          <div ref={counterRef} className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <div className="counter text-5xl font-bold text-white mb-2" data-target="10000">
                0
              </div>
              <p className="text-white/90">Movies & Shows</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <div className="counter text-5xl font-bold text-white mb-2" data-target="50">
                0
              </div>
              <p className="text-white/90">Genres Available</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <div className="counter text-5xl font-bold text-white mb-2" data-target="4">
                0
              </div>
              <p className="text-white/90">K Ultra HD</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <div className="counter text-5xl font-bold text-white mb-2" data-target="100">
                0
              </div>
              <p className="text-white/90">Countries Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Elements */}
      <section className="relative py-16 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-4">
              Seamless Streaming
            </h2>
            <p className="text-gray-600 text-lg">Experience smooth playback on all your devices</p>
          </div>

          <div className="flex justify-center items-center space-x-8">
            <div
              ref={floatingRef}
              className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-10 py-6 rounded-2xl shadow-2xl"
            >
              <p className="text-xl font-bold">HD Streaming</p>
            </div>

            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full animate-bounce shadow-lg"></div>
            <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-red-500 rounded-lg animate-spin-slow shadow-lg"></div>
          </div>
        </div>
      </section>

      {/* Parallax Section */}
      <section className="relative h-[500px] overflow-hidden rounded-3xl mx-4 lg:mx-8">
        {/* LiquidEther background */}
        <div className="absolute inset-0 z-0">
          <LiquidEther
            colors={['#581c87', '#be185d', '#ec4899']}
            mouseForce={25}
            cursorSize={120}
            isViscous={false}
            viscous={30}
            iterationsViscous={32}
            iterationsPoisson={32}
            resolution={0.5}
            isBounce={false}
            autoDemo={true}
            autoSpeed={0.3}
            autoIntensity={1.8}
            takeoverDuration={0.3}
            autoResumeDelay={2000}
            autoRampDuration={0.8}
          />
        </div>

        <div
          ref={parallaxRef}
          className="absolute inset-0 bg-cover bg-center opacity-20 z-[1]"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 to-transparent z-[2]"></div>

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Cinematic Experience
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mb-8">
            Immerse yourself in stunning visuals and crystal-clear audio for the ultimate viewing experience
          </p>
          <button className="bg-white text-purple-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-100 hover:scale-110 transition-all duration-300 shadow-2xl">
            Start Watching
          </button>
        </div>
      </section>
    </div>
  );
}
