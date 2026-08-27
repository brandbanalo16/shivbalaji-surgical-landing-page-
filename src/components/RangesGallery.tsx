"use client";
import React from 'react';
import Link from 'next/link';
import { Download } from 'lucide-react';

export default function RangesGallery() {
  const categories = [
    {
      id: "hospital-icu-beds",
      title: "Hospital & ICU Beds",
      image: "./images/caterogy/bed.png",
      link: "#module"
    },
    {
      id: "examination-furniture",
      title: "Hospital Room Furniture",
      image: "./images/caterogy/examcouch.png",
      link: "#module"
    }
  ];

  return (
    <section id="Categories" className="py-6 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1200px]">
        <div className="text-center mb-6 md:mb-12">
          <p className="text-[#FF5722] font-black text-[11px] md:text-[13px] tracking-[0.2em] uppercase mb-2">Our Premium Ranges</p>
          <h2 className="text-2xl sm:text-3xl md:text-[44px] font-black text-[#0f172a] uppercase tracking-tight leading-tight">Our Ranges Gallery</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat) => (
            <div key={cat.id} className="group relative rounded-[20px] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] bg-white block hover:shadow-[0_15px_40px_rgb(0,0,0,0.15)] transition-all duration-300">
              <Link href={cat.link} className="aspect-[4/3] w-full overflow-hidden relative block cursor-pointer">
                {/* Fallback styling if image is missing */}
                <div className="absolute inset-0 bg-slate-100 flex flex-col items-center justify-center text-slate-400 font-medium">
                  <span className="text-4xl mb-2">📸</span>
                  <span>Add {cat.image}</span>
                </div>

                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover relative z-10 transition-transform duration-700 group-hover:scale-[1.03]"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />

                {/* Gradient overlay to make text pop */}
                <div className="absolute bottom-0 left-0 w-full h-[60%] bg-gradient-to-t from-[#0f172a]/90 via-[#0f172a]/50 to-transparent z-20 pointer-events-none transition-all duration-500 group-hover:h-[70%]"></div>
              </Link>

              <div className="absolute bottom-0 left-0 w-full p-4 sm:p-6 lg:p-8 z-30 flex flex-row items-center justify-between gap-2 sm:gap-4">
                <h3 className="text-[15px] sm:text-[22px] md:text-[26px] font-bold text-white leading-tight tracking-wide drop-shadow-lg transform transition-transform duration-500 group-hover:-translate-y-1">
                  {cat.title}
                </h3>
                <Link
                  href={cat.link}
                  className="inline-flex items-center justify-center bg-gradient-to-r from-[#FF5722] to-[#FF9800] text-white px-3 sm:px-7 py-1.5 sm:py-2.5 rounded-full font-bold text-[11px] sm:text-[14px] transition-all hover:shadow-[0_5px_15px_rgba(255,87,34,0.4)] hover:-translate-y-1 shrink-0 shadow-md transform transition-transform duration-500 group-hover:-translate-y-1 border border-transparent hover:border-white/30"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Download Product List Button */}
        <div className="mt-8 md:mt-14 flex justify-center">
          <a href="#module" className="inline-flex items-center justify-center bg-[#d32f2f] hover:bg-[#b71c1c] text-white px-8 py-3.5 rounded-full font-bold text-[17px] transition-all shadow-md hover:shadow-lg transform hover:-translate-y-1 border-b-4 border-[#b71c1c]">
            <Download className="w-5 h-5 mr-2.5 font-bold" strokeWidth={3} />
            Download Product List
          </a>
        </div>
      </div>
    </section>
  );
}
