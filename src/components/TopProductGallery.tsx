"use client";
import React from 'react';
import Link from 'next/link';
import { CheckCircle2, MessageCircle } from 'lucide-react';

export default function TopProductGallery() {
  const categoryData = [
    {
      title: "Hospital & ICU Beds",
      subcategories: [
        {
          name: "ICU Beds",
          image: "./images/caterogy/R2.webp",
          points: ["Advanced Motorized Control", "CPR Release Function", "ABS Side Rails", "X-Ray Translucent"],
          link: "#module"
        },
        {
          name: "Recovery Beds",
          image: "./images/caterogy/Recovery Beds.webp",
          points: ["Heavy Duty Steel Frame", "Epoxy Powder Coated", "Smooth Mobility Castors", "Adjustable Height"],
          link: "#module"
        },
        {
          name: "Fowler Beds",
          image: "./images/caterogy/R7.webp",
          points: ["Backrest & Knee Rest", "Collapsible Side Rails", "IV Rod Provision", "High Density Mattress"],
          link: "#module"
        },
        {
          name: "Semi Fowler Beds",
          image: "./images/caterogy/Semi Fowler Beds.webp",
          points: ["Single Crank Mechanism", "Adjustable Backrest", "Urine Bag Hooks", "Sturdy Build"],
          link: "#module"
        },
        {
          name: "Plain Hospital Beds",
          image: "./images/caterogy/Plain Hospital Beds.webp",
          points: ["Fixed Height Design", "Tubular Steel Frame", "Cost-Effective", "Easy Maintenance"],
          link: "#module"
        },
        {
          name: "Attendant Beds",
          image: "./images/caterogy/Attendant Beds.webp",
          points: ["Foldable Design", "Comfortable Cushioning", "Space Saving", "Durable Frame"],
          link: "#module"
        }
      ]
    },
    {
      title: "Hospital Room Furniture",
      subcategories: [
        {
          name: "OPD Couches & Chairs",
          image: "./images/caterogy/OPD Couches & Chairs.png",
          points: ["Ergonomic Design", "Premium Upholstery", "Adjustable Backrest", "Easy to Clean"],
          link: "#module"
        },
        {
          name: "Examination Tables",
          image: "./images/caterogy/Examination Tables.png",
          points: ["Built-in Storage", "Paper Roll Holder", "Step Stool Included", "Seamless Cushions"],
          link: "#module"
        },
        {
          name: "Examination Couches",
          image: "./images/caterogy/Examination Couches.png",
          points: ["Fixed Height", "Head Section Adjustable", "Tubular Steel Frame", "Anti-Microbial Vinyl"],
          link: "#module"
        },

        {
          name: "Examination Couches",
          image: "./images/caterogy/R3.webp",
          points: ["Fixed Height", "Head Section Adjustable", "Tubular Steel Frame", "Anti-Microbial Vinyl"],
          link: "#module",
          hideOnDesktop: true
        }
      ]
    }
  ];

  return (
    <section id="Products" className="py-6 md:py-24 bg-white">
      <div className="container mx-auto px-1 sm:px-6 lg:px-8 max-w-[1300px]">

        {/* Section Header */}
        <div className="text-center mb-6 md:mb-16 px-3 sm:px-0">
          <p className="text-[#FF5722] font-bold text-[11px] md:text-sm tracking-widest uppercase mb-2">Explore Our Premium Products</p>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-[#1e293b] tracking-tight leading-tight">Top Product Gallery</h2>
        </div>

        {/* Iterate over main categories */}
        {categoryData.map((category, catIdx) => (
          <div key={catIdx} className="mb-10 md:mb-20 last:mb-0">
            {/* Main Category Title */}
            <div className="flex items-center mb-4 md:mb-10 px-3 sm:px-0">
              <h3 className="text-[18px] sm:text-2xl md:text-3xl font-extrabold text-[#1e293b] bg-gray-100 py-2 md:py-3 px-4 md:px-6 rounded-r-full border-l-[3px] md:border-l-4 border-[#FF5722] shadow-sm inline-block leading-tight">
                {category.title}
              </h3>
              <div className="flex-grow border-t-2 border-dashed border-gray-200 ml-6 hidden md:block"></div>
            </div>

            {/* Grid of Subcategory Cards (3 per row desktop, 2 per row mobile) */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
              {category.subcategories.map((sub, subIdx) => (
                <div key={subIdx} className={`group flex flex-col bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-[#FF5722]/30 transition-all duration-300 overflow-hidden ${sub.hideOnDesktop ? 'lg:hidden' : ''}`}>

                  {/* Image Section */}
                  <Link href={sub.link} className="aspect-square bg-gray-50 relative overflow-hidden flex items-center justify-center block cursor-pointer">
                    {/* Fallback image style */}
                    <div className="absolute inset-0 bg-slate-100 flex flex-col items-center justify-center text-slate-400 font-medium z-0">
                      <span className="text-3xl mb-2">📦</span>
                      <span className="text-xs text-center px-4">Add image at<br />{sub.image}</span>
                    </div>

                    <img
                      src={sub.image}
                      alt={sub.name}
                      className="w-full h-full object-cover relative z-10 transition-transform duration-500 group-hover:scale-110"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                      }}
                    />
                  </Link>

                  {/* Content Section */}
                  <div className="p-3 md:p-6 flex flex-col flex-grow">
                    <h4 className="text-[14px] md:text-xl font-bold text-slate-900 mb-2 md:mb-4 group-hover:text-[#FF5722] transition-colors line-clamp-2 md:line-clamp-1 leading-tight">
                      {sub.name}
                    </h4>

                    {/* 4 Points List */}
                    <ul className="space-y-1 md:space-y-2 mb-4 md:mb-6 flex-grow">
                      {sub.points.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start text-[11px] md:text-sm text-slate-600 font-medium">
                          <CheckCircle2 className="w-3 h-3 md:w-4 md:h-4 text-[#FF5722] mr-1 md:mr-2 shrink-0 mt-[2px] md:mt-0.5" />
                          <span className="leading-tight">{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Detail Button */}
                    <Link
                      href={sub.link}
                      className="mt-auto w-full inline-flex items-center justify-center border-2 border-gray-200 text-slate-700 hover:text-white font-bold py-1.5 md:py-2.5 text-[11px] md:text-base rounded-full transition-all group-hover:bg-[#FF5722] group-hover:border-[#FF5722]"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* WhatsApp Now Button */}
        <div className="mt-8 flex justify-center">
          <a href="https://api.whatsapp.com/send/?phone=917678285286&text=Hello%2C+I+am+interested+in+your+products.&type=phone_number&app_absent=0" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center bg-[#25D366] hover:bg-[#FF5722] text-white px-8 py-3.5 rounded-full font-bold text-[17px] transition-all duration-300 shadow-md hover:shadow-[0_0_20px_rgba(255,87,34,0.6)] transform hover:-translate-y-1 border-b-4 border-[#128C7E] hover:border-transparent">
            <svg className="w-6 h-6 mr-2.5 fill-current drop-shadow-sm" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Chat Now On WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
