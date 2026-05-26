import Footer from '../../components/Footer';
import Navbar from '../../components/Navbar';
import ParticleOverlay from '../../components/ParticleOverlay';
import Categories from './components/Categories';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Hero from './components/Hero';
import VideoShowcase from './components/VideoShowcase';
import Workshops from './components/Workshops';

const HomePage = () => {
  return (
    <div className="bg-[#0a0503] min-h-screen text-white font-sans selection:bg-[#8B5E3C] selection:text-white overflow-x-hidden">
      <ParticleOverlay />
      <Navbar />
      <Hero />
      <Categories />
      <section id="events">
        <Events />
      </section>
      <section id="workshops">
        <Workshops />
      </section>
      <VideoShowcase />
      <Gallery />
      <Footer />
    </div>
  );
};

export default HomePage;
