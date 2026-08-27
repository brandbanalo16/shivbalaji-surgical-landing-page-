"use client";
import React from 'react';

export default function WhyChooseUs() {
  const leftReasons = [
    {
      num: "01",
      title: "Premium Quality",
      description: "High-quality materials and reliable manufacturing standards for every product."
    },
    {
      num: "02",
      title: "Durable Products",
      description: "Products designed and rigorously tested for long-term healthcare use."
    },
    {
      num: "03",
      title: "Medical-Grade Design",
      description: "Practical designs focused on safety, patient comfort, and functionality."
    }
  ];

  const rightReasons = [
    {
      num: "04",
      title: "Wide Product Range",
      description: "Extensive selection of hospital beds, furniture, and surgical equipment."
    },
    {
      num: "05",
      title: "Trusted Manufacturer",
      description: "Reliable manufacturing processes and professional customer support."
    },
    {
      num: "06",
      title: "Timely Delivery",
      description: "Efficient order processing and dependable delivery across India."
    }
  ];

  const allReasons = [...leftReasons, ...rightReasons];

  return (
    <section id="why-choose-us" className="py-20 bg-slate-50 relative overflow-hidden">
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}} />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1300px]">

        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-10 md:mb-20 px-2">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4 md:mb-6 leading-tight" style={{ color: "#FF5722" }}>Why Choose Us</h2>
          <p className="text-[14px] md:text-lg text-slate-600 leading-relaxed px-2">
            Reliable service, modern designs and customized medical furniture for healthcare facilities.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-4">

          {/* Left Column (Desktop Only) */}
          <div className="hidden lg:flex lg:w-[30%] flex-col space-y-16 text-right order-1">
            {leftReasons.map((reason) => (
              <a href="#module" key={reason.num} className="relative group px-2 lg:px-0 block cursor-pointer">
                <div className="absolute -top-10 right-0 text-[100px] font-black text-gray-100/60 z-0 select-none transition-transform duration-500 group-hover:scale-110 leading-none">
                  {reason.num}
                </div>
                <div className="relative z-10 pt-4">
                  <h3 className="text-xl font-bold text-[#1e293b] mb-3 group-hover:text-[#FF5722] transition-colors leading-tight">{reason.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{reason.description}</p>
                </div>
              </a>
            ))}
          </div>

          {/* Center Column with Arched Image & Quote */}
          <div className="w-full lg:w-[40%] flex justify-center relative order-1 lg:order-2">
            <div className="relative w-full max-w-[420px] px-4 md:px-0">

              {/* Arched Image Container */}
              <div className="w-full rounded-t-[250px] overflow-hidden aspect-[3/4] bg-slate-100 border-4 md:border-8 border-white shadow-xl md:shadow-2xl relative">
                <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 font-medium z-0 bg-slate-50">
                  <span className="text-4xl mb-2">📸</span>
                  <span>Add Center Image</span>
                </div>
                <img
                  src="./images/banner/work3.png"
                  alt="Why Choose Us"
                  className="w-full h-full object-cover relative z-10 transition-transform duration-700 hover:scale-105"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />
              </div>

              {/* Red Quote Box overlay */}
              <a href="#module" className="absolute -bottom-6 md:-bottom-8 left-1/2 -translate-x-1/2 w-[105%] md:w-[115%] bg-[#d32f2f] text-white p-4 md:p-8 rounded-lg shadow-2xl z-20 text-center border-b-[3px] md:border-b-4 border-[#b71c1c] block cursor-pointer hover:bg-[#b71c1c] transition-colors">
                <p className="italic font-bold text-[13px] sm:text-[14px] md:text-lg leading-snug">
                  "We don't just deliver products — we deliver complete healthcare experiences."
                </p>
              </a>

            </div>
          </div>

          {/* Right Column (Desktop Only) */}
          <div className="hidden lg:flex lg:w-[30%] flex-col space-y-16 text-left order-3 pl-8">
            {rightReasons.map((reason) => (
              <a href="#module" key={reason.num} className="relative group px-2 lg:px-0 block cursor-pointer">
                <div className="absolute -top-10 left-0 text-[100px] font-black text-gray-100/60 z-0 select-none transition-transform duration-500 group-hover:scale-110 leading-none">
                  {reason.num}
                </div>
                <div className="relative z-10 pt-4">
                  <h3 className="text-xl font-bold text-[#1e293b] mb-3 group-hover:text-[#FF5722] transition-colors leading-tight">{reason.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{reason.description}</p>
                </div>
              </a>
            ))}
          </div>

          {/* Mobile Auto-Scrolling Points Slider */}
          <div className="w-full lg:hidden order-2 mt-8 overflow-hidden relative py-2">
            {/* Gradient masks for smooth fading edges */}
            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

            <div className="flex w-max animate-[marquee_20s_linear_infinite] hover:[animation-play-state:paused] gap-4">
              {[...allReasons, ...allReasons].map((reason, idx) => (
                <a href="#module" key={idx} className="relative group text-center px-4 w-[240px] shrink-0 bg-slate-50 rounded-2xl py-6 border border-slate-100 block cursor-pointer">
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-[60px] font-black text-slate-200/80 z-0 select-none leading-none transition-transform duration-500 group-hover:scale-110">
                    {reason.num}
                  </div>
                  <div className="relative z-10 pt-4">
                    <h3 className="text-[15px] font-bold text-[#1e293b] mb-2 group-hover:text-[#FF5722] transition-colors leading-tight">{reason.title}</h3>
                    <p className="text-slate-500 text-[12px] leading-relaxed">{reason.description}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* To account for the absolute positioned red box at the bottom on desktop */}
        <div className="hidden lg:block lg:h-12 w-full"></div>

      </div>
    </section>
  );
}
