import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const duration = 2500; // 2.5 seconds total
    const intervalTime = 25;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const nextProgress = Math.min(Math.round((currentStep / steps) * 100), 100);
      setProgress(nextProgress);

      if (nextProgress === 100) {
        clearInterval(timer);
        setTimeout(() => {
          setIsLoaded(true);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 800); // Wait for exit animation
        }, 500);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            y: '-100%', 
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-9999 flex flex-col items-center justify-between bg-luxury-black p-8 md:p-16"
        >
          {/* Header */}
          <div className="w-full flex justify-between items-center text-xs tracking-[0.3em] text-luxury-bronze uppercase">
            <span>Paris</span>
            <span>Est. 2012</span>
            <span>New York</span>
          </div>

          {/* Central Logo & Quote */}
          <div className="flex flex-col items-center max-w-lg text-center">
            <motion.h1 
              initial={{ letterSpacing: '0.1em', opacity: 0 }}
              animate={{ letterSpacing: '0.25em', opacity: 1 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              className="text-4xl md:text-5xl font-serif text-luxury-gold uppercase tracking-[0.25em] mb-4"
            >
              L'Étoile Dorée
            </motion.h1>
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '60px' }}
              transition={{ delay: 0.5, duration: 1 }}
              className="h-[1px] bg-luxury-gold/50 my-6"
            />
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.6, y: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="font-serif italic text-luxury-cream/80 text-sm md:text-base leading-relaxed"
            >
              "La cuisine est l'art de concevoir des émotions."
            </motion.p>
          </div>

          {/* Counter and Progress bar */}
          <div className="w-full max-w-md flex flex-col items-center gap-4">
            <div className="w-full flex justify-between items-end">
              <span className="text-xs uppercase tracking-[0.2em] text-luxury-cream/40">Initiating Gastronomy</span>
              <span className="font-serif text-4xl text-luxury-gold tabular-nums">{progress}%</span>
            </div>
            
            <div className="w-full h-[1px] bg-luxury-cream/10 relative overflow-hidden">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-luxury-gold"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
