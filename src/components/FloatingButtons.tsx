"use client";

import React, { useState, useEffect } from 'react';
import { Download, Phone, MessageCircle, ChevronUp } from 'lucide-react';

interface FloatingButtonsProps {
  setShowModal: (show: boolean) => void;
}

export default function FloatingButtons({ setShowModal }: FloatingButtonsProps) {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => {
      if (!showScroll && window.scrollY > 400) {
        setShowScroll(true);
      } else if (showScroll && window.scrollY <= 400) {
        setShowScroll(false);
      }
    };
    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, [showScroll]);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className="fixed top-1/2 left-0 -translate-y-1/2 z-50 hidden md:block">
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center justify-center text-white font-extrabold py-3 px-3.5 rounded-r-xl shadow-[4px_0_20px_rgba(255,87,34,0.3)] transition-transform hover:scale-105"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', backgroundColor: '#FF5722', borderTopLeftRadius: "10px", borderBottomLeftRadius: "10px", borderTopRightRadius: "0px", borderBottomRightRadius: "0px" }}
        >
          <Download className="w-[22px] h-[22px] mb-2 transform rotate-90" strokeWidth={3} />
          <span className="text-[17px] tracking-wider">Download Product List</span>
        </button>
      </div>

      {/* Right side: Circular WhatsApp & Call */}
      <div className="fixed bottom-24 right-4 md:bottom-8 md:right-8 z-50 flex flex-col items-center gap-3">
        {/* Call Button */}
        <a
          href="tel:+917678285286"
          className="w-12 h-12 md:w-14 md:h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110"
          aria-label="Call Us"
        >
          <Phone className="w-5 h-5 md:w-6 md:h-6 fill-current" />
        </a>

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/917678285286?text=Hello%2C%20I%20am%20interested%20in%20your%20products."
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 md:w-14 md:h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110"
          aria-label="WhatsApp Us"
        >
          <svg className="w-6 h-6 md:w-7 md:h-7 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
        </a>

        {/* Scroll To Top */}
        <button
          onClick={scrollTop}
          className={`w-12 h-12 md:w-14 md:h-14 bg-slate-800 hover:bg-slate-900 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 ${showScroll ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
          aria-label="Scroll to Top"
        >
          <ChevronUp className="w-6 h-6 md:w-7 md:h-7" />
        </button>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 w-full z-50 md:hidden bg-white border-t border-slate-200 p-2 shadow-[0_-4px_15px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => setShowModal(true)}
          className="w-full bg-[#f97316] text-white font-black py-3.5 rounded-lg shadow-sm text-[15px] tracking-widest active:scale-[0.98] transition-transform uppercase"
        >
          PLACE A QUERY
        </button>
      </div>
    </>
  );
}
