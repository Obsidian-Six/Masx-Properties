import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Camera, Layout } from 'lucide-react';

const Gallery = () => {
  const [leftIndex, setLeftIndex] = useState(0);
  const [rightIndex, setRightIndex] = useState(0);

  const architectureImages = [
    { 
      url: "/images/image4.jpeg", 
      title: "Iconic Business Bay Skyline",
      desc: "Commanding views of the Burj Khalifa and Dubai Canal. A prestigious address situated at the nexus of the city's commercial hubs." 
    },
    { 
      url: "/images/image1.jpeg", 
      title: "Contemporary Architecture",
      desc: "A masterclass in modern geometry. Floor-to-ceiling glass facades designed to flood your living space with vibrant energy." 
    },
    { 
      url: "/images/image5.jpeg", 
      title: "Unrivaled Investment Value",
      desc: "Capitalizing on Dubai's resilient growth. Assets offering high rental yields and long-term capital appreciation." 
    },
    { 
      url: "/images/image7.jpeg", 
      title: "The Golden Visa Gateway",
      desc: "Secure your legacy in the UAE. Our residences meet the premium criteria for Golden Visa eligibility." 
    }
  ];

  const lifestyleImages = [
    { 
      url: "/images/image6.jpeg", 
      title: "Infinity Pool & Wellness Deck",
      desc: "An aquatic sanctuary suspended above the city. Rejuvenate in a space where wellness meets world-class leisure." 
    },
    { 
      url: "/images/image3.jpeg", 
      title: "Bespoke Residential Interiors",
      desc: "Crafted with premium finishes and smart-living automation. Spacious layouts designed for modern family living." 
    },
    { 
      url: "/images/image8.jpeg", 
      title: "The 24/7 Concierge Spirit",
      desc: "Experience white-glove service tailored to your schedule. Luxury is always at your doorstep." 
    },
    { 
      url: "/images/image10.jpeg", 
      title: "Curated Community Living",
      desc: "A private ecosystem featuring retail and gardens, offering an exclusive retreat from the dynamic pulse of the city." 
    }
  ];

  const paginate = (dir, side) => {
    if (side === 'left') {
      setLeftIndex((prev) => (prev + dir + architectureImages.length) % architectureImages.length);
    } else {
      setRightIndex((prev) => (prev + dir + lifestyleImages.length) % lifestyleImages.length);
    }
  };

  const slideAnimation = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.4, ease: "easeInOut" }
  };

  return (
    <section className="bg-white py-16 px-6 font-sans overflow-hidden">
      {/* Container narrowed from 7xl to 5xl for a more curated feel on big screens */}
      <div className="max-w-5xl mx-auto">
        
        {/* Header Block - Sized down */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="max-w-xl">
            <h4 className="text-amber-600 text-[10px] font-bold tracking-[0.3em] uppercase mb-2">
              Masx Portfolio
            </h4>
            <h2 className="text-3xl md:text-4xl font-serif text-slate-900 leading-tight">
              Iconic <span className="italic text-slate-400 font-light">Residences</span>
            </h2>
          </div>
          <p className="text-slate-500 text-[13px] max-w-70 leading-relaxed">
            Own your dream residence in one of Dubai’s most prestigious locations where sophistication meets comfort.
          </p>
        </div>

        {/* Grid - Gap reduced and columns narrowed */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20">
          
          {/* Architecture Column */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Camera size={12} className="text-amber-600" />
                <h3 className="text-[10px] font-bold tracking-[0.15em] uppercase text-slate-800">Exterior</h3>
              </div>
              <span className="text-[9px] text-slate-400 font-mono">0{leftIndex + 1} / 04</span>
            </div>
            
            {/* Aspect ratio changed to 3/4 (shorter than 4/5) to take up less vertical space */}
            <div className="relative overflow-hidden aspect-3/4 mb-6 shadow-xl rounded-sm bg-slate-100">
              <AnimatePresence mode="wait">
                <motion.img
                  key={leftIndex}
                  src={architectureImages[leftIndex].url}
                  {...slideAnimation}
                  className="w-full h-full object-cover"
                  alt="Architecture"
                />
              </AnimatePresence>
              
              <div className="absolute bottom-4 right-4 flex gap-1">
                <button onClick={() => paginate(-1, 'left')} className="p-2 bg-white/90 hover:bg-black hover:text-white transition-all backdrop-blur-sm"><ChevronLeft size={16} /></button>
                <button onClick={() => paginate(1, 'left')} className="p-2 bg-white/90 hover:bg-black hover:text-white transition-all backdrop-blur-sm"><ChevronRight size={16} /></button>
              </div>
            </div>

            <div className="px-1">
              <h4 className="text-lg font-serif text-slate-900 mb-2">{architectureImages[leftIndex].title}</h4>
              <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">{architectureImages[leftIndex].desc}</p>
            </div>
          </div>

          {/* Lifestyle Column - Offset reduced from mt-32 to mt-16 */}
          <div className="flex flex-col md:mt-16">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Layout size={12} className="text-amber-600" />
                <h3 className="text-[10px] font-bold tracking-[0.15em] uppercase text-slate-800">Interior</h3>
              </div>
              <span className="text-[9px] text-slate-400 font-mono">0{rightIndex + 1} / 04</span>
            </div>
            
            <div className="relative overflow-hidden aspect-3/4 mb-6 shadow-xl rounded-sm bg-slate-100">
              <AnimatePresence mode="wait">
                <motion.img
                  key={rightIndex}
                  src={lifestyleImages[rightIndex].url}
                  {...slideAnimation}
                  className="w-full h-full object-cover"
                  alt="Lifestyle"
                />
              </AnimatePresence>
              
              <div className="absolute bottom-4 right-4 flex gap-1">
                <button onClick={() => paginate(-1, 'right')} className="p-2 bg-white/90 hover:bg-black hover:text-white transition-all backdrop-blur-sm"><ChevronLeft size={16} /></button>
                <button onClick={() => paginate(1, 'right')} className="p-2 bg-white/90 hover:bg-black hover:text-white transition-all backdrop-blur-sm"><ChevronRight size={16} /></button>
              </div>
            </div>

            <div className="px-1">
              <h4 className="text-lg font-serif text-slate-900 mb-2">{lifestyleImages[rightIndex].title}</h4>
              <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">{lifestyleImages[rightIndex].desc}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-slate-100 flex flex-col items-center">
          <p className="text-slate-400 text-[9px] tracking-[0.3em] uppercase italic">The Masx Standard</p>
        </div>
      </div>
    </section>
  );
};

export default Gallery;