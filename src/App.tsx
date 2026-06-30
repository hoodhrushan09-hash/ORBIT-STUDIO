import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Portfolio from './components/Portfolio';
import Reviews from './components/Reviews';
import Rules from './components/Rules';
import FAQ from './components/FAQ';
import RequestSetup from './components/RequestSetup';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import MouseGlow from './components/MouseGlow';

function Toast({ message, onClose }: { key?: React.Key, message: string, onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [message, onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      className="fixed bottom-6 right-6 z-50 bg-[#1e1f22] border border-purple-500/30 shadow-[0_0_20px_rgba(139,92,246,0.3)] rounded-xl px-5 py-3.5 flex items-center gap-3 interactive"
    >
      <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
      <span className="text-white text-sm font-medium tracking-wide">{message}</span>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    // Simulate initial loading sequence
    const timer = setTimeout(() => {
      setLoading(false);
      window.scrollTo(0, 0); // scroll to top when app loads
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Global Click Tracker
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const clickableGroup = target.closest('a, button');
      
      if (clickableGroup) {
        const text = clickableGroup.textContent?.trim() || '';
        if (text.includes('Join Discord')) {
          setToastMessage('Redirecting to Setup Studio Discord...');
          console.log('[Analytics Tracker] Clicked "Join Discord"');
        } else if (text.includes('View Portfolio')) {
          setToastMessage('Navigating to Portfolio section...');
          console.log('[Analytics Tracker] Clicked "View Portfolio"');
        }
      }
    };

    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen key="loading" />}
      </AnimatePresence>
      
      <AnimatePresence>
        {toastMessage && (
          <Toast 
            key={toastMessage} 
            message={toastMessage} 
            onClose={() => setToastMessage(null)} 
          />
        )}
      </AnimatePresence>

      {!loading && (
        <div className="relative w-full min-h-screen text-white bg-[#0f1014] font-sans overflow-hidden selection:bg-purple-600/40">
          <MouseGlow />
          <Navbar />
          <main>
            <Hero />
            <Services />
            <WhyChooseUs />
            <Portfolio />
            <Reviews />
            <Rules />
            <FAQ />
            <RequestSetup />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </>
  );
}
