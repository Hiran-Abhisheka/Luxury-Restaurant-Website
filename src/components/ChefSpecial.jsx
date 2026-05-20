import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import chefImg from '../assets/chef_special.png';

export default function ChefSpecial() {
  const [selectedCourse, setSelectedCourse] = useState(0);

  const tastingMenu = [
    {
      course: 'Premier Cours',
      name: 'L’Huître et Concombre',
      pairing: 'Dom Pérignon Vintage 2012',
      description: 'Chilled Kusshi oyster with compressed cucumber granite, wild sea fennel, and gin infusion pearls.',
      chefNote: "We select oysters harvested at dawn to maintain the crisp brininess that pairs with our house-compressed granite."
    },
    {
      course: 'Deuxième Cours',
      name: 'Torchon de Foie Gras',
      pairing: 'Château d’Yquem Sauternes 2015',
      description: 'Cured duck foie gras torchon, served with Mission fig compote, toasted brioche, and aged balsamic glaze.',
      chefNote: "Our brioche is baked fresh twice daily. The fig acidity balances the butteriness of the cured foie gras."
    },
    {
      course: 'Troisième Cours',
      name: 'Flétan de L’Atlantique',
      pairing: 'Puligny-Montrachet Premier Cru 2018',
      description: 'Wild Atlantic halibut fillet poached in olive oil, served with sea urchin foam, baby leeks, and ocean grass.',
      chefNote: "Low-temperature poaching keeps the halibut extremely tender, highlighting the natural oceanic flavors of the sea urchin."
    },
    {
      course: 'Quatrième Cours',
      name: 'Le Chevreuil de Forêt',
      pairing: 'Château Margaux Bordeaux 2010',
      description: 'Herb-roasted venison loin with sunchoke purée, wild chanterelles, and huckleberry reduction sauce.',
      chefNote: "Wild berries harvested from upstate New York provide a forest-like acidity that cuts through the venison's richness."
    },
    {
      course: 'Cinquième Cours',
      name: 'Le Soufflé Grand Marnier',
      pairing: 'Grand Marnier Centenaire',
      description: 'Warm, airy Grand Marnier soufflé served with candied orange peels and Tahitian vanilla bean ice cream.',
      chefNote: "Classic French baking at its peak. The soufflé rises precisely 4cm and is pierced at the table to insert the house-churned cream."
    }
  ];

  return (
    <section id="chef" className="relative py-24 md:py-36 bg-luxury-black overflow-hidden border-t border-luxury-gold/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">
          
          {/* Left Column: Portrait & Chef Note card */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="relative aspect-[4/5] lg:h-[480px] w-full overflow-hidden bg-luxury-gray-dark shadow-2xl">
              <div className="absolute inset-0 border border-luxury-gold/10 pointer-events-none z-10" />
              <img
                src={chefImg}
                alt="Head Chef Jean-Pierre Laurent"
                className="w-full h-full object-cover grayscale opacity-90 transition-all duration-700 hover:grayscale-0 hover:opacity-100"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/30 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-light mb-1 block">
                  Maître de Cuisine
                </span>
                <h3 className="text-2xl font-serif text-luxury-cream font-light">
                  Jean-Pierre Laurent
                </h3>
              </div>
            </div>

            {/* Selected Course Chef's Note Box */}
            <div className="mt-8 p-6 border border-luxury-gold/10 bg-luxury-gray-dark/40 relative">
              <div className="absolute top-0 left-0 w-[2px] h-full bg-luxury-gold" />
              <div className="text-[10px] uppercase tracking-[0.2em] text-luxury-gold mb-3 font-semibold">
                Chef's Perspective
              </div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={selectedCourse}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 0.8, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="font-serif italic text-sm text-luxury-cream/80 leading-relaxed"
                >
                  "{tastingMenu[selectedCourse].chefNote}"
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Tasting Menu showcase */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-10"
            >
              <span className="text-xs uppercase tracking-[0.3em] text-luxury-gold font-light block mb-4">
                The Chef's Tasting Menu
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl text-luxury-cream font-light">
                Grand Menu Dégustation
              </h2>
              <p className="text-xs text-luxury-cream/50 tracking-[0.2em] mt-3 uppercase">
                $265 Per Guest • Curated Wine Pairing Available
              </p>
            </motion.div>

            {/* Courses items */}
            <div className="flex flex-col divide-y divide-luxury-cream/10">
              {tastingMenu.map((item, index) => (
                <div
                  key={index}
                  onMouseEnter={() => setSelectedCourse(index)}
                  className={`py-5 cursor-pointer transition-all duration-300 ${
                    selectedCourse === index ? 'pl-4' : 'pl-0'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-4">
                      <span className="font-serif text-xs italic text-luxury-gold">
                        {item.course}
                      </span>
                      <h4
                        className={`text-lg sm:text-xl font-serif tracking-wide transition-colors duration-300 ${
                          selectedCourse === index ? 'text-luxury-gold' : 'text-luxury-cream/70 hover:text-luxury-cream'
                        }`}
                      >
                        {item.name}
                      </h4>
                    </div>
                    {selectedCourse === index && (
                      <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 0.6, x: 0 }}
                        className="text-[10px] uppercase tracking-[0.2em] text-luxury-bronze"
                      >
                        Pairing: {item.pairing}
                      </motion.span>
                    )}
                  </div>

                  {/* Expanded detail box */}
                  <AnimatePresence>
                    {selectedCourse === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <p className="text-xs md:text-sm text-luxury-cream/60 leading-relaxed font-light mt-3 max-w-2xl">
                          {item.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
