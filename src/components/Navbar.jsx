import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt4, HiX } from 'react-icons/hi';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Make background opaque after scrolling 50px
      if (currentScrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Hide navbar when scrolling down, show when scrolling up
      if (currentScrollY > lastScrollY && currentScrollY > 200) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const navLinks = [
    { label: 'Story', target: '#story' },
    { label: 'Signature', target: '#signature' },
    { label: 'Chef', target: '#chef' },
    { label: 'Experience', target: '#experience' },
    { label: 'Gallery', target: '#gallery' },
    { label: 'Contact', target: '#contact' },
  ];

  const handleScrollTo = (target) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(target);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-40 transition-transform duration-500 ease-in-out ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        } ${isScrolled ? 'glass-nav py-4 shadow-2xl' : 'bg-transparent py-6'}`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          
          {/* Logo */}
          <a
            href="#"
            className="text-xl md:text-2xl font-serif text-luxury-gold uppercase tracking-[0.2em] font-light hover:opacity-85 transition-opacity"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            L'Étoile Dorée
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.target}
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollTo(link.target);
                }}
                className="text-xs uppercase tracking-[0.25em] text-luxury-cream/70 hover:text-luxury-gold transition-colors duration-300 font-light relative group"
              >
                {link.label}
                <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-luxury-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <button
              onClick={() => handleScrollTo('#reservation')}
              className="shimmer-btn px-6 py-2.5 border border-luxury-gold/40 text-luxury-gold hover:text-luxury-black hover:bg-luxury-gold hover:border-luxury-gold transition-all duration-500 text-xs uppercase tracking-[0.2em] font-light bg-transparent"
            >
              Book A Table
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-luxury-gold focus:outline-none p-1"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <HiX size={24} /> : <HiMenuAlt4 size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-center items-center bg-luxury-black glass-modal p-6"
          >
            {/* Background elements */}
            <div className="absolute inset-0 bg-radial-[circle_at_center,_var(--tw-gradient-stops)] from-luxury-gold/5 via-transparent to-transparent pointer-events-none" />

            <div className="flex flex-col items-center gap-8 z-10">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.target}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollTo(link.target);
                  }}
                  className="text-2xl md:text-3xl font-serif text-luxury-cream hover:text-luxury-gold transition-colors tracking-[0.15em] uppercase"
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1 }}
                onClick={() => handleScrollTo('#reservation')}
                className="mt-6 px-10 py-3.5 border border-luxury-gold text-luxury-gold hover:text-luxury-black hover:bg-luxury-gold transition-all duration-300 text-sm uppercase tracking-[0.25em] font-light bg-transparent"
              >
                Book A Table
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
