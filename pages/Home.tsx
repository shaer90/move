import { Hero } from '../components/Hero';
import { Categories } from '../components/Categories';
import { FeaturedMovies } from '../components/FeaturedMovies';
import { HowItWorks } from '../components/HowItWorks';
import { AnimationShowcase } from '../components/AnimationShowcase';

export function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedMovies />
      <HowItWorks />
      <AnimationShowcase />
    </>
  );
}
