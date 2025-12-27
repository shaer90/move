import { Search, Play, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: 'Search & Discover',
    description: 'Browse thousands of movies and TV shows across all genres. Find exactly what you want to watch with powerful search and filters.',
  },
  {
    icon: Play,
    title: 'Stream Instantly',
    description: 'Click play and start watching immediately in stunning HD quality. No downloads, no waiting. Stream on any device, anywhere.',
  },
  {
    icon: CheckCircle,
    title: 'Unlimited Entertainment',
    description: 'Enjoy unlimited access to our entire library. Watch as much as you want, whenever you want. Cancel anytime.',
  },
];

export function HowItWorks() {
  return (
    <section className="py-16 relative overflow-hidden">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-4">How It Works</h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Start streaming your favorite movies and TV shows in three simple steps. It's that easy.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative group">
                <div className="text-center">
                  {/* Icon container */}
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl mb-6 shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <Icon className="w-10 h-10 text-white" />
                  </div>

                  {/* Connection line */}
                  {index < steps.length - 1 && (
                    <div className="absolute top-10 left-1/2 w-full h-0.5 bg-gradient-to-r from-purple-500/50 to-pink-500/50 -z-10 hidden md:block" />
                  )}

                  {/* Step number badge */}
                  <div className="absolute top-2 right-1/2 translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">{index + 1}</span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">{step.title}</h3>
                  <p className="text-white/70 leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 hover:scale-105 shadow-xl font-semibold text-lg">
            Start Watching Now
          </button>
        </div>
      </div>
    </section>
  );
}
