"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight } from "lucide-react";

export default function Team() {
  const [activeCertificate, setActiveCertificate] = useState(0);
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const [status, setStatus] = useState({ loading: false, message: '', type: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ loading: true, message: '', type: '' });

    // Client-side phone normalization
    let phoneStr = formData.phone.trim();
    if (phoneStr.startsWith('+91')) phoneStr = phoneStr.slice(3).trim();

    try {
      const res = await fetch('/api/send-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formName: 'Certification Form',
          name: formData.name,
          email: formData.email,
          phone: phoneStr,
          subject: formData.city,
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

  /* ==========================================
     CERTIFICATES
  ========================================== */

  const certificates = [
    {
      id: 1,
      image: "/images/certificates/certificate-1.png",
      title: "ISO 14001:2015",
    },
    {
      id: 2,
      image: "/images/certificates/certificate-2.png",
      title: "Manufacturing Certification",
    },
    {
      id: 3,
      image: "/images/certificates/certificate-3.png",
      title: "ISO 13485:2016",
    },
    {
      id: 4,
      image: "/images/certificates/certificate-4.png",
      title: "ISO 9001:2015",
    },
    {
      id: 5,
      image: "/images/certificates/certificate-5.png",
      title: "GMP Certification",
    },
  ];

  /* ==========================================
     CERTIFICATE NAVIGATION
  ========================================== */

  const nextCertificate = () => {
    setActiveCertificate((prev) => (prev + 1) % certificates.length);
  };

  const previousCertificate = () => {
    setActiveCertificate(
      (prev) => (prev - 1 + certificates.length) % certificates.length
    );
  };

  // Autoscroll functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveCertificate((prev) => (prev + 1) % certificates.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [certificates.length]);

  return (
    <section className="py-6 md:py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1300px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">

          {/* =====================================
              LEFT - CERTIFICATES
          ===================================== */}
          <div className="flex flex-col">
            {/* Header */}
            <div className="mb-4 md:mb-12 text-center md:text-left flex flex-col md:block items-center">
              <div className="inline-flex items-center gap-2 text-[#FF5722] font-extrabold text-[11px] md:text-sm tracking-widest uppercase mb-2 md:mb-4">
                <Sparkles className="w-3 h-3 md:w-4 md:h-4" />
                <span>Achievements & Certification</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-[#1e293b] tracking-tight mb-3 md:mb-4 leading-tight">
                Quality You Can Trust
              </h2>
              <p className="text-[14px] md:text-lg text-slate-600 leading-relaxed max-w-lg">
                Our commitment to quality is reflected in our manufacturing standards,
                certifications, and continuous quality inspection processes.
              </p>
            </div>

            {/* Certificates Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
              {[0, 1].map((offset) => {
                const certIndex = (activeCertificate + offset) % certificates.length;
                const cert = certificates[certIndex];
                return (
                  <div key={`${cert.id}-${offset}`} className={`bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex-col ${offset === 1 ? 'hidden md:flex' : 'flex'}`}>
                    <a href="#module" className="bg-slate-50 p-4 flex items-center justify-center aspect-[4/5] relative block cursor-pointer">
                      <Image
                        src={cert.image}
                        alt={cert.title}
                        fill
                        className="object-contain p-4 drop-shadow-sm"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </a>
                    <div className="bg-white border-t border-gray-100 p-4 text-center mt-auto">
                      <span className="text-[#1e293b] font-bold text-sm md:text-base">
                        {cert.title}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center justify-center gap-6 mt-6 md:mt-12">
              <div className="h-[1px] w-16 bg-slate-200"></div>

              <button
                type="button"
                className="w-14 h-14 rounded-full bg-white border border-slate-100 shadow-[0_4px_15px_rgba(0,0,0,0.05)] flex items-center justify-center text-[#FF5722] hover:bg-gradient-to-r hover:from-[#FF5722] hover:to-[#FF9800] hover:text-white transition-all transform hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(255,87,34,0.3)]"
                onClick={previousCertificate}
                aria-label="Previous certificate"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                type="button"
                className="w-14 h-14 rounded-full bg-white border border-slate-100 shadow-[0_4px_15px_rgba(0,0,0,0.05)] flex items-center justify-center text-[#FF5722] hover:bg-gradient-to-r hover:from-[#FF5722] hover:to-[#FF9800] hover:text-white transition-all transform hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(255,87,34,0.3)]"
                onClick={nextCertificate}
                aria-label="Next certificate"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              <div className="h-[1px] w-16 bg-slate-200"></div>
            </div>
          </div>

          {/* =====================================
              RIGHT - INQUIRY FORM
          ===================================== */}
          <div className="bg-white rounded-3xl p-5 sm:p-8 md:p-10 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] h-fit flex flex-col relative overflow-hidden">
            {/* Subtle background decoration */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-orange-50/50 blur-3xl pointer-events-none"></div>

            {/* Header */}
            <div className="flex items-start justify-between pb-4 md:pb-6 mb-4 md:mb-6 gap-4 border-b border-slate-100/60 relative z-10">
              <div>
                <h2 className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight">
                  Start Your Inquiry
                </h2>
              </div>
            </div>

            {/* Form */}
            <div className="w-full relative z-10">
              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 md:space-y-5">
                {status.message && (
                  <div className={`p-3 rounded-xl text-[13px] md:text-sm font-bold mb-4 ${status.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {status.message}
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5">
                  <div>
                    <label htmlFor="name" className="block text-[13px] md:text-sm font-bold text-slate-700 mb-1 md:mb-2">Name <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Enter Your Full Name"
                      required
                      pattern="^[A-Za-z ]{2,60}$"
                      title="Name must be 2-60 letters/spaces only."
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full rounded-xl bg-slate-50 focus:bg-white focus:border-[#F07A00] focus:ring-2 focus:ring-[#F07A00]/20 py-2.5 px-3 md:py-3 md:px-4 border border-slate-200 text-slate-700 transition-all outline-hidden text-[13px] md:text-sm shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)] placeholder-slate-400"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-[13px] md:text-sm font-bold text-slate-700 mb-1 md:mb-2">Phone No. <span className="text-red-500">*</span></label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="Enter Your Phone No."
                      required
                      pattern="^(\+91[\s]?)?[6-9][0-9]{9}$"
                      title="Enter a valid 10-digit Indian phone number."
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full rounded-xl bg-slate-50 focus:bg-white focus:border-[#F07A00] focus:ring-2 focus:ring-[#F07A00]/20 py-2.5 px-3 md:py-3 md:px-4 border border-slate-200 text-slate-700 transition-all outline-hidden text-[13px] md:text-sm shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)] placeholder-slate-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5">
                  <div>
                    <label htmlFor="email" className="block text-[13px] md:text-sm font-bold text-slate-700 mb-1 md:mb-2">Email <span className="text-red-500">*</span></label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="Enter Your Email Address"
                      required
                      pattern="^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$"
                      title="Enter a valid email address."
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full rounded-xl bg-slate-50 focus:bg-white focus:border-[#F07A00] focus:ring-2 focus:ring-[#F07A00]/20 py-2.5 px-3 md:py-3 md:px-4 border border-slate-200 text-slate-700 transition-all outline-hidden text-[13px] md:text-sm shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)] placeholder-slate-400"
                    />
                  </div>

                  <div>
                    <label htmlFor="city" className="block text-[13px] md:text-sm font-bold text-slate-700 mb-1 md:mb-2">City <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      placeholder="Enter Your City"
                      required
                      minLength={2}
                      maxLength={150}
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full rounded-xl bg-slate-50 focus:bg-white focus:border-[#F07A00] focus:ring-2 focus:ring-[#F07A00]/20 py-2.5 px-3 md:py-3 md:px-4 border border-slate-200 text-slate-700 transition-all outline-hidden text-[13px] md:text-sm shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)] placeholder-slate-400"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-[13px] md:text-sm font-bold text-slate-700 mb-1 md:mb-2">Message <span className="text-red-500">*</span></label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    placeholder="Tell Us About Your Requirements"
                    required
                    minLength={10}
                    maxLength={1000}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full rounded-xl bg-slate-50 focus:bg-white focus:border-[#F07A00] focus:ring-2 focus:ring-[#F07A00]/20 py-2.5 px-3 md:py-3 md:px-4 border border-slate-200 text-slate-700 transition-all resize-none outline-hidden text-[13px] md:text-sm shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)] placeholder-slate-400"
                  ></textarea>
                </div>

                <button type="submit" disabled={status.loading} className="w-full flex justify-center items-center py-3 md:py-4 px-6 rounded-xl shadow-[0_8px_20px_rgba(240,122,0,0.2)] hover:shadow-[0_10px_25px_rgba(240,122,0,0.3)] text-[14px] md:text-[16px] font-black text-white bg-gradient-to-r from-[#F07A00] to-[#FF9800] hover:from-[#E06900] hover:to-[#F08A00] transition-all transform hover:-translate-y-1 mt-4 md:mt-6 tracking-wide disabled:opacity-70 disabled:hover:translate-y-0">
                  {status.loading ? 'SUBMITTING...' : 'SUBMIT NOW'}
                  {!status.loading && <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5 stroke-[2.5]" />}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
