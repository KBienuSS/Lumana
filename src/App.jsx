import './styles/globals.css';
import { useReveal } from './hooks/useReveal';
import { useCounters } from './hooks/useCounters';

import Cursor from './components/Cursor';
import Header from './components/Header';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import Catalog from './components/Catalog';
import WhyUs from './components/WhyUs';
import Testimonials from './components/Testimonials';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';

export default function App() {
  useReveal();
  useCounters();

  return (
    <>
      <Cursor />
      <Header />
      <main>
        <Hero />
        <StatsBar />
        <Catalog />
        <WhyUs />
        <Testimonials />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
