import React from 'react';
import { motion } from 'framer-motion';
import heroBg from '../assets/hero_bg.png';

export default function Hero() {
  const handleScrollTo = (target) => {
    const element = document.querySelector(target);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-luxury-black">
      {/* Background Parallax Zoom Image */}
      <motion.div
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.55 }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
        style={{ backgroundImage: `url(${heroBg})` }}
        className="absolute inset-0 bg-cover bg-center hero-bg"
      />

      {/* Elegant Dark Gradient Overlays for Cinematic Lighting */}
      <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/40 via-transparent to-luxury-black/30" />
      <div className="absolute inset-0 bg-radial-[circle_at_center,_var(--tw-gradient-stops)] from-transparent via-luxury-black/25 to-luxury-black" />

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        
        {/* Subtitle */}
        <motion.span
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 0.8, y: 0 }}
          transition={{ delay: 0.8, duration: 1, ease: 'easeOut' }}
          className="text-xs md:text-sm uppercase tracking-[0.4em] text-luxury-gold font-light mb-6"
        >
          An Immersive Culinary Journey
        </motion.span>

        {/* Title */}
        <div className="overflow-hidden mb-6">
          <motion.h1
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-7xl md:text-9xl font-serif text-luxury-cream tracking-[0.1em] font-light leading-none gold-glow-text"
          >
            L'Étoile Dorée
          </motion.h1>
        </div>

        {/* Short description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.7, y: 0 }}
          transition={{ delay: 1.4, duration: 1.2 }}
          className="text-sm sm:text-base md:text-lg max-w-xl text-luxury-cream/80 font-serif italic font-light leading-relaxed mb-10"
        >
          Blending classical French heritage with contemporary innovation in the heart of Upper Manhattan.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 1.2 }}
          className="flex flex-col sm:flex-row gap-5 justify-center items-center w-full"
        >
          <button
            onClick={() => handleScrollTo('#reservation')}
            className="shimmer-btn w-48 sm:w-auto px-8 py-3.5 bg-luxury-gold border border-luxury-gold text-luxury-black font-medium text-xs uppercase tracking-[0.25em] transition-all duration-500 hover:bg-transparent hover:text-luxury-gold hover:border-luxury-gold/50"
          >
            Reservations
          </button>
          
          <button
            onClick={() => handleScrollTo('#signature')}
            className="w-48 sm:w-auto px-8 py-3.5 border border-luxury-cream/20 hover:border-luxury-gold text-luxury-cream hover:text-luxury-gold bg-luxury-black/35 backdrop-blur-sm transition-all duration-500 text-xs uppercase tracking-[0.25em] font-light"
          >
            Explore Menu
          </button>
        </motion.div>
      </div>

      {/* Mouse Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => handleScrollTo('#story')}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-cream/50">Scroll to Explore</span>
        <div className="w-[18px] h-[30px] border border-luxury-cream/30 rounded-full flex justify-center p-[4px]">
          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-[3px] h-[6px] bg-luxury-gold rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
