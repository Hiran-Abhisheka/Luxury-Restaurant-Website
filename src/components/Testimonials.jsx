import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BiChevronLeft, BiChevronRight } from 'react-icons/bi';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const reviews = [
    {
      quote: "L'Étoile Dorée is a theatrical masterclass in luxury dining. Chef Jean-Pierre Laurent fuses traditional French sauces with modern molecular elements in a way that feels organic, not gimmicky. The Miyazki Wagyu is a revelation.",
      author: "Eleanor Vance",
      title: "Chief Restaurant Critic, The New York Times",
      stars: 5,
      date: "October 2025"
    },
    {
      quote: "An immersive, candlelit sanctuary. The acoustic profiling is as meticulous as the saffron emulsion on their sea scallops. It is rare to see a restaurant operate at this level of synchronized service and visual poetry.",
      author: "Michelin Guide Review",
      title: "Three Michelin Stars • 2026 Edition",
      stars: 5,
      date: "January 2026"
    },
    {
      quote: "The tasting menu is a beautifully composed symphony. Each course tells a story of heritage, seasonality, and technique. The chocolate dome dessert finale leaves guests completely spellbound.",
      author: "Marcus Sterling",
      title: "Editor-in-Chief, Elite Gastronomy Magazine",
      stars: 5,
      date: "March 2026"
    }
  ];

  const handleNext = () => {
    setDirection(1);
    setIndex((prevIndex) => (prevIndex + 1) % reviews.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prevIndex) => (prevIndex - 1 + reviews.length) % reviews.length);
  };

  // Autoplay slider
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: { duration: 0.4 }
    })
  };

  return (
    <section className="relative py-24 md:py-32 bg-luxury-black/95 overflow-hidden border-t border-luxury-gold/5">
      {/* Decorative background logo symbol */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif text-[12vw] text-luxury-gold/3 pointer-events-none select-none uppercase tracking-[0.2em] font-light text-center">
        Etoile
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Quote Icon */}
        <div className="text-center mb-10">
          <span className="font-serif text-6xl text-luxury-gold/40">“</span>
        </div>

        {/* Testimonial slider viewport */}
        <div className="relative min-h-[300px] sm:min-h-[240px] flex items-center justify-center overflow-hidden">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={index}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="text-center max-w-3xl flex flex-col items-center"
            >
              {/* Stars */}
              <div className="flex gap-1.5 mb-6">
                {[...Array(reviews[index].stars)].map((_, i) => (
                  <span key={i} className="text-luxury-gold text-sm">★</span>
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="text-lg sm:text-xl md:text-2xl font-serif text-luxury-cream/90 italic font-light leading-relaxed mb-8">
                "{reviews[index].quote}"
              </blockquote>

              {/* Author Metadata */}
              <cite className="not-italic">
                <span className="text-sm font-serif text-luxury-gold uppercase tracking-[0.25em] font-medium block mb-1">
                  {reviews[index].author}
                </span>
                <span className="text-[10px] uppercase tracking-[0.15em] text-luxury-cream/40">
                  {reviews[index].title}
                </span>
              </cite>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation buttons */}
        <div className="flex justify-center items-center gap-10 mt-12">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full border border-luxury-gold/20 flex items-center justify-center text-luxury-gold hover:border-luxury-gold hover:bg-luxury-gold hover:text-luxury-black transition-all duration-300"
            aria-label="Previous review"
          >
            <BiChevronLeft size={24} />
          </button>
          
          <div className="flex gap-2.5">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                className={`h-[3px] rounded-full transition-all duration-300 ${
                  index === i ? 'w-8 bg-luxury-gold' : 'w-2 bg-luxury-cream/15'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full border border-luxury-gold/20 flex items-center justify-center text-luxury-gold hover:border-luxury-gold hover:bg-luxury-gold hover:text-luxury-black transition-all duration-300"
            aria-label="Next review"
          >
            <BiChevronRight size={24} />
          </button>
        </div>

      </div>
    </section>
  );
}
