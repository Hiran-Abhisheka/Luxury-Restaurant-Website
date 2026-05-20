import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Reservation() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    area: 'Main Dining Room',
    notes: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [errors, setErrors] = useState({});

  const areas = ['Main Dining Room', 'The Wine Sanctuary', 'The Chef’s Table', 'Terrace Lounge'];
  const times = ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'];

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Full Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email address is invalid';
    }
    if (!formData.phone.trim()) tempErrors.phone = 'Phone number is required';
    if (!formData.date) tempErrors.date = 'Date is required';
    if (!formData.time) tempErrors.time = 'Time is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);

    // Simulate server request
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      const ref = `L-${Math.floor(100000 + Math.random() * 900000)}`;
      setBookingRef(ref);
    }, 2000);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      guests: '2',
      area: 'Main Dining Room',
      notes: ''
    });
    setIsSuccess(false);
    setBookingRef('');
  };

  return (
    <section id="reservation" className="relative py-24 md:py-36 bg-luxury-black/95 overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-luxury-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-luxury-gold/3 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Left Column: Guidelines & Policy */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-xs uppercase tracking-[0.3em] text-luxury-gold font-light block mb-4">
                Exclusive Bookings
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl text-luxury-cream font-light mb-8 leading-tight">
                Secure Your <br />
                <span className="font-serif italic text-luxury-bronze">Dining Experience</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="space-y-6 text-sm text-luxury-cream/70 font-light leading-relaxed"
            >
              <p>
                Due to limited seating capacity and the intricate nature of our tasting menus, we highly recommend booking tables at least two weeks in advance.
              </p>
              
              <div className="p-6 border border-luxury-gold/10 bg-luxury-gray-dark/30 rounded-sm">
                <h4 className="text-xs uppercase tracking-[0.2em] text-luxury-gold font-medium mb-3">Dress Code Guidelines</h4>
                <p className="text-xs text-luxury-cream/60 leading-relaxed font-light">
                  To preserve our premium atmosphere, we enforce a strict elegant-casual dress code. Jackets are recommended for gentlemen. Strictly no sportswear, athletic wear, sandals, or hats are permitted in the main dining salons.
                </p>
              </div>

              <div className="text-xs text-luxury-cream/50 space-y-2">
                <p>• Valet parking service is available at the front entrance.</p>
                <p>• For parties larger than 6 guests, please contact our guest relation sommelier directly at <span className="text-luxury-gold">+1 (212) 555-8833</span>.</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Booking Form */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full max-w-xl glass-card p-8 md:p-10 relative overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Inputs */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name */}
                      <div className="flex flex-col">
                        <label className="text-[10px] uppercase tracking-[0.2em] text-luxury-cream/50 mb-2">Full Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="glass-input px-4 py-3 text-sm focus:border-luxury-gold"
                          placeholder="e.g. Jean Dupont"
                        />
                        {errors.name && <span className="text-[10px] text-red-400 mt-1">{errors.name}</span>}
                      </div>

                      {/* Phone */}
                      <div className="flex flex-col">
                        <label className="text-[10px] uppercase tracking-[0.2em] text-luxury-cream/50 mb-2">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="glass-input px-4 py-3 text-sm"
                          placeholder="e.g. +1 (212) 555-0199"
                        />
                        {errors.phone && <span className="text-[10px] text-red-400 mt-1">{errors.phone}</span>}
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-luxury-cream/50 mb-2">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="glass-input px-4 py-3 text-sm"
                        placeholder="e.g. jean.dupont@email.com"
                      />
                      {errors.email && <span className="text-[10px] text-red-400 mt-1">{errors.email}</span>}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Date */}
                      <div className="flex flex-col">
                        <label className="text-[10px] uppercase tracking-[0.2em] text-luxury-cream/50 mb-2">Select Date</label>
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleInputChange}
                          className="glass-input px-4 py-3 text-sm"
                        />
                        {errors.date && <span className="text-[10px] text-red-400 mt-1">{errors.date}</span>}
                      </div>

                      {/* Time */}
                      <div className="flex flex-col">
                        <label className="text-[10px] uppercase tracking-[0.2em] text-luxury-cream/50 mb-2">Select Time</label>
                        <select
                          name="time"
                          value={formData.time}
                          onChange={handleInputChange}
                          className="glass-input px-4 py-3 text-sm"
                        >
                          <option value="">Choose...</option>
                          {times.map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                        {errors.time && <span className="text-[10px] text-red-400 mt-1">{errors.time}</span>}
                      </div>

                      {/* Guests */}
                      <div className="flex flex-col">
                        <label className="text-[10px] uppercase tracking-[0.2em] text-luxury-cream/50 mb-2">Guests count</label>
                        <select
                          name="guests"
                          value={formData.guests}
                          onChange={handleInputChange}
                          className="glass-input px-4 py-3 text-sm"
                        >
                          {[1, 2, 3, 4, 5, 6].map((num) => (
                            <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                      {/* Area */}
                      <div className="flex flex-col">
                        <label className="text-[10px] uppercase tracking-[0.2em] text-luxury-cream/50 mb-2">Preferred Dining Area</label>
                        <select
                          name="area"
                          value={formData.area}
                          onChange={handleInputChange}
                          className="glass-input px-4 py-3 text-sm"
                        >
                          {areas.map((a) => (
                            <option key={a} value={a}>{a}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Notes */}
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-luxury-cream/50 mb-2">Special Requests & Dietary Notes</label>
                      <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleInputChange}
                        rows="3"
                        className="glass-input px-4 py-3 text-sm resize-none"
                        placeholder="Please detail any food allergies or specific occasions..."
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="shimmer-btn w-full py-4 bg-luxury-gold text-luxury-black font-semibold text-xs uppercase tracking-[0.3em] transition-all hover:bg-luxury-gold-dark flex items-center justify-center"
                    >
                      {isLoading ? (
                        <div className="w-5 h-5 border-2 border-luxury-black border-t-transparent rounded-full animate-spin" />
                      ) : (
                        'Request Table Reservation'
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-10"
                  >
                    <div className="w-16 h-16 rounded-full border border-luxury-gold/50 flex items-center justify-center text-luxury-gold text-2xl mb-6">
                      ✓
                    </div>
                    
                    <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-light mb-2 block">
                      Reservation Requested
                    </span>
                    <h3 className="text-3xl font-serif text-luxury-cream font-light mb-6">
                      We Look Forward to Welcoming You
                    </h3>
                    
                    <div className="w-full max-w-sm border border-luxury-gold/15 bg-luxury-gray-dark/50 p-6 space-y-4 mb-8 text-left rounded-sm">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-luxury-cream/40 uppercase tracking-widest">Reference:</span>
                        <span className="text-luxury-gold font-mono font-medium">{bookingRef}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs border-t border-luxury-cream/5 pt-3">
                        <span className="text-luxury-cream/40 uppercase tracking-widest">Guest:</span>
                        <span className="text-luxury-cream font-light">{formData.name}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs border-t border-luxury-cream/5 pt-3">
                        <span className="text-luxury-cream/40 uppercase tracking-widest">Date & Time:</span>
                        <span className="text-luxury-cream font-light">{formData.date} at {formData.time}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs border-t border-luxury-cream/5 pt-3">
                        <span className="text-luxury-cream/40 uppercase tracking-widest">Party:</span>
                        <span className="text-luxury-cream font-light">{formData.guests} Guests ({formData.area})</span>
                      </div>
                    </div>

                    <p className="text-xs text-luxury-cream/60 leading-relaxed font-light mb-8 max-w-sm">
                      A dining agent will review your request and send a confirmation email with final table placement within 12 hours.
                    </p>

                    <button
                      onClick={resetForm}
                      className="px-6 py-2.5 border border-luxury-gold/30 text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black hover:border-luxury-gold text-xs uppercase tracking-[0.2em] font-light bg-transparent transition-all duration-300"
                    >
                      Book Another Table
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
