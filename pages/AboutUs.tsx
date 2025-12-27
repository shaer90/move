import { Users, Target, Award, TrendingUp } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { fadeInLeft, staggerFadeIn, scrollReveal } from '../utils/gsapAnimations';
import { Link } from 'react-router-dom';

export function AboutUs() {
  const headerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (headerRef.current) {
      fadeInLeft(headerRef.current, { duration: 0.8 });
    }

    if (statsRef.current) {
      const statItems = statsRef.current.querySelectorAll('.stat-item');
      staggerFadeIn(Array.from(statItems), { delay: 0.3, stagger: 0.1 });
    }

    if (valuesRef.current) {
      const valueCards = valuesRef.current.querySelectorAll('.value-card');
      staggerFadeIn(Array.from(valueCards), {
        scrollTrigger: {
          trigger: valuesRef.current,
          start: 'top 80%',
        },
        stagger: 0.15,
      });
    }
  }, []);

  const stats = [
    { label: 'Movies & Shows', value: '50,000+' },
    { label: 'Active Users', value: '10M+' },
    { label: 'Countries Worldwide', value: '190+' },
    { label: 'User Satisfaction', value: '99%' },
  ];

  const values = [
    {
      icon: Users,
      title: 'Global Community',
      description: 'We bring together movie lovers from around the world to discover, share, and celebrate the art of cinema.',
    },
    {
      icon: Target,
      title: 'Quality Content',
      description: 'We curate the finest collection of movies and shows, from timeless classics to the latest blockbusters.',
    },
    {
      icon: Award,
      title: 'Seamless Experience',
      description: 'Your enjoyment is our priority. We provide crystal-clear streaming, intuitive navigation, and zero interruptions.',
    },
    {
      icon: TrendingUp,
      title: 'Always Evolving',
      description: 'We constantly expand our library and enhance our platform to bring you the best entertainment experience.',
    },
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1623594675959-02360202d4d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NjU1MzUyOXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      image: 'https://images.unsplash.com/photo-1629507208649-70919ca33793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBvcnRyYWl0JTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2NjU0Mzc1M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Emma Wilson',
      role: 'Head of Creative',
      image: 'https://images.unsplash.com/photo-1753162658216-13e9cb395982?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGRlc2lnbmVyJTIwd29ya2luZ3xlbnwxfHx8fDE3NjY0OTY4MDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'David Rodriguez',
      role: 'Head of Operations',
      image: 'https://images.unsplash.com/photo-1576936422505-18d321d54d40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXZlbG9wZXIlMjBjb2Rpbmd8ZW58MXx8fHwxNzY2NTA5NTc1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div ref={headerRef} className="text-center max-w-3xl mx-auto" style={{ opacity: 0 }}>
            <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-6">About Move</h1>
            <p className="text-white/80 text-xl leading-relaxed">
              We're on a mission to make world-class entertainment accessible to everyone, everywhere.
              Since 2020, we've been delivering the best movies and TV shows to millions of viewers,
              transforming how people discover and enjoy cinema.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-item text-center bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10" style={{ opacity: 0 }}>
                <div className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">{stat.value}</div>
                <div className="text-white/70 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Story Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-6">Our Story</h2>
              <div className="space-y-4 text-white/80 text-lg leading-relaxed">
                <p>
                  Move was born from a simple idea: great entertainment should be accessible to everyone,
                  everywhere. Our founders experienced firsthand the frustrations of scattered content libraries
                  and knew there had to be a better way to discover and enjoy movies.
                </p>
                <p>
                  What started as a small streaming platform in 2020 has grown into a global entertainment
                  destination serving millions of viewers across 190 countries. We've delivered over 50,000
                  movies and shows, creating countless memorable viewing experiences.
                </p>
                <p>
                  Today, we're proud to be the go-to platform for movie lovers seeking the best content
                  from around the world. But we're just getting started.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl bg-white/10 backdrop-blur-md border border-white/20">
                <img
                  src="https://images.unsplash.com/photo-1739298061740-5ed03045b280?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMG9mZmljZXxlbnwxfHx8fDE3NjY1NDU5MjN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Team collaboration"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-4">Our Values</h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              These core principles guide everything we do and shape our platform
            </p>
          </div>

          <div ref={valuesRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="value-card bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:shadow-2xl transition-all duration-300 hover:scale-105" style={{ opacity: 0 }}>
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                  <p className="text-white/70 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-4">Meet Our Team</h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Led by experienced entrepreneurs and entertainment experts passionate about delivering the best viewing experience
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="text-center group">
                <div className="mb-4 relative overflow-hidden rounded-xl bg-white/10 backdrop-blur-md border border-white/20">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                <p className="text-white/70">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-bold text-white mb-4">Ready to Start Watching?</h2>
          <p className="text-white/90 text-xl mb-8 max-w-2xl mx-auto">
            Join millions of movie lovers who are already enjoying unlimited entertainment
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/browse-movies" className="bg-white text-purple-600 px-8 py-4 rounded-lg hover:bg-purple-50 transition-all duration-300 hover:scale-105 font-semibold text-lg shadow-xl">
              Browse Movies
            </Link>
            <Link to="/register" className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-lg hover:bg-white/30 transition-all duration-300 hover:scale-105 font-semibold text-lg">
              Start Watching
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
