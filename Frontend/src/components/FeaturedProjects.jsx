import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Zap, ShieldCheck, Ship, ArrowUpRight } from 'lucide-react';

const FeaturedProjects = () => {
  const luxuryEase = [0.22, 1, 0.36, 1];

  const projects = [
    {
      title: "EMAAR HEIGHTS",
      tagline: "Tailored for family luxury",
      desc: "4-5 Bedrooms residences for generations to come.",
      price: "AED 6,000,000",
      img: "/images/image2.jpeg", 
      icon: <ShieldCheck size={20} />
    },
    {
      title: "MERCEDES BENZ",
      subtitle: "BINGHATTI CITY",
      tagline: "The soul of an icon.",
      desc: "Engineered architectural excellence.",
      price: "AED 1,350,000",
      img: "https://images.unsplash.com/photo-1592309905620-e5b59f6dcb98?q=80&w=687&auto=format&fit=crop",
      icon: <Zap size={20} />
    },
    {
      title: "DAMAC ISLANDS 2",
      tagline: "The Blueprint of Paradise",
      desc: "Dubai's newest master-planned luxury retreat.",
      price: "AED 2,900,000",
      img: "/images/image3.jpeg",
      icon: <Ship size={20} />
    }
  ];

  return (
    <section className="bg-white py-15 px-6 overflow-hidden selection:bg-amber-100">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: luxuryEase }}
          className="mb-24 text-center md:text-left"
        >
          <div className="flex items-center justify-center md:justify-start gap-6 mb-8">
            <span className="text-[11px] font-bold tracking-[0.6em] text-slate-400 uppercase">
              Exclusive Portfolio
            </span>
            <div className="h-px w-20 bg-slate-200 hidden md:block"></div>
          </div>
          <h2 className="text-5xl md:text-8xl font-serif text-slate-900 leading-none tracking-tighter mb-8">
            Our <span className="italic text-slate-400">Work</span>
          </h2>
        </motion.div>

        {/* 3D Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {projects.map((project, idx) => (
            <ProjectCard key={idx} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({ project, index }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  // Smooth 3D tilt rotation
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative group h-[600px] w-full cursor-pointer"
    >
      <div 
        style={{ transform: "translateZ(75px)", transformStyle: "preserve-3d" }}
        className="absolute inset-0 rounded-2xl bg-slate-900 overflow-hidden shadow-2xl"
      >
        {/* Full Color Image with Zoom Effect */}
        <motion.img
          src={project.img}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000 ease-out"
        />
        
        {/* Subtle Depth Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />

        {/* Content Layer */}
        <div 
          style={{ transform: "translateZ(50px)" }}
          className="absolute inset-0 p-10 flex flex-col justify-end"
        >
          <div className="mb-4 flex items-center gap-3">
             <div className="w-10 h-10 rounded-full bg-amber-600 flex items-center justify-center text-white shadow-xl">
                {project.icon}
             </div>
             <span className="text-[10px] font-black tracking-[0.3em] text-amber-500 uppercase">
               {project.subtitle || "Premium Collection"}
             </span>
          </div>

          <h3 className="text-4xl font-serif text-white mb-2 leading-none">
            {project.title}
          </h3>
          <p className="text-slate-200 text-sm font-light mb-8 italic opacity-90">
            "{project.tagline}"
          </p>

          <div className="pt-6 border-t border-white/20 flex justify-between items-end">
            <div>
              <p className="text-[9px] uppercase tracking-widest text-slate-400 mb-1 font-bold">Ownership starts at</p>
              <p className="text-2xl font-serif text-white">{project.price}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Glow Shadow */}
      <div 
        style={{ transform: "translateZ(-30px)" }}
        className="absolute inset-8 rounded-2xl bg-amber-900/30 blur-3xl group-hover:bg-amber-600/20 transition-all duration-700"
      />
    </motion.div>
  );
};

export default FeaturedProjects;