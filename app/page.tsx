import NavBar from './components/NavBar';
import HeroSection from './components/HeroSection';
import EDASection from './components/EDASection';
import MLSection from './components/MLSection';
import Footer from './components/Footer';

export default function HomePage() {
  return (
    <>
      <NavBar />
      <main>
        <HeroSection />
        <EDASection />
        <MLSection />
      </main>
      <Footer />
    </>
  );
}
