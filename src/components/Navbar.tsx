import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, Hammer } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Rules', href: '#rules' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
      className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        scrolled ? 'glass py-3 shadow-lg' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 group interactive">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-cyan-500 p-px shadow-[0_0_15px_rgba(139,92,246,0.3)]">
            <div className="w-full h-full bg-[#1e1f22] rounded-[11px] flex items-center justify-center">
              <Hammer className="w-5 h-5 text-white group-hover:rotate-12 transition-transform duration-300" />
            </div>
          </div>
          <span className="font-bold text-xl tracking-wide hidden sm:block">
            Setup <span className="text-purple-400">Studio</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-8 text-sm font-medium text-gray-300">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href}
                  className="hover:text-white transition-colors duration-200 hover:text-shadow-glow"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          
          <a
            href="#contact"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 font-medium text-sm hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]"
          >
            Order Now
          </a>
        </div>

        {/* Mobile Nav Toggle */}
        <button 
          className="md:hidden p-2 text-gray-300 hover:text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresenceMobile isOpen={isOpen} navLinks={navLinks} setIsOpen={setIsOpen} />
    </motion.nav>
  );
}

function AnimatePresenceMobile({ isOpen, navLinks, setIsOpen }: { isOpen: boolean, navLinks: any[], setIsOpen: (v: boolean) => void }) {
  return (
    <>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden glass border-t border-white/5 overflow-hidden"
        >
          <ul className="flex flex-col py-4 px-6 gap-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-gray-300 hover:text-white hover:text-purple-400 text-lg font-medium"
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li className="pt-2">
               <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="w-full flex justify-center py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 font-bold"
               >
                 Order Setup
               </a>
            </li>
          </ul>
        </motion.div>
      )}
    </>
  );
}
