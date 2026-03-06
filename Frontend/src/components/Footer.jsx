import React from 'react';
import { motion } from 'framer-motion';
import { IoMailOutline, IoCallOutline, IoShieldCheckmarkOutline } from 'react-icons/io5';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    return (
        <footer className="relative bg-[#050505] text-white pt-20 pb-10 px-6 overflow-hidden font-sans border-t border-white/5">
            {/* Background Accent Glow */}
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#b08d57] opacity-[0.03] blur-[120px] pointer-events-none" />

            <motion.div
                className="max-w-7xl mx-auto relative z-10"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                {/* --- TOP SECTION: LOGO & CONTACTS --- */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-start">
                    {/* Brand Identity */}
                    <motion.div variants={itemVariants} className="space-y-6">
                        <div className="flex items-center gap-6">
                            <img 
                                src="/Masx_logo.png" 
                                alt="Masx Properties" 
                                className="h-14 w-auto object-contain brightness-110"
                            />
                            <div className="h-10 w-[1px] bg-gradient-to-b from-transparent via-gray-700 to-transparent" />
                            <span className="text-[10px] sm:text-xs tracking-[0.4em] uppercase text-gray-400 font-light leading-tight">
                                Dubai Luxury<br/>Real Estate
                            </span>
                        </div>
                    </motion.div>

                    {/* Quick Contacts Grid */}
                    <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#b08d57] font-bold">Inquiries</h4>
                            <a href="mailto:info@masxproperties.com" className="flex items-center gap-3 group text-gray-300 hover:text-white transition-colors">
                                <IoMailOutline className="text-xl group-hover:scale-110 transition-transform" />
                                <span className="text-sm font-light">Info@masxproperties.com</span>
                            </a>
                            <a href="tel:+971558359912" className="flex items-center gap-3 group text-gray-300 hover:text-white transition-colors">
                                <IoCallOutline className="text-xl group-hover:scale-110 transition-transform" />
                                <span className="text-sm font-light">+971 55 835 9912</span>
                            </a>
                        </div>
                        <div className="space-y-4">
                            <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#b08d57] font-bold">Legal & Privacy</h4>
                            <a href="/privacy-policy" className="flex items-center gap-3 group text-gray-300 hover:text-white transition-colors">
                                <IoShieldCheckmarkOutline className="text-xl group-hover:scale-110 transition-transform" />
                                <span className="text-sm font-light underline underline-offset-4 decoration-gray-700 hover:decoration-[#b08d57]">Privacy Policy</span>
                            </a>
                        </div>
                    </motion.div>
                </div>

                {/* --- MIDDLE SECTION: DISCLAIMER --- */}
                <motion.div
                    variants={itemVariants}
                    className="py-8 border-t border-white/5"
                >
                    <div className="flex flex-col space-y-4">
                        <h5 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">Disclaimer & Legal Notice</h5>
                        <p className="text-[11px] text-gray-400 leading-relaxed font-light max-w-5xl text-justify md:text-left">
                            The information on this website is provided for general informational purposes only and does not constitute professional advice, 
                            a contractual offer, or a guarantee of results. Masx Properties makes no representations or warranties regarding the accuracy, 
                            completeness, or suitability of the content, services, or listings presented. Your use of this website is subject to our 
                            Terms & Conditions and Privacy Policy. All services are subject to applicable Dubai Land Department (DLD) laws and regulations.
                        </p>
                    </div>
                </motion.div>

                {/* --- BOTTOM SECTION: COPYRIGHT --- */}
                <motion.div 
                    variants={itemVariants}
                    className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4"
                >
                    <span className="text-[10px] text-gray-500 tracking-wider font-medium">
                        © {currentYear} ALL RIGHTS RESERVED. MASX PROPERTIES.
                    </span>
                    
                </motion.div>
            </motion.div>
        </footer>
    );
};

export default Footer;