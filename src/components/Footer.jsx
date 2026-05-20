import React from 'react';
import { FaInstagram, FaFacebookF, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const links = [
    { label: 'Our Story', target: '#story' },
    { label: 'Signature Dishes', target: '#signature' },
    { label: 'Tasting Menu', target: '#chef' },
    { label: 'Reservations', target: '#reservation' },
    { label: 'Gallery', target: '#gallery' },
    { label: 'Contact', target: '#contact' },
  ];

  return (
    <footer className="relative bg-luxury-black text-luxury-cream/70 border-t border-luxury-gold/5 py-16 md:py-24 overflow-hidden">
      
      {/* Background glowing circle */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-luxury-gold/2 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          
          {/* Column 1: Logo & About */}
          <div className="md:col-span-2">
            <a 
              href="#"
              onClick={handleScrollToTop}
              className="text-2xl font-serif text-luxury-gold uppercase tracking-[0.25em] font-light block mb-6 hover:opacity-85 transition-opacity"
            >
              L'Étoile Dorée
            </a>
            <p className="text-xs md:text-sm text-luxury-cream/50 max-w-sm leading-relaxed font-light mb-8">
              A cinematic fine dining experience fusing classic French fundamentals with modern creative plating. Centered on luxury, taste, and sensory connection.
            </p>
            {/* Socials */}
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full border border-luxury-cream/10 flex items-center justify-center text-luxury-cream hover:border-luxury-gold hover:text-luxury-gold transition-colors duration-300">
                <FaInstagram size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-luxury-cream/10 flex items-center justify-center text-luxury-cream hover:border-luxury-gold hover:text-luxury-gold transition-colors duration-300">
                <FaFacebookF size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-luxury-cream/10 flex items-center justify-center text-luxury-cream hover:border-luxury-gold hover:text-luxury-gold transition-colors duration-300">
                <FaTwitter size={14} />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] text-luxury-gold font-medium mb-6">Directory</h4>
            <ul className="space-y-3.5 text-xs">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.target}
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.querySelector(link.target);
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hover:text-luxury-gold transition-colors duration-300 font-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Legal & Policy */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] text-luxury-gold font-medium mb-6">Policies</h4>
            <ul className="space-y-3.5 text-xs text-luxury-cream/50 font-light">
              <li><a href="#" className="hover:text-luxury-gold transition-colors duration-300">Cancellation Policy</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors duration-300">Dress Code Details</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors duration-300">Privacy & Terms</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors duration-300">Accessibility</a></li>
            </ul>
          </div>

        </div>

        {/* Divider line */}
        <div className="h-[1px] w-full bg-luxury-cream/5 mb-8" />

        {/* Bottom Metadata */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-luxury-cream/35 font-light">
          <p>© {new Date().getFullYear()} L'Étoile Dorée. All rights reserved.</p>
          <div className="flex gap-6">
            <span>Designed in Paris</span>
            <span>Made in NYC</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
