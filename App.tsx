import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Yachts } from './pages/Yachts';
import { JetSkis } from './pages/JetSkis';
import { Experiences } from './pages/Experiences';
import { Contact } from './pages/Contact';
import { Highlight } from './pages/Highlight';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="font-sans antialiased selection:bg-luxury-gold selection:text-black">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/highlight" element={<Highlight />} />
            <Route path="/yachts" element={<Yachts />} />
            <Route path="/jetskis" element={<JetSkis />} />
            <Route path="/experiences" element={<Experiences />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;