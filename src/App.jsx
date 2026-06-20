import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './sections/Hero';
import WhyChooseUs from './sections/WhyChooseUs';
import Reviews from './sections/Reviews';
import Gallery from './sections/Gallery';
import Courses from './sections/Courses';
import Affiliations from './sections/Affiliations';
import ThankYou from './sections/ThankYou';
import Footer from './components/Footer';

function LandingPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyChooseUs />
        <Reviews />
        <Gallery />
        <Courses />
        <Affiliations />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/thankyou" element={<ThankYou />} />
    </Routes>
  );
}
