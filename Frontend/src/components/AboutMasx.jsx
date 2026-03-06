import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ContactPopup from './ContactPopup';

const AboutMasx = () => {
    const [isFormOpen, setIsFormOpen] = useState(false);

    const luxuryEase = [0.22, 1, 0.36, 1];

    // Responsive Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: luxuryEase }
        }
    };

    const services = [
        { title: "Off-Plan & Resale", desc: "Expertly managing developer sales and individual resale to maximize asset value.", icon: "01" },
        { title: "Property Management", desc: "Handling tenant relations and maintenance for zero-stress ownership.", icon: "02" },
        { title: "Investment Strategy", desc: "Bridging the gap between ambitious investors and high-yield Dubai developments.", icon: "03" }
    ];

    const reviews = [
        { text: "My house sold quickly and easily with MASX because of their professional service.", author: "Usman Ali" },
        { text: "Their team provided honest advice and helped me find the best investment.", author: "Bilal Hussain" },
        { text: "MASX made my first home purchase smooth and reliable, guiding me with professionalism.", author: "Ahmed Raza" },
        { text: "I haven't had to take a tenant call in two years. Rental yield has never been higher.", author: "David K." }
    ];

    return (
        <div className="bg-slate-50 font-sans selection:bg-amber-100 overflow-x-hidden">

            {/* SECTION: ABOUT & VISION */}
            <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 lg:py-32">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="space-y-6 md:space-y-8 order-2 lg:order-1"
                    >
                        <motion.div variants={fadeInUp}>
                            <span className="text-amber-600 font-bold tracking-[0.3em] md:tracking-[0.4em] text-[10px] uppercase">About MASX</span>
                            <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif text-slate-900 mt-4 leading-tight">
                                Connecting Ambition <br className="hidden sm:block" />With <span className="italic text-slate-400">Iconic Reality</span>
                            </h2>
                        </motion.div>

                        <motion.p variants={fadeInUp} className="text-base md:text-lg text-slate-600 font-light leading-relaxed">
                            We connect ambitious buyers and investors with Dubai's most iconic developments—where world-class architecture meets high-yield returns.
                        </motion.p>

                        <motion.div variants={fadeInUp} className="p-6 md:p-8 bg-white border-l-4 border-amber-500 shadow-sm">
                            <h4 className="text-[11px] font-bold uppercase tracking-widest text-slate-900 mb-2">Our Vision</h4>
                            <p className="text-slate-500 italic font-light text-sm md:text-base leading-relaxed">
                                "To lead Dubai's real estate evolution by putting people and innovation first... turning every investment into a lasting legacy."
                            </p>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, ease: luxuryEase }}
                        className="relative aspect-[4/3] lg:aspect-video rounded-xl overflow-hidden shadow-2xl order-1 lg:order-2"
                    >
                        <img
                            src="/images/image6.jpeg"
                            alt="Dubai Skyline"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-slate-900/10" />
                    </motion.div>
                </div>
            </section>

            {/* SECTION: SERVICES BENTO GRID */}
            <section className="bg-slate-900 py-16 md:py-24 lg:py-32 text-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="mb-12 md:mb-16 text-center lg:text-left">
                        <span className="text-amber-500 font-bold tracking-[0.4em] text-[10px] uppercase">Our Expertise</span>
                        <h2 className="text-3xl md:text-4xl font-serif mt-4">Simplified Excellence</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {services.map((service, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{ y: -8 }}
                                className="group p-8 md:p-10 bg-slate-800/40 border border-slate-700 hover:border-amber-500/50 transition-all duration-500"
                            >
                                <span className="text-4xl md:text-5xl font-serif text-slate-700 group-hover:text-amber-500/30 transition-colors block mb-6">{service.icon}</span>
                                <h3 className="text-lg md:text-xl font-serif mb-4">{service.title}</h3>
                                <p className="text-slate-400 font-light text-xs md:text-sm leading-relaxed">{service.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TESTIMONIALS SECTION */}
            <section className="py-16 md:py-24 lg:py-32 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-center mb-12 md:mb-20"
                    >
                        <span className="text-amber-600 text-[10px] font-bold uppercase tracking-[0.3em] block mb-4">Reviews</span>
                        <h2 className="text-3xl md:text-5xl font-serif text-slate-900">Investor Feedback</h2>
                    </motion.div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    >
                        {reviews.map((review, idx) => (
                            <motion.div
                                key={idx}
                                variants={fadeInUp}
                                // --- ADDED HOVER PROPERTIES ---
                                whileHover={{
                                    y: -8,
                                    scale: 1.02,
                                    borderColor: "rgba(245, 158, 11, 0.3)", // amber-500 with low opacity
                                    boxShadow: "0 20px 40px -15px rgba(0, 0, 0, 0.05)"
                                }}
                                transition={{
                                    duration: 0.4,
                                    ease: [0.22, 1, 0.36, 1] // Matches your luxuryEase
                                }}
                                // ------------------------------
                                className="p-8 md:p-10 bg-slate-50 border border-slate-100 rounded-sm relative cursor-default transition-colors duration-300"
                            >
                                <p className="text-slate-600 text-sm md:text-base italic mb-6 leading-relaxed">
                                    "{review.text}"
                                </p>
                                <div className="flex items-center gap-3">
                                    {/* We can also animate the line on hover using a variant or child selector */}
                                    <motion.div
                                        initial={{ width: 24 }}
                                        whileHover={{ width: 40 }}
                                        className="h-px bg-amber-500"
                                    />
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-900">
                                        {review.author}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* FINAL CTA SECTION */}
            <section className="py-20 md:py-28 bg-amber-600 text-center text-white relative overflow-hidden">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="relative z-10 px-6"
                >
                    <h2 className="text-3xl md:text-5xl font-serif mb-8 leading-tight">Ready to grow your wealth?</h2>
                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsFormOpen(true)}
                        className="w-full sm:w-auto px-10 py-5 bg-slate-900 hover:bg-white hover:text-slate-900 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] transition-all rounded-full shadow-2xl"
                    >
                        Secure Your Future Today
                    </motion.button>
                </motion.div>
                {/* Responsive Watermark */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                /* Size: Larger on mobile (25vw), standard on desktop (20vw) */
                text-[25vw] lg:text-[20vw] 
                /* Width: Added tracking-widest for that 'wide' look */
                tracking-widest sm:tracking-[0.2em]
                font-serif 
                /* Color: Lowered opacity to 10% (white/10) for a subtle look */
                text-white/10 
                select-none pointer-events-none whitespace-nowrap z-0">
                    Legacy
                </div>
            </section>

            {/* CONTACT POPUP LOGIC */}
            <AnimatePresence mode="wait">
                {isFormOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm"
                        onClick={() => setIsFormOpen(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="w-full max-w-lg max-h-[90vh] overflow-y-auto"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <ContactPopup onClose={() => setIsFormOpen(false)} />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AboutMasx;