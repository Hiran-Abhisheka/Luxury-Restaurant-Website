import React from 'react';
import { motion } from 'framer-motion';

export default function Experience() {
  const experiences = [
    {
      num: '01',
      title: 'The Wine Sanctuary',
      desc: 'Discover over 1,200 curated labels housed in our temperature-controlled cellar. Guided private tastings led by our Head Sommelier are available by appointment.'
    },
    {
      num: '02',
      title: 'The Chef’s Table',
      desc: 'An intimate, glass-walled kitchen enclave hosting up to six guests. Indulge in an exclusive 9-course menu prepared and presented live by Chef Laurent.'
    },
    {
      num: '03',
      title: 'Private Salons',
      desc: 'Architecturally distinct rooms featuring bespoke acoustics, customized lighting, and tailored menus. Perfect for high-profile business dinners and celebrations.'
    }
  ];

  return (
    <section id="experience" className="relative py-28 md:py-40 bg-luxury-black overflow-hidden flex flex-col justify-center">
      
      {/* Immersive Parallax Background Container */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-fixed bg-center opacity-35"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1600&auto=format&fit=crop')` 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/90 to-luxury-black" />
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-black via-transparent to-luxury-black" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        
        {/* Title Block */}
        <div className="max-w-3xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs uppercase tracking-[0.35em] text-luxury-gold font-light block mb-4">
              Immersive Atmosphere
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-luxury-cream font-light leading-tight mb-8">
              Where Elegant Atmosphere <br />
              Meets Exquisite Taste
            </h2>
            <p className="text-sm md:text-base text-luxury-cream/70 font-light leading-relaxed max-w-xl">
              Step inside a carefully engineered sensory landscape. Every light level, acoustic dampener, and glass temperature is refined to create an unforgettable dinner.
            </p>
          </motion.div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              className="glass-card p-8 md:p-10 flex flex-col justify-between group h-80 relative"
            >
              {/* Outer gold-trim frame */}
              <div className="absolute inset-x-0 bottom-0 h-0 bg-luxury-gold transition-all duration-500 group-hover:h-[2px]" />

              <div className="flex justify-between items-start">
                <span className="font-serif text-3xl italic text-luxury-gold/30 group-hover:text-luxury-gold transition-colors duration-300">
                  {exp.num}
                </span>
                <div className="w-8 h-8 rounded-full border border-luxury-gold/10 flex items-center justify-center text-[10px] text-luxury-gold/50 group-hover:border-luxury-gold/30 transition-all duration-300">
                  +
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-2xl font-serif text-luxury-cream font-light mb-4 transition-colors duration-300 group-hover:text-luxury-gold">
                  {exp.title}
                </h3>
                <p className="text-xs md:text-sm text-luxury-cream/60 leading-relaxed font-light">
                  {exp.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Cellar Stat Overlay */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1 }}
          className="mt-16 md:mt-24 max-w-5xl mx-auto glass-card p-8 flex flex-col md:flex-row gap-8 justify-around items-center text-center divide-y md:divide-y-0 md:divide-x divide-luxury-gold/10"
        >
          <div className="w-full py-4 md:py-0 md:px-6">
            <h4 className="text-4xl lg:text-5xl font-serif text-luxury-gold font-light mb-2">1,200+</h4>
            <p className="text-[10px] uppercase tracking-[0.2em] text-luxury-cream/50">Exclusive Curated Labels</p>
          </div>
          <div className="w-full py-4 md:py-0 md:px-6">
            <h4 className="text-4xl lg:text-5xl font-serif text-luxury-gold font-light mb-2">3★</h4>
            <p className="text-[10px] uppercase tracking-[0.2em] text-luxury-cream/50">Michelin Guide Rating</p>
          </div>
          <div className="w-full py-4 md:py-0 md:px-6">
            <h4 className="text-4xl lg:text-5xl font-serif text-luxury-gold font-light mb-2">2012</h4>
            <p className="text-[10px] uppercase tracking-[0.2em] text-luxury-cream/50">Established In Manhattan</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
