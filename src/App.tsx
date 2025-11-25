import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Features from './components/Features';
import Claims from './components/Claims';
import Classes from './components/Classes';
import Lore from './components/Lore';
import Gallery from './components/Gallery';
import Wars from './components/Wars';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Navigation />
      <Hero />
      <Features />
      <Claims />
      <Classes />
      <Lore />
      <Gallery />
      <Wars />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
