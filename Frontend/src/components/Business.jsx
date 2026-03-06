import React from 'react';
import { Train, UtensilsCrossed, Building2, TreePine, Waves } from 'lucide-react';

const BusinessBayCommunity = () => {
    const pointsOfInterest = [
        { icon: <Train size={16} />, label: "Business Bay Metro Station" },
        { icon: <UtensilsCrossed size={16} />, label: "Retail & Dining Destinations" },
        { icon: <Building2 size={16} />, label: "Business Centres" },
        { icon: <TreePine size={16} />, label: "Bay Avenue Park" },
        { icon: <Waves size={16} />, label: "Dubai Water Canal" },
    ];

    return (
        <section className="bg-white py-12 px-6 font-sans">
            <div className="max-w-7xl mx-auto">
                {/* Main Grid: Reduced gap from 8 to 4 */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

                    {/* LEFT COLUMN */}
                    <div className="lg:col-span-4 flex flex-col pr-4">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="text-[9px] font-bold tracking-[0.2em] text-amber-600 uppercase">
                                Luxury Living Redefined • Masx Properties
                            </span>
                            <div className="h-[1px] w-12 bg-amber-200"></div>
                        </div>

                        <h2 className="text-4xl font-serif tracking-tight text-slate-900 mb-6 uppercase">
                            Business Bay
                        </h2>

                        <p className="text-slate-500 text-[15px] leading-relaxed mb-8">
                            Strategically located in Dubai’s thriving urban hub, our Business Bay residences offer a new benchmark of elegance and world-class connectivity.
                            As a premier destination for global professionals, this community seamlessly fuses contemporary architecture with high-yield investment potential.
                            Residents enjoy effortless access to the Burj Khalifa, DIFC, and premium retail destinations, all while benefiting from the serene views of the Dubai Water Canal.
                            At Masx Properties, every residence is thoughtfully crafted to ensure sophistication meets everyday comfort.
                        </p>

                        <div className="space-y-4 mb-8">
                            {pointsOfInterest.map((item, index) => (
                                <div key={index} className="flex items-center gap-3 text-slate-700 hover:text-amber-600 transition-colors group">
                                    <div className="text-amber-500/70 group-hover:text-amber-600 transition-colors">
                                        {item.icon}
                                    </div>
                                    <span className="text-[13px] font-semibold tracking-wide uppercase italic">
                                        {item.label}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Added a Masx-specific CTA to complete the column context */}
                        <button className="w-fit text-[10px] font-bold tracking-[0.2em] uppercase py-4 px-8  text-black hover:bg-amber-600 transition-colors duration-300">
                            Register Your Interest
                        </button>
                    </div>
                    {/* MIDDLE COLUMN: Main Image */}
                    <div className="lg:col-span-4 flex flex-col">
                        <div className="relative h-[450px] lg:h-[520px] overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1470&auto=format&fit=crop"
                                alt="Dubai Water Canal"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                            <span className="text-[8px] font-bold tracking-[0.2em] uppercase text-slate-400 italic">Dubai Water Canal</span>
                            <div className="h-[1px] w-8 bg-slate-200"></div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Stacked Images */}
                    <div className="lg:col-span-4 flex flex-col gap-4">
                        <div className="flex-1">
                            <div className="relative h-[230px] lg:h-[250px] overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?q=80&w=1000&auto=format&fit=crop"
                                    alt="Business Bay Metro Station"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="mt-2 flex items-center justify-between">
                                <span className="text-[8px] font-bold tracking-[0.2em] uppercase text-slate-400 italic">Business Bay Metro Station</span>
                                <div className="h-[1px] w-8 bg-slate-200"></div>
                            </div>
                        </div>

                        <div className="flex-1">
                            <div className="relative h-[230px] lg:h-[250px] overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1000&auto=format&fit=crop"
                                    alt="Dining Destinations"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="mt-2 flex items-center justify-between">
                                <span className="text-[8px] font-bold tracking-[0.2em] uppercase text-slate-400 italic">Dining Destinations</span>
                                <div className="h-[1px] w-8 bg-slate-200"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* BOTTOM ROW: Tightened top margin from mt-8 to mt-4 */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mt-4">
                    <div className="lg:col-start-5 lg:col-span-4">
                        <div className="relative aspect-[16/10] overflow-hidden">
                            <img src="https://images.unsplash.com/photo-1679255347301-16e77ade1d0a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHBhbGFjZSUyMGludGVyaW9yfGVufDB8fDB8fHww" alt="Bay Avenue Park" className="w-full h-full object-cover" />
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                            <span className="text-[8px] font-bold tracking-[0.2em] uppercase text-slate-400 italic">Bay Avenue Park</span>
                            <div className="h-[1px] w-8 bg-slate-200"></div>
                        </div>
                    </div>
                    <div className="lg:col-span-4">
                        <div className="relative aspect-[16/10] overflow-hidden">
                            <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop" alt="Business Centres" className="w-full h-full object-cover" />
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                            <span className="text-[8px] font-bold tracking-[0.2em] uppercase text-slate-400 italic">Business Centres</span>
                            <div className="h-[1px] w-8 bg-slate-200"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BusinessBayCommunity;