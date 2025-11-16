import { Hero } from '@/components/Hero';
import { ParticlesBackground } from '@/components/ParticlesBackground';

const Home = () => {
  return (
    <div className="relative">
      <ParticlesBackground />
      <Hero />
    </div>
  );
};

export default Home;
