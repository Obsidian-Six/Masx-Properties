import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ChevronDown, Clock, Plane, Building2, ShoppingBag } from 'lucide-react';

const Map = () => {
  // Masx Properties Strategic Location
  const locationName = "Masx Properties, Business Bay, Dubai";
  
  const connectivity = [
    { site: "Burj Khalifa", time: "05 Mins", icon: <Building2 size={16} /> },
    { site: "Dubai Mall", time: "07 Mins", icon: <ShoppingBag size={16} /> },
    { site: "DIFC", time: "10 Mins", icon: <Clock size={16} /> },
    { site: "Dubai Int. Airport", time: "15 Mins", icon: <Plane size={16} /> },
  ];

  return (
    <section className="bg-white py-20 font-sans overflow-hidden">
      {/* Upper Heading and Text Section */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="text-[10px] font-bold tracking-[0.4em] text-amber-600 uppercase whitespace-nowrap">
              Prime Location. Seamless Connectivity.
            </span>
            <div className="h-px w-24 bg-amber-200"></div>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-serif text-slate-900 mb-8 leading-tight">
            At the Center <br /> <span className="italic font-light text-slate-400 text-3xl md:text-5xl">of the Global Hub</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-end">
            <p className="text-slate-500 text-[16px] leading-relaxed max-w-xl">
              Strategically located in Business Bay, Masx Properties offers residents effortless access to the city’s commercial powerhouses and leisure destinations. Experience a life where the pulse of Downtown is your constant neighbor.
            </p>

            {/* Quick Connectivity Grid */}
            <div className="grid grid-cols-2 gap-4">
              {connectivity.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-slate-50 p-4 border border-slate-100 group hover:border-amber-200 transition-colors">
                  <div className="text-amber-600 bg-white p-2 shadow-sm rounded-sm group-hover:bg-amber-600 group-hover:text-white transition-all">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{item.site}</p>
                    <p className="text-sm font-bold text-slate-800 tracking-tight">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Map Container */}
      <div className="relative w-full h-[600px] bg-slate-100 group">
        {/* Placeholder for real Google Map - using a premium dark/grayscale filter */}
        <iframe
          title="Masx Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14441.766723225672!2d55.26786845!3d25.188319!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f68310c37553f%3A0xc3f9202a00000000!2sBusiness%20Bay%20-%20Dubai!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
          className="w-full h-full border-0 grayscale-[0.8] contrast-[1.1] brightness-[0.9] opacity-80"
          allowFullScreen=""
          loading="lazy"
        ></iframe>

        {/* UI Overlays */}
      

        {/* Map Marker Tooltip */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, type: 'spring' }}
            className="relative flex flex-col items-center"
          >
            {/* Tooltip Content */}
            <div className="bg-white px-6 py-4 shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-slate-100 rounded-sm mb-4 flex items-center gap-4">
              <div className="h-10 w-10 bg-amber-600 flex items-center justify-center text-white">
                <MapPin size={20} />
              </div>
              <div>
                <span className="text-[10px] font-bold text-amber-600 tracking-[0.2em] uppercase block">
                  Masx Properties
                </span>
                <span className="text-[13px] font-bold text-slate-800 tracking-tight whitespace-nowrap">
                  Dubai’s Most Prestigious Hub
                </span>
              </div>
            </div>
            
            {/* The Dot Marker */}
            <div className="relative flex items-center justify-center">
              <div className="w-5 h-5 bg-amber-600 rounded-full border-4 border-white shadow-lg z-20"></div>
              {/* Luxury Pulse Effect */}
              <div className="absolute w-16 h-16 bg-amber-600/30 rounded-full animate-ping z-10"></div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white via-white/40 to-transparent pointer-events-none"></div>
      </div>
    </section>
  );
};

export default Map;