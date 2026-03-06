import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone } from 'lucide-react';
import ContactPopup from './ContactPopup';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [showButton, setShowButton] = useState(false); // State to handle the 7s delay

  const slides = [
    {
      url: '/images/image3.jpeg',
      overline: 'Dubai Luxury Redefined',
      title: 'Iconic Residences',
      subtitle: 'Experience a new benchmark of elegance in the heart of Business Bay.',
    },
    {
      url: '/images/image1.jpeg',
      overline: 'Investment Excellence',
      title: 'Smart Capital',
      subtitle: 'High rental yields and strong appreciation in the world’s most resilient market.',
    },
    {
      url: '/images/image2.jpeg',
      overline: 'The Pinnacle of Privacy',
      title: 'Sky Penthouses',
      subtitle: 'Breathtaking Burj Khalifa views met with bespoke smart-living features.',
    }
  ];

  // Timer for Background Slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // NEW: Timer to show the button after 7 seconds
  useEffect(() => {
    const buttonTimer = setTimeout(() => {
      setShowButton(true);
    }, 5000); 
    return () => clearTimeout(buttonTimer);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background Crossfade System */}
      {slides.map((slide, index) => (
        <motion.div
          key={index}
          initial={false}
          animate={{
            opacity: index === currentSlide ? 1 : 0,
            scale: index === currentSlide ? 1 : 1.05
          }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          <img
            src={slide.url}
            alt={slide.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent z-10" />
        </motion.div>
      ))}

      {/* Main Content Area */}
      <div className="absolute inset-0 z-20 flex flex-col items-start justify-center px-6 md:px-24 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div key={currentSlide} className="pointer-events-auto">
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-amber-500 text-[10px] md:text-xs font-bold tracking-[0.5em] uppercase mb-4 block"
            >
              {slides[currentSlide].overline}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-5xl md:text-[8rem] font-serif text-white mb-6 leading-[1.1] md:leading-none tracking-tighter"
            >
              {slides[currentSlide].title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-white/80 text-base md:text-xl mb-10 max-w-lg font-light leading-relaxed"
            >
              {slides[currentSlide].subtitle}
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* FLOATING CALL TO ACTION BUTTON - Hidden for 7 seconds */}
      <AnimatePresence>
        {showButton && (
          <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50">
            <motion.button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsPopupOpen(true);
              }}
              // Entrance animation after 7s delay
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ 
                opacity: 1, 
                y: 0, 
                scale: 1,
                // Gentle continuous pulse after it appears
                transition: { 
                  y: { type: "spring", stiffness: 100 },
                  opacity: { duration: 0.5 }
                }
              }}
              whileHover={{ scale: 1.05, backgroundColor: '#000000', color: '#ffffff' }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center gap-3 whitespace-nowrap bg-white text-black font-black uppercase tracking-[0.2em] text-[11px] px-10 py-5 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white group transition-colors pointer-events-auto"
            >
              <Phone
                size={16}
                className="fill-black group-hover:fill-white transition-colors"
              />
              <span>Book A Call</span>
              
              {/* Subtle glow effect */}
              <motion.div 
                className="absolute inset-0 rounded-full bg-white/20 -z-10"
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </motion.button>
          </div>
        )}
      </AnimatePresence>

      {/* POPUP RENDERER */}
      <AnimatePresence>
        {isPopupOpen && (
          <ContactPopup key="modal" onClose={() => setIsPopupOpen(false)} />
        )}
      </AnimatePresence>

      {/* SIDE NAVIGATION */}
      <div className="hidden md:flex absolute right-12 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className="group flex items-center justify-end gap-4"
          >
            <span className={`text-[10px] font-bold tracking-widest transition-all duration-500 ${index === currentSlide ? 'text-amber-500 opacity-100' : 'text-white/40 opacity-0 group-hover:opacity-100'}`}>
              0{index + 1}
            </span>
            <div className={`h-[1px] transition-all duration-700 ${index === currentSlide ? 'w-16 bg-amber-500' : 'w-6 bg-white/40 group-hover:w-10'}`} />
          </button>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10 z-40">
        <motion.div
          key={currentSlide}
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 6, ease: "linear" }}
          className="h-full bg-amber-500"
        />
      </div>
    </div>
  );
};

export default Home;