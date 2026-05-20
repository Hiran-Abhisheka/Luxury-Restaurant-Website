import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi';

export default function Contact() {
  const [hoverMap, setHoverMap] = useState(false);

  return (
    <section id="contact" className="relative py-24 md:py-36 bg-luxury-black/95 overflow-hidden border-t border-luxury-gold/5">
      {/* Background soft lighting */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-luxury-gold/3 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Left Column: Contact details & Hours */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="text-xs uppercase tracking-[0.3em] text-luxury-gold font-light block mb-4">
              Connect With Us
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl text-luxury-cream font-light mb-12">
              Hours & Location
            </h2>

            {/* Info Cards */}
            <div className="space-y-8">
              
              {/* Address */}
              <div className="flex gap-6 items-start">
                <div className="w-10 h-10 border border-luxury-gold/20 flex items-center justify-center text-luxury-gold rounded-full flex-shrink-0 mt-1">
                  <FiMapPin size={18} />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-[0.2em] text-luxury-cream/40 mb-1.5 font-medium">Location</h4>
                  <p className="text-sm text-luxury-cream font-light leading-relaxed">
                    1042 Madison Avenue, <br />
                    Upper East Side, New York, NY 10075
                  </p>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex gap-6 items-start">
                <div className="w-10 h-10 border border-luxury-gold/20 flex items-center justify-center text-luxury-gold rounded-full flex-shrink-0 mt-1">
                  <FiClock size={18} />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-[0.2em] text-luxury-cream/40 mb-1.5 font-medium">Opening Hours</h4>
                  <div className="text-sm text-luxury-cream font-light space-y-1">
                    <p className="flex justify-between w-64">
                      <span>Tuesday – Thursday:</span>
                      <span className="text-luxury-bronze">17:00 – 23:00</span>
                    </p>
                    <p className="flex justify-between w-64">
                      <span>Friday – Saturday:</span>
                      <span className="text-luxury-bronze">17:00 – 00:00</span>
                    </p>
                    <p className="flex justify-between w-64">
                      <span>Sunday – Monday:</span>
                      <span className="text-luxury-cream/30 italic">Closed</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct Inquiries */}
              <div className="flex gap-6 items-start">
                <div className="w-10 h-10 border border-luxury-gold/20 flex items-center justify-center text-luxury-gold rounded-full flex-shrink-0 mt-1">
                  <FiPhone size={18} />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-[0.2em] text-luxury-cream/40 mb-1.5 font-medium">General Inquiries</h4>
                  <p className="text-sm text-luxury-cream font-light mb-1">
                    Phone: <a href="tel:+12125558833" className="hover:text-luxury-gold transition-colors font-medium">+1 (212) 555-8833</a>
                  </p>
                  <p className="text-sm text-luxury-cream font-light">
                    Email: <a href="mailto:relations@etoile-doree.com" className="hover:text-luxury-gold transition-colors font-medium">relations@etoile-doree.com</a>
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Custom Stylized Dark Map */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              onMouseEnter={() => setHoverMap(true)}
              onMouseLeave={() => setHoverMap(false)}
              className="w-full h-[400px] glass-card relative overflow-hidden flex flex-col justify-between p-6 select-none cursor-crosshair group"
            >
              {/* Radar Grid Lines Overlay */}
              <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
              <div className="absolute inset-0 opacity-10 bg-linear-to-r from-luxury-gold via-transparent to-transparent pointer-events-none" />
              
              {/* Fake Street Grids (SVG style) */}
              <svg className="absolute inset-0 w-full h-full opacity-[0.06] stroke-luxury-cream stroke-1 pointer-events-none">
                <line x1="0" y1="80" x2="100%" y2="80" />
                <line x1="0" y1="160" x2="100%" y2="160" />
                <line x1="0" y1="240" x2="100%" y2="240" />
                <line x1="0" y1="320" x2="100%" y2="320" />
                
                <line x1="120" y1="0" x2="120" y2="100%" />
                <line x1="240" y1="0" x2="240" y2="100%" />
                <line x1="360" y1="0" x2="360" y2="100%" />
                <line x1="480" y1="0" x2="480" y2="100%" />
              </svg>

              {/* Central Park / Manhattan Mock Vector Map */}
              <div className="absolute top-[120px] left-[60px] right-[60px] h-[160px] bg-luxury-cream/2 border border-luxury-gold/5 flex items-center justify-center rounded-sm">
                <span className="text-[10px] uppercase tracking-[0.4em] text-luxury-cream/15 font-light">Central Park West</span>
              </div>

              {/* Top Details */}
              <div className="relative z-10 flex justify-between items-start">
                <div className="text-[10px] font-mono tracking-widest text-luxury-gold/50">
                  SYS: NY_EAST_SIDE_GRID
                </div>
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-luxury-cream/50">Coordinates</div>
                  <div className="text-[11px] font-mono text-luxury-cream/80">40.7725° N, 73.9642° W</div>
                </div>
              </div>

              {/* Central Marker */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
                {/* Ping ring animation */}
                <span className="relative flex h-8 w-8 items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-luxury-gold/20 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-luxury-gold border border-luxury-black"></span>
                </span>
                
                {/* Popover */}
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: hoverMap ? 1 : 0.85, y: 0 }}
                  className="bg-luxury-black border border-luxury-gold/30 px-3 py-1.5 rounded-sm shadow-2xl mt-2 text-center whitespace-nowrap backdrop-blur-md"
                >
                  <div className="text-[10px] uppercase tracking-[0.15em] font-medium text-luxury-gold">L'Étoile Dorée</div>
                  <div className="text-[9px] text-luxury-cream/50 font-light mt-0.5">1042 Madison Ave</div>
                </motion.div>
              </div>

              {/* Bottom Instructions / Info */}
              <div className="relative z-10 flex justify-between items-end">
                <div className="text-[10px] uppercase tracking-[0.2em] text-luxury-cream/30">
                  © MOCK RADAR LOCATOR
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-luxury-gold group-hover:underline underline-offset-4 cursor-pointer font-light">
                    Get Driving Directions →
                  </span>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
