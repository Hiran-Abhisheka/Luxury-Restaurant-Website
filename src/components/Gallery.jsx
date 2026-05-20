import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX } from 'react-icons/hi';
import { BiChevronLeft, BiChevronRight } from 'react-icons/bi';

export default function Gallery() {
  const [activeImage, setActiveImage] = useState(null);

  const galleryImages = [
    {
      id: 0,
      url: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800&auto=format&fit=crop',
      title: 'Bespoke Mixology',
      subtitle: 'Artisanal cocktails at the salon bar',
      aspect: 'aspect-square'
    },
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop',
      title: 'The Grand Table',
      subtitle: 'Fine porcelain and vintage silver cutlery',
      aspect: 'aspect-[3/4]'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop',
      title: 'Main Dining Salon',
      subtitle: 'Candlelit tables and velvet drapery',
      aspect: 'aspect-video'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop',
      title: 'The Pour',
      subtitle: 'Vintage champagne pouring service',
      aspect: 'aspect-[3/4]'
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=800&auto=format&fit=crop',
      title: 'Kitchen Precision',
      subtitle: 'Culinary perfection before plating',
      aspect: 'aspect-square'
    },
    {
      id: 5,
      url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop',
      title: 'Ambiance Detail',
      subtitle: 'Soft lighting on warm wood textures',
      aspect: 'aspect-[4/3]'
    }
  ];

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveImage((prevIndex) => (prevIndex + 1) % galleryImages.length);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveImage((prevIndex) => (prevIndex - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <section id="gallery" className="relative py-24 md:py-36 bg-luxury-black overflow-hidden border-t border-luxury-gold/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-luxury-gold font-light block mb-4">
              Visual Narrative
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl text-luxury-cream font-light">
              Atmosphere & Details
            </h2>
          </div>
          <p className="text-sm text-luxury-cream/50 max-w-sm font-light leading-relaxed">
            Take a visual tour inside our kitchen, cellars, and dining rooms. A preview of what awaits your senses.
          </p>
        </div>

        {/* Masonry-Style Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((img) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8 }}
              onClick={() => setActiveImage(img.id)}
              className="break-inside-avoid relative overflow-hidden group cursor-pointer border border-luxury-gold/5 shadow-lg bg-luxury-gray-dark"
            >
              {/* Outer gold-trim frame border */}
              <div className="absolute inset-0 border border-luxury-gold/0 group-hover:border-luxury-gold/20 transition-all duration-500 z-10 pointer-events-none" />

              {/* Image element */}
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                loading="lazy"
              />

              {/* Cover Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/30 to-transparent opacity-0 group-hover:opacity-95 transition-opacity duration-500 flex flex-col justify-end p-6 z-10" />

              {/* Hover text reveal */}
              <div className="absolute bottom-0 left-0 right-0 p-6 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <span className="text-[10px] uppercase tracking-[0.2em] text-luxury-gold font-light block mb-1">
                  {img.subtitle}
                </span>
                <h4 className="text-lg font-serif text-luxury-cream font-light">
                  {img.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Fullscreen Lightbox Modal */}
        <AnimatePresence>
          {activeImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveImage(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-luxury-black/95 backdrop-blur-md p-4"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveImage(null)}
                className="absolute top-6 right-6 text-luxury-cream/70 hover:text-luxury-gold transition-colors duration-300 z-50 p-2"
                aria-label="Close Lightbox"
              >
                <HiX size={28} />
              </button>

              {/* Navigation Left */}
              <button
                onClick={handlePrev}
                className="absolute left-4 md:left-8 w-12 h-12 rounded-full border border-luxury-cream/15 flex items-center justify-center text-luxury-cream hover:border-luxury-gold hover:text-luxury-gold transition-all duration-300 z-50"
                aria-label="Previous image"
              >
                <BiChevronLeft size={32} />
              </button>

              {/* Main Expanded Image */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.4 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-4xl max-h-[80vh] flex flex-col justify-center items-center relative"
              >
                <img
                  src={galleryImages[activeImage].url}
                  alt={galleryImages[activeImage].title}
                  className="max-w-full max-h-[70vh] object-contain shadow-2xl border border-luxury-gold/15"
                />

                {/* Details Footer */}
                <div className="mt-4 text-center">
                  <h4 className="text-lg font-serif text-luxury-gold font-light">
                    {galleryImages[activeImage].title}
                  </h4>
                  <p className="text-xs text-luxury-cream/50 tracking-wider font-light mt-1">
                    {galleryImages[activeImage].subtitle}
                  </p>
                </div>
              </motion.div>

              {/* Navigation Right */}
              <button
                onClick={handleNext}
                className="absolute right-4 md:right-8 w-12 h-12 rounded-full border border-luxury-cream/15 flex items-center justify-center text-luxury-cream hover:border-luxury-gold hover:text-luxury-gold transition-all duration-300 z-50"
                aria-label="Next image"
              >
                <BiChevronRight size={32} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
