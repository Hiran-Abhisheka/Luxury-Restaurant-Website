import React, { useState } from 'react';
import { motion } from 'framer-motion';
import wagyuImg from '../assets/dish_wagyu.png';
import scallopImg from '../assets/dish_seafood.png';
import dessertImg from '../assets/dish_dessert.png';

export default function SignatureDishes() {
  const [activeDish, setActiveDish] = useState(null);

  const dishes = [
    {
      id: 1,
      name: 'A5 Miyazaki Wagyu',
      price: '$180',
      category: 'Signature Entrée',
      image: wagyuImg,
      description: 'Pan-seared Miyazaki Wagyu with caramelized pearl onions, shaving of winter black truffle, and a glossy red wine gastrique.',
      details: ['Truffle Butter Jus', 'Grown Microgreens', 'Fleur de Sel']
    },
    {
      id: 2,
      name: 'Divers Sea Scallops',
      price: '$92',
      category: 'Starter Selection',
      image: scallopImg,
      description: 'Pan-seared giant scallops resting on velvety parsnip purée, topped with Ossetra caviar and a delicate saffron infusion emulsion.',
      details: ['Ossetra Caviar', 'Saffron Nage', 'Velouté']
    },
    {
      id: 3,
      name: 'Le Dôme Au Chocolat',
      price: '$45',
      category: 'Artisanal Dessert',
      image: dessertImg,
      description: 'Glossy dark chocolate dome melted table-side with hot single-origin chocolate sauce, revealing hazelnut praline and gold leaf.',
      details: ['Valrhona Chocolate', 'Gold Leaf Accents', 'Praline Feuilletine']
    }
  ];

  return (
    <section id="signature" className="relative py-24 md:py-36 bg-luxury-black/95 overflow-hidden">
      {/* Background visual element */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-luxury-gold/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs uppercase tracking-[0.3em] text-luxury-gold font-light block mb-4">
              Curated Gastronomy
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl text-luxury-cream font-light mb-6">
              Our Signature Masterpieces
            </h2>
            <div className="h-[1px] w-16 bg-luxury-gold/30 mx-auto" />
          </motion.div>
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {dishes.map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              onMouseEnter={() => setActiveDish(dish.id)}
              onMouseLeave={() => setActiveDish(null)}
              className="glass-card overflow-hidden group flex flex-col h-[520px] relative"
            >
              {/* Image Container */}
              <div className="h-64 overflow-hidden relative bg-luxury-black">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-[2.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-85" />
                
                {/* Category & Price badge */}
                <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
                  <span className="text-[10px] uppercase tracking-[0.2em] bg-luxury-black/60 backdrop-blur-md px-3 py-1 border border-luxury-gold/20 text-luxury-gold">
                    {dish.category}
                  </span>
                  <span className="text-sm font-serif font-light text-luxury-gold bg-luxury-black/75 px-3 py-1 border border-luxury-gold/20">
                    {dish.price}
                  </span>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6 md:p-8 flex flex-col flex-grow justify-between relative bg-gradient-to-b from-transparent to-luxury-black/40">
                <div>
                  <h3 className="text-2xl font-serif text-luxury-cream font-light mb-4 transition-colors duration-300 group-hover:text-luxury-gold">
                    {dish.name}
                  </h3>
                  <p className="text-sm text-luxury-cream/70 font-light leading-relaxed mb-6">
                    {dish.description}
                  </p>
                </div>

                {/* Sub components: Ingredients list reveal on hover */}
                <div className="border-t border-luxury-cream/10 pt-5 mt-auto">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-luxury-cream/40 mb-3 block">
                    Key Ingredients
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {dish.details.map((ing) => (
                      <span
                        key={ing}
                        className="text-[11px] text-luxury-bronze border border-luxury-bronze/10 px-2 py-0.5 rounded-sm bg-luxury-cream/5"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover top border line overlay */}
                <div className="absolute top-0 left-0 w-0 h-[2px] bg-luxury-gold transition-all duration-500 group-hover:w-full" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Menu CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.8 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 1 }}
          className="text-center mt-16 md:mt-24"
        >
          <span className="text-xs text-luxury-cream/50 uppercase tracking-[0.2em] block mb-4">
            Curious about our seasonal pairings?
          </span>
          <button 
            onClick={() => {
              const el = document.querySelector('#reservation');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-xs text-luxury-gold uppercase tracking-[0.25em] underline underline-offset-8 decoration-luxury-gold/30 hover:decoration-luxury-gold transition-all"
          >
            Inquire Table Placement & Menu Options
          </button>
        </motion.div>
        
      </div>
    </section>
  );
}
