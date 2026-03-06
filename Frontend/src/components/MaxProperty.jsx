import React from 'react';

const MaxProperty = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16 font-sans text-slate-900">
      {/* Header Section */}
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-2">
          <span className="text-xs font-bold tracking-[0.2em] text-slate-400 uppercase">Masx Properties </span>
          <div className="h-[1px] w-24 bg-slate-300"></div>
        </div>
        <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-6">LIVE THE CITY, LIVE THE MOMENT</h2>
        <p className="text-slate-500 max-w-5xl leading-relaxed">
          Every glance reveals a skyline that inspires, and every moment is framed by architectural brilliance. 
          Here, the city’s most admired vistas, the shimmering waters of the sea, the iconic silhouette of 
          Burj Khalifa, and the dynamic pulse of Business Bay become the backdrop to your life.
        </p>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
        {[
          { label: "1 TO 4 BED APARTMENTS" },
          { label: "6 BED PENTHOUSE" },
          { label: "STARTING PRICE AED 2.7 MN" }
        ].map((item, idx) => (
          <div key={idx} className="border border-slate-200 p-8 flex items-center gap-4 group hover:border-slate-400 transition-colors">
            {/* Simple Map/Book Icon Placeholder */}
            <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
            <span className="text-sm font-bold tracking-widest uppercase">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MaxProperty;