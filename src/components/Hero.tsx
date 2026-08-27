"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { ShieldCheck, Truck, Wrench, Phone } from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const bannerData = [
  {
    id: 1,
    title: "Welcome To Shiv Balaji Surgical",
    text: "India's leading Hospital Furniture Manufacturer. We supply premium ISO Certified ICU Beds, Fowler Beds, and complete hospital furniture solutions for modern healthcare.",
  },
  {
    id: 2,
    title: "India’s Trusted Hospital Furniture Manufacturer",
    text: "Experience unmatched patient comfort and safety with our state-of-the-art ICU beds, semi-fowler beds, and medical trolleys designed to meet global medical standards.",
  },
  {
    id: 3,
    title: "Complete Hospital Furniture Range",
    text: "From examination couches to pediatric beds, we deliver highly durable, customized, and quality-tested medical equipment to hospitals and clinics across the globe.",
  },
];

import { useRouter } from 'next/navigation';

export default function Hero() {
  const [formData, setFormData] = React.useState({ name: '', phone: '', email: '', city: '', message: '' });
  const [status, setStatus] = React.useState({ loading: false, message: '', type: '' });
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      const sanitized = value.replace(/[^0-9+\s-]/g, '');
      setFormData(prev => ({ ...prev, [name]: sanitized }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ loading: true, message: '', type: '' });

    let phoneStr = formData.phone.trim();
    if (phoneStr.startsWith('+91')) phoneStr = phoneStr.slice(3).trim();

    try {
      const res = await fetch('/api/send-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formName: 'Hero Form',
          name: formData.name,
          email: formData.email,
          phone: phoneStr,
          city: formData.city,
          message: formData.message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus({ loading: false, message: data.message, type: 'success' });
        setFormData({ name: '', phone: '', email: '', city: '', message: '' });
        setTimeout(() => {
          setStatus({ loading: false, message: '', type: '' });
          router.push('/thank-you');
        }, 1500);
      } else {
        setStatus({ loading: false, message: data.message, type: 'error' });
      }
    } catch (err) {
      setStatus({ loading: false, message: 'Unable to submit your enquiry. Please try again.', type: 'error' });
    }
  };

  return (
    <section className="relative w-full overflow-hidden hero-slider-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full max-w-[1400px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-center min-h-[400px] md:min-h-[650px] py-4 md:py-16">

          {/* Left Side Content: Swiper Slider */}
          <div className="lg:col-span-6 order-1 h-full flex items-center">
            <Swiper
              spaceBetween={0}
              slidesPerView={1}
              loop={true}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
              }}
              navigation={false}
              modules={[Autoplay, Pagination, Navigation]}
              className="hero-swiper w-full"
            >
              {bannerData.map((slide) => (
                <SwiperSlide key={slide.id}>
                  <div className="pr-0 lg:pr-8 py-0 md:py-6">
                    <h1 className="hero-title text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4 md:mb-5 text-[#FF5722]">
                      {slide.title}
                    </h1>
                    <p className="hero-text text-lg text-slate-800 font-medium mb-8 max-w-[90%] leading-relaxed">
                      {slide.text}
                    </p>

                    <div className="flex flex-row justify-center lg:justify-start gap-2 sm:gap-4 mb-0 md:mb-6 lg:mb-10 hero-buttons">
                      <Link href="#Products" className="hero-btn text-[12px] sm:text-[15px] px-4 sm:px-[30px] py-2 sm:py-[12px]">
                        Explore Products
                      </Link>
                      <Link href="#module" className="hero-btn-outline text-[12px] sm:text-[15px] px-4 sm:px-[30px] py-2 sm:py-[12px]">
                        Enquire Now
                      </Link>
                    </div>

                    {/* Bottom Features Bar */}
                    <div className="hidden md:flex items-center flex-wrap gap-4 mt-8">
                      <div className="flex items-center gap-3">
                        <div className="icon-box w-10 h-10 rounded-full border border-[#FF5722]/30 flex items-center justify-center text-[#FF5722] bg-[#FF5722]/10">
                          <ShieldCheck size={20} />
                        </div>
                        <div>
                          <h5 className="text-[14px] font-bold text-slate-900 mb-0">ISO Certified</h5>
                          <p className="text-[12px] text-slate-600 font-medium">Quality Assured</p>
                        </div>
                      </div>
                      <div className="w-px h-8 bg-gray-300 mx-2"></div>
                      <div className="flex items-center gap-3">
                        <div className="icon-box w-10 h-10 rounded-full border border-[#FF5722]/30 flex items-center justify-center text-[#FF5722] bg-[#FF5722]/10">
                          <Wrench size={20} />
                        </div>
                        <div>
                          <h5 className="text-[14px] font-bold text-slate-900 mb-0">Customized Design</h5>
                          <p className="text-[12px] text-slate-600 font-medium">Hospital Furniture</p>
                        </div>
                      </div>
                      <div className="w-px h-8 bg-gray-300 mx-2"></div>
                      <div className="flex items-center gap-3">
                        <div className="icon-box w-10 h-10 rounded-full border border-[#FF5722]/30 flex items-center justify-center text-[#FF5722] bg-[#FF5722]/10">
                          <Truck size={20} />
                        </div>
                        <div>
                          <h5 className="text-[14px] font-bold text-slate-900 mb-0">Pan India</h5>
                          <p className="text-[12px] text-slate-600 font-medium">Delivery Network</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Right Side Content: Enquiry Form */}
          <div className="lg:col-span-6 order-2 w-full lg:max-w-[520px] mx-auto lg:ml-auto relative z-30 mt-8 lg:mt-0 group">

            {/* Glowing background aura */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#FF5722] via-[#FF9800] to-[#FF5722] rounded-[24px] blur-xl opacity-30 group-hover:opacity-60 transition-opacity duration-500"></div>

            <div className="relative">
              {/* Overlapping Tag */}
              <div className="absolute -top-4 left-8 bg-gradient-to-r from-[#FF5722] to-[#e64a19] text-white text-[12px] font-black uppercase tracking-widest px-6 py-2 rounded-full shadow-[0_5px_15px_rgba(255,87,34,0.4)] z-20 transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                ⭐ ENQUIRE NOW
              </div>

              {/* Form Box */}
              <div className="bg-white rounded-[24px] shadow-2xl p-8 relative z-10 overflow-hidden border border-white/40">
                {/* Decorative background element */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#FF5722]/10 to-transparent rounded-bl-[100px] pointer-events-none"></div>

                <div className="relative z-10">
                  <h2 className="text-[#0f172a] text-[26px] font-black leading-tight mb-2 tracking-tight">
                    Get Factory Price <br /> <span className="text-[#FF5722]">For Your Order</span>
                  </h2>
                  <p className="text-slate-500 text-[14px] mb-6 font-medium bg-slate-100 inline-block px-3 py-1 rounded-full">(Direct from Manufacturer)</p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {status.message && (
                      <div className={`p-3 rounded-lg text-[13px] font-bold ${status.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {status.message}
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your Name*" required pattern="^[A-Za-z ]{2,60}$" title="Name must be 2-60 letters/spaces only." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-slate-800 placeholder-slate-400 focus:bg-white focus:border-[#FF5722] focus:ring-2 focus:ring-[#FF5722]/20 outline-hidden transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]" />
                      </div>
                      <div>
                        <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number*" required pattern="^(\+91[\s]?)?[6-9][0-9]{9}$" title="Enter a valid 10-digit Indian phone number." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-slate-800 placeholder-slate-400 focus:bg-white focus:border-[#FF5722] focus:ring-2 focus:ring-[#FF5722]/20 outline-hidden transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <input type="email" id="email" name="email" placeholder="Email Address" required value={formData.email} onChange={handleChange} pattern="^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$" title="Enter a valid email address." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-slate-800 placeholder-slate-400 focus:bg-white focus:border-[#FF5722] focus:ring-2 focus:ring-[#FF5722]/20 outline-hidden transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]" />
                      </div>
                      <div>
                        <input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="Your City*" required minLength={2} maxLength={150} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-slate-800 placeholder-slate-400 focus:bg-white focus:border-[#FF5722] focus:ring-2 focus:ring-[#FF5722]/20 outline-hidden transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]" />
                      </div>
                    </div>
                    <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Your Message..." rows={3} required minLength={10} maxLength={1000} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-[14px] text-slate-800 placeholder-slate-400 focus:bg-white focus:border-[#FF5722] focus:ring-2 focus:ring-[#FF5722]/20 outline-hidden resize-none transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]"></textarea>

                    <button type="submit" disabled={status.loading} className="w-full flex justify-center items-center bg-gradient-to-r from-[#1733cb] to-[#2563eb] hover:from-[#1e3a8a] hover:to-[#1d4ed8] text-white font-bold py-3.5 rounded-xl text-[16px] shadow-[0_5px_15px_rgba(37,99,235,0.4)] transition-all hover:-translate-y-1 mt-2 disabled:opacity-70 disabled:hover:translate-y-0">
                      {status.loading ? 'Submitting...' : 'Submit Enquiry'}
                      {!status.loading && <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>}
                    </button>
                  </form>
                </div>
              </div>
            </div>

            {/* Floating Call Button */}
            <div className="relative z-20 flex justify-center mt-[-20px]">
              <a href="tel:+917678285286" className="flex items-center justify-center w-[95%] sm:w-[85%] bg-gradient-to-r from-[#FF5722] to-[#FF9800] hover:from-[#e64a19] hover:to-[#f57c00] text-white shadow-[0_8px_20px_rgba(255,87,34,0.4)] font-black py-3.5 px-4 sm:px-6 rounded-full transition-all hover:-translate-y-1 border-2 border-white">
                <Phone className="h-5 w-5 mr-2 animate-bounce shrink-0" />
                <span className="text-[13px] sm:text-[15px] tracking-wide whitespace-nowrap">CALL NOW: +91 7678285286</span>
              </a>
            </div>
          </div>

        </div>
      </div>

      <style jsx>{`
        .hero-slider-section {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.65) 0%, rgba(255, 240, 230, 0.65) 100%), url('/images/banner/female-doctor-hospital-room.jpg');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
        }

        :global(.hero-btn),
        :global(.hero-btn-outline) {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 50px;
          font-weight: 700;
          text-decoration: none !important;
          transition: all 0.3s ease-in-out;
          cursor: pointer;
        }

        :global(.hero-btn) {
          background: linear-gradient(135deg, #FF5722 0%, #FF7043 45%, #FF9800 100%) !important;
          color: white !important;
          border: none !important;
          box-shadow: 0 4px 15px rgba(255, 87, 34, 0.3);
        }

        :global(.hero-btn:hover) {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(255, 87, 34, 0.4);
          filter: brightness(1.1);
        }

        :global(.hero-btn-outline) {
          color: #FF5722 !important;
          border: 2px solid #FF5722;
          background: transparent;
        }

        :global(.hero-btn-outline:hover) {
          color: #ffffff !important;
          background: #FF5722;
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(255, 87, 34, 0.25);
        }

        /* Swiper Overrides */
        :global(.hero-swiper) {
          padding-bottom: 40px !important;
        }
        :global(.hero-swiper .swiper-pagination) {
          bottom: 0px !important;
          text-align: left !important;
        }
        :global(.hero-swiper .swiper-pagination-bullet) {
          background: #FF5722;
          opacity: 0.3;
          width: 8px;
          height: 8px;
          margin: 0 4px !important;
        }
        :global(.hero-swiper .swiper-pagination-bullet-active) {
          opacity: 1;
          width: 24px;
          border-radius: 10px;
        }
        
        @media (max-width: 991px) {
          .hero-title {
            text-align: center;
            font-size: 28px;
            line-height: 1.2;
            padding: 0 10px;
          }
          .hero-text {
            text-align: center;
            font-size: 14px;
            line-height: 1.5;
            margin: 0 auto 24px;
            padding: 0 15px;
          }
          :global(.hero-swiper .swiper-pagination) {
            text-align: center !important;
          }
          .hero-buttons {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
