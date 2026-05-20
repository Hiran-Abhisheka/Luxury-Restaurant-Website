import React from 'react';
import { motion } from 'framer-motion';
import aboutImage from '../assets/about_story.png';

export default function About() {
  return (
    <section id="story" className="relative py-24 md:py-36 bg-luxury-black overflow-hidden">
      {/* Decorative radial lighting */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-luxury-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-6 flex flex-col justify-center order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-xs uppercase tracking-[0.3em] text-luxury-gold font-light block mb-4">
                Our Story & Philosophy
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl text-luxury-cream font-light mb-8 leading-tight">
                Crafting Culinary Emotions <br />
                <span className="font-serif italic text-luxury-bronze">Since 2012</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="space-y-6 text-sm md:text-base text-luxury-cream/70 font-light leading-relaxed"
            >
              <p>
                At L'Étoile Dorée, our culinary philosophy centers on a deep respect for seasonal ingredients, classical French foundations, and modern innovative gastronomy. Guided by our passion for visual storytelling, we craft every dish as a multi-sensory work of art.
              </p>
              <p>
                Founded in the heart of Upper Manhattan, we source organic produce from local biodynamic farms and import rare delicacies directly from sustainable fisheries. We believe that fine dining is not just a meal, but a cinematic experience that connects time, culture, and memory.
              </p>
            </motion.div>

            {/* Signature Accent */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 1 }}
              className="mt-10 flex items-center gap-6"
            >
              <div className="h-[1px] w-12 bg-luxury-gold/50" />
              <div className="font-serif italic text-luxury-gold text-lg tracking-wider">
                Chef Jean-Pierre Laurent
              </div>
            </motion.div>
          </div>

          {/* Image Showcase */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative group max-w-md lg:max-w-none w-full"
            >
              {/* Outer gold-trim frame */}
              <div className="absolute -inset-4 border border-luxury-gold/10 pointer-events-none transition-all duration-700 group-hover:border-luxury-gold/30 group-hover:scale-[1.02]" />
              
              {/* Image box */}
              <div className="relative overflow-hidden aspect-[4/5] bg-luxury-gray-dark shadow-2xl">
                <img
                  src={aboutImage}
                  alt="Plating fine food"
                  className="w-full h-full object-cover transition-transform duration-[2.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Visual texture overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/60 to-transparent opacity-80" />
              </div>

              {/* Floating micro-badge */}
              <div className="absolute -bottom-6 -left-6 bg-luxury-black border border-luxury-gold/25 p-5 pr-8 hidden md:block z-10 glass-card">
                <div className="text-3xl font-serif text-luxury-gold font-light mb-1">3★</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-luxury-cream/60">Michelin Guide Rating</div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
