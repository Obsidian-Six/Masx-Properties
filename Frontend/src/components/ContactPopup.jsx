import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Loader2, CheckCircle2 } from 'lucide-react';
import PhoneInput from 'react-phone-input-2';
import axios from 'axios';
import 'react-phone-input-2/lib/style.css';

const ContactPopup = ({ onClose }) => {
    const [phoneNumber, setPhoneNumber] = useState("");
    const [formData, setFormData] = useState({ fullName: "", email: "", interest: "" });
    const [status, setStatus] = useState("idle"); // 'idle' | 'loading' | 'success'

    const containerVariants = {
        hidden: { opacity: 0, scale: 0.9, y: 20 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.1 }
        },
        exit: { opacity: 0, scale: 0.95, y: 10, transition: { duration: 0.3 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 15 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    const  handleFormSubmit = async (e) => {
        e.preventDefault();
        setStatus("loading");
        
        await axios.post("https://sheetdb.io/api/v1/99ft7hyr317bg",{
            data: {
                FullName: formData.fullName,
                Email: formData.email,
                PhoneNumber: phoneNumber,
                InvestmentFocus: formData.interest
            }
        }).then(() => {
            setStatus("success");
        }).catch(error => {
            console.error("Error submitting form:", error);
            setStatus("error");
        });
        
    };

    const handleBackToHome = () => {
        if (onClose) {
            onClose(); 
        } else {
            // Fallback if onClose isn't provided
            window.location.href = "/"; 
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6 md:p-0">
            {/* Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
            />

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="relative w-full max-w-lg bg-white overflow-hidden rounded-2xl shadow-[0_30px_100px_-20px_rgba(0,0,0,0.5)] z-10 flex flex-col max-h-[95vh] overflow-y-auto"
            >
                {/* Close Button */}
                <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={onClose}
                    className="absolute top-5 right-5 text-slate-400 hover:text-slate-900 transition-colors z-50 p-2"
                >
                    <X size={22} />
                </motion.button>

                <div className="p-8 md:p-12 pb-24 relative z-20">
                    <AnimatePresence mode="wait">
                        {status !== "success" ? (
                            /* --- FORM VIEW --- */
                            <motion.div
                                key="form-view"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                                transition={{ duration: 0.4 }}
                            >
                                <motion.div variants={itemVariants} className="text-center mb-10">
                                    <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-amber-600 mb-2 block">
                                        Exclusive Access
                                    </span>
                                    <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tighter leading-none">
                                        Register <br className="md:hidden" /> Your Interest
                                    </h2>
                                    <div className="h-[2px] w-16 bg-amber-500 mx-auto mt-4 mb-3" />
                                    <p className="text-slate-600 text-xs md:text-sm font-semibold max-w-[280px] mx-auto">
                                        Bespoke real estate solutions for the Dubai skyline.
                                    </p>
                                </motion.div>

                                <form className="space-y-6 relative z-30" onSubmit={handleFormSubmit}>
                                    {/* Name Field */}
                                    <motion.div
                                        variants={itemVariants}
                                        className="group border-b-2 border-slate-900 focus-within:border-amber-600 transition-all duration-500 py-1"
                                    >
                                        <input
                                            required
                                            type="text"
                                            placeholder="Full Name"
                                            className="w-full py-2 bg-transparent text-slate-900 placeholder-slate-700 focus:outline-none font-bold text-sm md:text-base transition-all"
                                            value={formData.fullName}
                                            onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                                        />
                                    </motion.div>

                                    {/* Email Field */}
                                    <motion.div
                                        variants={itemVariants}
                                        className="group border-b-2 border-slate-900 focus-within:border-amber-600 transition-all duration-500 py-1"
                                    >
                                        <input
                                            required
                                            type="email"
                                            placeholder="Email Address"
                                            className="w-full py-2 bg-transparent text-slate-900 placeholder-slate-700 focus:outline-none font-bold text-sm md:text-base transition-all"
                                            value={formData.email}
                                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                                        />
                                    </motion.div>

                                    {/* Phone Input */}
                                    <motion.div variants={itemVariants} className="border-b-2 border-slate-900 focus-within:border-amber-600 transition-all duration-500 pb-1">
                                        <PhoneInput
                                            country={'ae'}
                                            value={phoneNumber}
                                            onChange={setPhoneNumber}
                                            enableSearch={true}
                                            searchPlaceholder="Search country..."
                                            inputClass="dubai-phone-input"
                                            containerClass="dubai-phone-container"
                                            buttonClass="dubai-phone-button"
                                            dropdownClass="dubai-phone-dropdown"
                                        />
                                    </motion.div>

                                    {/* Investment Focus Dropdown */}
                                    <motion.div variants={itemVariants} className="border-b-2 border-slate-900 focus-within:border-amber-600 transition-all duration-500 py-1">
                                        <label className="text-[10px] font-bold tracking-[0.1em] text-amber-600 block mb-1">
                                            INVESTMENT FOCUS
                                        </label>
                                        <div className="relative">
                                            <select 
                                                required
                                                className="w-full bg-transparent py-2 appearance-none text-slate-900 font-bold text-sm md:text-base outline-none cursor-pointer"
                                                value={formData.interest}
                                                onChange={(e) => setFormData({...formData, interest: e.target.value})}
                                            >
                                                <option value="" disabled>Property Interest</option>
                                                <option value="Penthouse">Penthouse</option>
                                                <option value="Villa/Mansion">Villa/Mansion</option>
                                                <option value="Investment Portfolio">Investment Portfolio</option>
                                            </select>
                                            <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                                            </div>
                                        </div>
                                    </motion.div>

                                    {/* Submit Button */}
                                    <motion.div variants={itemVariants} className="flex justify-center pt-8">
                                        <motion.button
                                            type="submit"
                                            disabled={status === "loading"}
                                            whileHover={status === "idle" ? { backgroundColor: "#000000", color: "#ffffff", scale: 1.02 } : {}}
                                            whileTap={{ scale: 0.98 }}
                                            className="w-full md:w-auto bg-transparent text-black border-2 border-black px-16 py-4 text-[11px] font-black uppercase tracking-[0.3em] transition-colors duration-300 rounded-full flex items-center justify-center gap-3 shadow-xl group overflow-hidden"
                                        >
                                            {status === "loading" ? (
                                                <div className="flex items-center gap-2">
                                                    <Loader2 className="animate-spin" size={14} />
                                                    Processing...
                                                </div>
                                            ) : (
                                                <>
                                                    Submit Inquiry
                                                    <Send size={14} />
                                                </>
                                            )}
                                        </motion.button>
                                    </motion.div>
                                </form>
                            </motion.div>
                        ) : (
                            /* --- SUCCESS VIEW --- */
                            <motion.div
                                key="success-view"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ type: "spring", damping: 20, stiffness: 100 }}
                                className="text-center py-10 relative z-40"
                            >
                                <div className="relative inline-block mb-6">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: "spring", delay: 0.2 }}
                                        className="w-20 h-20 bg-amber-500 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-amber-500/40"
                                    >
                                        <CheckCircle2 size={40} className="text-white" />
                                    </motion.div>

                                    {[...Array(4)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, y: 0 }}
                                            animate={{ opacity: [0, 1, 0], y: -40, x: (i % 2 === 0 ? 25 : -25) }}
                                            transition={{ repeat: Infinity, duration: 2, delay: i * 0.4 }}
                                            className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-amber-500 rounded-full"
                                        />
                                    ))}
                                </div>

                                <motion.h3
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="text-2xl font-black text-slate-900 uppercase tracking-tighter"
                                >
                                    Inquiry Secured
                                </motion.h3>
                                <motion.p
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 }}
                                    className="text-slate-600 text-sm font-semibold max-w-[280px] mx-auto mt-4"
                                >
                                    Your interest has been registered. A senior consultant will contact you privately.
                                </motion.p>

                                <motion.button
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.8 }}
                                    onClick={handleBackToHome}
                                    className="mt-8 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-600 hover:underline cursor-pointer"
                                >
                                    Back to Home
                                </motion.button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Background Image Container */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.1 }}
                    transition={{ delay: 0.4, duration: 1.5 }}
                    className="absolute bottom-0 left-0 w-full pointer-events-none z-10 select-none overflow-hidden"
                >
                    <img
                        src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/c39b8fbc-bdad-4447-8910-0da93df0a526/dgv9rm6-4a444256-e3bb-43a4-8ebb-ca81955b3bcc.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi9jMzliOGZiYy1iZGFkLTQ0NDctODkxMC0wZGE5M2RmMGE1MjYvZGd2OXJtNi00YTQ0NDI1Ni1lM2JiLTQzYTQtOGViYi1jYTgxOTU1YjNiY2MuanBnIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.ec9SPSj9HXG6SDIMA6fWcWDcqokasiMdTjlj3E-H0eM"
                        alt="Dubai Skyline"
                        className="w-full h-auto object-contain grayscale brightness-90"
                    />
                </motion.div>
            </motion.div>

            <style jsx global>{`
                .dubai-phone-container {
                    width: 100% !important;
                    background: transparent !important;
                    border: none !important;
                }
                .dubai-phone-input {
                    width: 100% !important;
                    background: transparent !important;
                    border: none !important;
                    font-weight: 700 !important;
                    color: #0f172a !important;
                    font-size: 16px !important;
                    padding-left: 48px !important;
                }
                .dubai-phone-button {
                    background: transparent !important;
                    border: none !important;
                    padding: 0 !important;
                }
                .dubai-phone-dropdown {
                    background: white !important;
                    border-radius: 12px !important;
                    border: 1px solid #e2e8f0 !important;
                    box-shadow: 0 10px 25px rgba(0,0,0,0.1) !important;
                    z-index: 100 !important;
                }
                .dubai-phone-dropdown .search-box {
                    width: 90% !important;
                    margin: 8px !important;
                    padding: 6px !important;
                    border: 1px solid #cbd5e1 !important;
                    border-radius: 6px !important;
                    font-size: 13px !important;
                }
                ::placeholder {
                    color: #334155 !important; 
                    font-weight: 700 !important;
                    opacity: 1 !important;
                }
            `}</style>
        </div>
    );
};

export default ContactPopup;