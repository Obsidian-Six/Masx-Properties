import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, TrendingUp, Send, ChevronDown, Loader2, CheckCircle2 } from 'lucide-react';
import PhoneInput from 'react-phone-input-2';
import axios from 'axios';
import 'react-phone-input-2/lib/style.css';

const ContactUs = () => {
    const [phoneNumber, setPhoneNumber] = useState("");
    const [formData, setFormData] = useState({ fullName: "", email: "", interest: "" });
    const [formStatus, setFormStatus] = useState("idle"); // 'idle' | 'loading' | 'submitted'

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.3 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setFormStatus("loading");

        try {
            await axios.post("https://sheetdb.io/api/v1/99ft7hyr317bg",{
            data: {
                FullName: formData.fullName,
                Email: formData.email,
                PhoneNumber: phoneNumber,
                InvestmentFocus: formData.interest
            }
        }).then((response) => {
            if (response.status === 201) {
                setFormStatus("submitted");
            } else {
                throw new Error("Unexpected response status: " + response.status);
            }
        });
        } catch (error) {
            console.error("Form submission error:", error);

            if (error.message === "Network Error") {
                alert("Connection error. Please check if your ad-blocker is blocking the submission.");
            } else {
                alert("There was an issue submitting your inquiry. Please try again.");
            }

            setFormStatus("idle");
        }
    };

    return (
        <section className="relative min-h-screen w-full flex items-center justify-center bg-[#fdfdfd] py-12 md:py-24 px-4 sm:px-6 overflow-hidden font-sans">

            {/* Background Texture */}
            <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
            </div>

            <div className="max-w-7xl w-full mx-auto relative z-10">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24"
                >

                    {/* --- LEFT CONTENT --- */}
                    <div className="w-full lg:w-1/2 space-y-8 md:space-y-10">
                        <motion.div variants={itemVariants} className="space-y-4 md:space-y-6 text-center lg:text-left">
                            <div className="flex items-center justify-center lg:justify-start gap-3 text-[#b08d57]">
                                <div className="h-0.5 w-8 md:w-10 bg-[#b08d57]" />
                                <span className="text-[10px] md:text-[12px] font-bold uppercase tracking-[0.2em] md:tracking-[0.3em]">Premier Real Estate Collection</span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-light text-[#111] leading-[1.2] md:leading-[1.1] tracking-tight">
                                Curated Living in <br />
                                <span className="italic font-normal text-[#1a1a1a] decoration-[#b08d57]/30 underline underline-offset-4 md:underline-offset-8">The Heart of Dubai</span>
                            </h1>

                            <p className="text-[#333] text-base md:text-xl max-w-lg leading-relaxed font-normal mx-auto lg:mx-0">
                                From the soaring heights of Downtown to the exclusive shores of Palm Jumeirah, we provide VIP access to the city’s most coveted assets.
                            </p>
                        </motion.div>

                        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 pt-8 md:pt-10 border-t border-gray-200">
                            {[
                                {
                                    icon: <ShieldCheck className="text-[#b08d57]" size={20} />,
                                    title: "GOLDEN VISA ELIGIBILITY",
                                    desc: "Expert guidance on residency-linked investments."
                                },
                                {
                                    icon: <TrendingUp className="text-[#b08d57]" size={20} />,
                                    title: "HIGH YIELD PORTFOLIO",
                                    desc: "Properties with documented 8-10% annual ROI."
                                }
                            ].map((item, index) => (
                                <div key={index} className="space-y-2 md:space-y-3 text-center sm:text-left">
                                    <div className="flex items-center justify-center sm:justify-start gap-2">
                                        {item.icon}
                                        <h4 className="font-bold text-[#111] text-[11px] md:text-[12px] tracking-[0.15em]">{item.title}</h4>
                                    </div>
                                    <p className="text-[#555] text-sm font-medium leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* --- RIGHT CONTENT (FORM BOX) --- */}
                    <motion.div variants={itemVariants} className="w-full lg:w-1/2">
                        <div className="bg-white p-6 sm:p-10 md:p-14 border border-gray-100 shadow-[0_50px_100px_-30px_rgba(0,0,0,0.08)] rounded-sm min-h-150 flex flex-col justify-center relative overflow-hidden">

                            <AnimatePresence mode="wait">
                                {formStatus !== "submitted" ? (
                                    /* --- ACTIVE FORM STATE --- */
                                    <motion.div
                                        key="form-ui"
                                        initial={{ opacity: 1 }}
                                        exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                    >
                                        <div className="mb-8 md:mb-10 text-center lg:text-left">
                                            <h2 className="text-2xl md:text-3xl font-serif text-[#111] tracking-tight mb-2">Tailored Portfolio Advice</h2>
                                            <p className="text-[10px] md:text-xs text-[#777] tracking-widest md:tracking-[0.15em] font-semibold uppercase">Consult with a Dubai Market Expert</p>
                                        </div>

                                        <form className="space-y-6 md:space-y-8" onSubmit={handleFormSubmit}>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8 md:gap-y-10">
                                                <div className="col-span-1 md:col-span-2 border-b border-[#eee] focus-within:border-[#b08d57] transition-all">
                                                    <label className="text-[10px] font-bold tracking-widest text-[#b08d57] block mb-1">YOUR FULL NAME</label>
                                                    <input value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} required type="text" placeholder="e.g. Alexander Wright" className="w-full bg-transparent py-2 md:py-3 text-[#111] outline-none placeholder:text-[#aaa] text-sm md:text-base font-medium" />
                                                </div>

                                                <div className="border-b border-[#eee] focus-within:border-[#b08d57] transition-all">
                                                    <label className="text-[10px] font-bold tracking-[widest text-[#b08d57] block mb-1">PRIVATE EMAIL</label>
                                                    <input required type="email" onChange={(e) => { setFormData({ ...formData, email: e.target.value }) }} placeholder="contact@example.com" className="w-full bg-transparent py-2 md:py-3 text-[#111] outline-none placeholder:text-[#aaa] text-sm md:text-base font-medium" />
                                                </div>
                                                <div className="border-b border-[#eee] focus-within:border-[#b08d57] transition-all">
                                                    <label className="text-[10px] font-bold tracking-widest text-[#b08d57] block mb-1">MOBILE NUMBER</label>
                                                    <PhoneInput
                                                        country={'ae'}
                                                        value={phoneNumber}
                                                        onChange={setPhoneNumber}
                                                        enableSearch={true} // ENABLES SEARCH
                                                        searchPlaceholder="Search Country..."
                                                        containerClass="luxury-phone-container"
                                                        inputClass="luxury-phone-input"
                                                        buttonClass="luxury-phone-button"
                                                        dropdownClass="luxury-phone-dropdown"
                                                    />
                                                </div>
                                                <div className="col-span-1 md:col-span-2 relative border-b border-[#eee] focus-within:border-[#b08d57] transition-all">
                                                    <label className="text-[10px] font-bold tracking-[0.1em] text-[#b08d57] block mb-1">INVESTMENT FOCUS</label>
                                                    <select value={formData.interest} onChange={(e) => setFormData({ ...formData, interest: e.target.value })} className="w-full bg-transparent py-2 md:py-3 appearance-none text-[#111] font-medium text-sm md:text-base outline-none cursor-pointer">
                                                        <option>Property Interest</option>
                                                        <option>Penthouse</option>
                                                        <option>Villa/Mansion</option>
                                                        <option>Investment Portfolio</option>
                                                    </select>
                                                    <ChevronDown className="absolute right-0 bottom-3 text-[#888]" size={14} />
                                                </div>
                                            </div>

                                            <motion.button
                                                whileHover={formStatus === "idle" ? { backgroundColor: "#111", color: "#fff" } : {}}
                                                whileTap={{ scale: 0.98 }}
                                                type="submit"
                                                disabled={formStatus === "loading"}
                                                className="w-full bg-transparent border-2 border-[#111] text-[#111] py-4 md:py-5 text-[10px] md:text-[12px] font-black uppercase tracking-[0.4em] transition-all flex items-center justify-center gap-3 mt-6 md:mt-8 overflow-hidden"
                                            >
                                                {formStatus === "loading" ? (
                                                    <motion.div
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 1 }}
                                                        className="flex items-center gap-2"
                                                    >
                                                        <Loader2 className="animate-spin" size={16} />
                                                        Sending Inquiry...
                                                    </motion.div>
                                                ) : (
                                                    <>Secure My Consultation <Send size={14} strokeWidth={2.5} /></>
                                                )}
                                            </motion.button>
                                        </form>
                                    </motion.div>
                                ) : (
                                    /* --- SUCCESS ANIMATION STATE --- */
                                    <motion.div
                                        key="success-message"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="text-center space-y-8"
                                    >
                                        <div className="relative inline-block">
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{ type: "spring", damping: 12, stiffness: 100 }}
                                                className="w-24 h-24 bg-[#b08d57] rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-[#b08d57]/30"
                                            >
                                                <CheckCircle2 size={48} className="text-white" />
                                            </motion.div>

                                            {/* Decorative Floating Dots */}
                                            {[...Array(4)].map((_, i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ opacity: 0, y: 0 }}
                                                    animate={{ opacity: [0, 1, 0], y: -50, x: (i % 2 === 0 ? 30 : -30) }}
                                                    transition={{ repeat: Infinity, duration: 2, delay: i * 0.4 }}
                                                    className="absolute top-1/2 left-1/2 w-1 h-1 bg-[#b08d57] rounded-full"
                                                />
                                            ))}
                                        </div>

                                        <motion.div
                                            initial={{ y: 20, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            transition={{ delay: 0.3 }}
                                        >
                                            <h3 className="text-3xl font-serif text-[#111] mb-3 italic">Request Received</h3>
                                            <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-xs mx-auto mb-8 font-light">
                                                A portfolio strategist has been assigned to your inquiry. Expect a private call within 24 hours.
                                            </p>
                                            <motion.button
                                                whileHover={{ letterSpacing: "0.4em" }}
                                                onClick={() => setFormStatus("idle")}
                                                className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b08d57] transition-all"
                                            >
                                                Return to Form
                                            </motion.button>
                                        </motion.div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            <style jsx global>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Inter:wght@300;400;500;600;700;900&display=swap');
                
                .font-serif { font-family: 'Playfair Display', serif; }
                .font-sans { font-family: 'Inter', sans-serif; }

                /* LUXURY PHONE INPUT & SEARCH STYLING */
                .luxury-phone-container {
                    width: 100% !important;
                    border: none !important;
                }
                .luxury-phone-input {
                    width: 100% !important;
                    background: transparent !important;
                    border: none !important;
                    font-size: 14px !important;
                    height: 40px !important;
                    font-family: 'Inter', sans-serif !important;
                    padding-left: 48px !important;
                }
                @media (min-width: 768px) {
                    .luxury-phone-input { font-size: 16px !important; }
                }
                .luxury-phone-button {
                    background: transparent !important;
                    border: none !important;
                }
                .luxury-phone-dropdown {
                    width: 300px !important;
                    border-radius: 0px !important;
                    border: 1px solid #eee !important;
                    box-shadow: 0 20px 50px rgba(0,0,0,0.1) !important;
                }
                .luxury-phone-dropdown .search-box {
                    margin: 10px !important;
                    padding: 8px !important;
                    border: 1px solid #eee !important;
                    font-size: 13px !important;
                    outline: none !important;
                }
                .luxury-phone-dropdown .search-box:focus {
                    border-color: #b08d57 !important;
                }
            `}</style>
        </section>
    );
};

export default ContactUs;