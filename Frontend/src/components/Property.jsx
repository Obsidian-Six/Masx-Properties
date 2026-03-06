import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ContactPopup from './ContactPopup';
const m = motion.div;
console.log(m);

const PropertyDetails = () => {
  // 1. Setup State for the Popup
  const [isFormOpen, setIsFormOpen] = useState(false);

  const luxuryEase = [0.22, 1, 0.36, 1];

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: luxuryEase }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  const imageReveal = {
    hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
    visible: { 
      clipPath: 'inset(0% 0% 0% 0%)', 
      transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } 
    }
  };

  return (
    <div className="bg-white overflow-hidden selection:bg-amber-200 selection:text-amber-900">
      
      {/* SECTION 1: HERO VISION */}
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-16 lg:pt-24 lg:pb-20 font-sans relative">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          <div className="lg:col-span-7">
            <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-6">
              <span className="text-[10px] uppercase tracking-[0.5em] text-amber-700 font-black">
                The Pinnacle of Real Estate
              </span>
              <div className="h-[1px] w-16 bg-amber-200"></div>
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-serif text-slate-900 mb-6 tracking-tighter leading-[0.9]">
              Luxury Living <br />
              <span className="text-amber-600 italic">Redefined.</span>
            </motion.h1>

            <motion.div variants={fadeInUp} className="space-y-4">
              <p className="text-[18px] md:text-[20px] text-slate-700 leading-relaxed font-light max-w-2xl border-l-2 border-amber-100 pl-6">
                Discover Iconic Residences with Masx Properties. Experience a new benchmark of elegance, comfort, and modern architecture in the heart of Dubai.
              </p>
            </motion.div>
          </div>

          <motion.div variants={imageReveal} className="hidden lg:block lg:col-span-5 relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-xl">
              <motion.img
                initial={{ scale: 1.2 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 1.5, ease: luxuryEase }}
                src="/images/image9.jpeg"
                alt="Dubai Luxury Living"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* SECTION 2: AMENITY SPOTLIGHT */}
      <section className="bg-slate-900 py-16 lg:py-24 text-white relative">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ clipPath: 'inset(0 100% 0 0)' }}
            whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: luxuryEase }}
            className="lg:col-span-6 order-2 lg:order-1 relative"
          >
            <div className="relative group overflow-hidden">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 1.5, ease: luxuryEase }}
                src="/images/image10.jpeg"
                alt="Interior Excellence"
                className="relative z-10 w-full aspect-video lg:aspect-square object-cover"
              />
              <div className="absolute -inset-4 bg-amber-600/10 blur-3xl rounded-full opacity-30"></div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="lg:col-span-6 order-1 lg:order-2"
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-8 bg-amber-500"></div>
              <span className="text-[10px] tracking-[0.4em] uppercase text-amber-500 font-bold">Unrivaled Quality</span>
            </motion.div>

            <motion.h3 variants={fadeInUp} className="text-4xl md:text-6xl font-serif mb-6 leading-tight tracking-tight">
              Elegance In <br /><span className="text-amber-500 italic">Every Detail</span>
            </motion.h3>

            <motion.p variants={fadeInUp} className="text-lg text-slate-400 font-light mb-8 leading-relaxed max-w-xl">
              Our residences are architectural statements. We ensure your sanctuary is a blend of high-tech living and absolute privacy.
            </motion.p>

            <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-y-6 gap-x-8">
              {["Infinity Pools", "Wellness Centers", "Smart Automation", "24/7 Concierge"].map((feature, idx) => (
                <motion.div key={idx} whileHover={{ x: 5 }} className="flex items-center gap-4 group cursor-pointer">
                  <div className="h-px w-4 bg-amber-600 group-hover:w-8 transition-all duration-500"></div>
                  <span className="text-[11px] font-bold tracking-[0.1em] uppercase text-slate-300 group-hover:text-amber-500 transition-colors">
                    {feature}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3: INVESTMENT INTELLIGENCE */}
      <section className="py-16 lg:py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.span variants={fadeInUp} className="text-[10px] font-black tracking-[0.5em] text-amber-600 uppercase mb-4 block">
              Global Investment Hub
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-5xl md:text-7xl font-serif text-slate-950 mb-6 tracking-tighter leading-none">
              Secure Your <span className="italic font-light text-slate-400">Future</span>
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-y border-slate-100">
            {[
              { label: "1 to 4 Bed Residences", detail: "Signature Collection" },
              { label: "6 Bed Sky Penthouse", detail: "The Pinnacle" },
              { label: "Starting AED 2.7 MN", detail: "Exclusive Entry" }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: luxuryEase }}
                className="group p-10 lg:p-16 border-x border-transparent hover:border-slate-100 transition-all duration-500"
              >
                <h4 className="text-[9px] font-bold tracking-[0.3em] text-amber-600 uppercase mb-4">{item.detail}</h4>
                <p className="text-2xl font-serif text-slate-800 leading-tight group-hover:text-amber-600 transition-colors">
                  {item.label}
                </p>
                <div className="mt-8 h-px w-6 bg-amber-200 group-hover:w-full group-hover:bg-amber-600 transition-all duration-700"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: FOOTER CTA */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="py-16 bg-amber-50/30 text-center relative overflow-hidden"
      >
        <div className="relative z-10">
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="text-3xl md:text-5xl font-serif mb-8 text-slate-900"
          >
            Ready to step into the <br /><span className="italic">extraordinary?</span>
          </motion.h2>
          
          {/* 2. Added onClick trigger */}
          <motion.button
            onClick={() => setIsFormOpen(true)}
            whileHover={{ scale: 1.05, backgroundColor: '#000' }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-5 bg-slate-900 text-white text-[11px] font-bold uppercase tracking-[0.4em] transition-all shadow-xl"
          >
            Enquire Privately
          </motion.button>
        </div>
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-serif text-slate-900/[0.05] select-none pointer-events-none">
          Masx
        </div>
      </motion.section>

      {/* 3. Popup Overlay Logic */}
      <AnimatePresence>
        {isFormOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setIsFormOpen(false)} // Close on clicking overlay
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.4, ease: luxuryEase }}
              className="relative w-full max-w-lg"
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside form
            >
              {/* Replace this with your actual component */}
              <div className="bg-white p-8 rounded-sm shadow-2xl relative">
                <button 
                  onClick={() => setIsFormOpen(false)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 transition-colors"
                >
                  ✕
                </button>
                <ContactPopup onClose={() => setIsFormOpen(false)} />
                <p className="text-center text-slate-500 italic">Your contact form goes here...</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PropertyDetails;