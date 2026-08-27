"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, X, ChevronDown, ArrowRight } from "lucide-react";

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AppointmentModal({ isOpen, onClose }: AppointmentModalProps) {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', city: '', message: '' });
  const [status, setStatus] = useState({ loading: false, message: '', type: '' });
  const router = useRouter();

  if (!isOpen) return null;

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

    // Client-side phone normalization
    let phoneStr = formData.phone.trim();
    if (phoneStr.startsWith('+91')) phoneStr = phoneStr.slice(3).trim();

    try {
      const res = await fetch('/api/send-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formName: 'Module Form',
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
          onClose();
          setStatus({ loading: false, message: '', type: '' });
          router.push("/thank-you");
        }, 1500);
      } else {
        setStatus({ loading: false, message: data.message, type: 'error' });
      }
    } catch (err) {
      setStatus({ loading: false, message: 'Unable to submit your enquiry. Please try again.', type: 'error' });
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="relative w-full max-w-5xl max-h-[95vh] overflow-y-auto md:overflow-hidden bg-white rounded-[24px] shadow-2xl flex flex-col md:flex-row animate-in zoom-in-95 duration-300 scale-100">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 md:top-4 md:right-4 z-50 w-9 h-9 md:w-10 md:h-10 flex items-center justify-center bg-white/90 backdrop-blur-md rounded-full shadow-md text-slate-500 hover:text-red-500 hover:bg-white transition-all border border-slate-200"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side - Visuals & Value Prop */}
        <div className="md:w-[45%] relative hidden md:flex flex-col justify-end p-8 lg:p-12 overflow-hidden bg-slate-900">
          {/* Background Image with Gradient Overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/images/banner/female-doctor-hospital-room.jpg')" }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-slate-900/30"></div>

          <div className="relative z-10">
            <div className="inline-block px-3.5 py-1.5 bg-[#FF5722] rounded-full mb-4 shadow-[0_4px_10px_rgba(255,87,34,0.3)]">
              <span className="text-white font-black text-xs tracking-widest uppercase drop-shadow-sm">Expert Consultation</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-black text-white leading-tight mb-4">
              Premium Hospital Furniture & Equipment
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed mb-8">
              Connect with our experts to discuss your requirements. We provide ISO certified, highly durable, and cost-effective medical furniture solutions.
            </p>

            <ul className="space-y-3 mb-8">
              {[
                "100% Quality Assured Products",
                "ISO & GMP Certified Manufacturing",
                "Bulk Ordering & Pan-India Delivery"
              ].map((point, idx) => (
                <li key={idx} className="flex items-center text-slate-200 text-sm font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#FF5722] mr-3 shrink-0" />
                  {point}
                </li>
              ))}
            </ul>

            <div className="pt-6 border-t border-white/10 flex items-center gap-4">
              <div>
                <a href="https://wa.me/917678285286" target="_blank" rel="noreferrer" className="flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] text-white hover:scale-110 transition-transform shadow-lg">
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                </a>
              </div>
              <div>
                <p className="text-[12px] text-slate-500 font-medium">Chat with us</p>
                <p className="text-white font-bold text-sm">+91 7678285286</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="md:w-[55%] p-4 sm:p-6 lg:p-12 flex flex-col justify-center bg-white">
          <div className="mb-3 md:mb-8 text-center md:text-left">
            <h3 className="text-[20px] md:text-[28px] font-black text-slate-900 mb-0.5 md:mb-2">Request a Call Back</h3>
            <p className="text-slate-500 text-[11px] md:text-sm hidden sm:block">Fill out the form below and our sales team will get back to you shortly.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-2.5 md:space-y-5">
            <div className="grid grid-cols-2 gap-2.5 md:gap-5">
              <div>
                <label className="block text-[10px] md:text-xs font-bold text-slate-700 mb-1 uppercase tracking-wide">Full Name <span className="text-red-500">*</span></label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} pattern="^[A-Za-z ]{2,60}$" title="Name must be 2-60 letters/spaces only." className="w-full rounded-lg md:rounded-xl bg-slate-50 border border-slate-200 px-3 md:px-4 py-2 md:py-3 text-[13px] md:text-sm focus:bg-white focus:ring-2 focus:ring-[#FF5722]/20 focus:border-[#FF5722] outline-hidden transition-all shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)]" placeholder="John Doe" required />
              </div>
              <div>
                <label className="block text-[10px] md:text-xs font-bold text-slate-700 mb-1 uppercase tracking-wide">City <span className="text-red-500">*</span></label>
                <input type="text" name="city" value={formData.city} onChange={handleChange} minLength={2} maxLength={150} className="w-full rounded-lg md:rounded-xl bg-slate-50 border border-slate-200 px-3 md:px-4 py-2 md:py-3 text-[13px] md:text-sm focus:bg-white focus:ring-2 focus:ring-[#FF5722]/20 focus:border-[#FF5722] outline-hidden transition-all shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)]" placeholder="New Delhi" required />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 md:gap-5">
              <div>
                <label className="block text-[10px] md:text-xs font-bold text-slate-700 mb-1 uppercase tracking-wide">Phone Number <span className="text-red-500">*</span></label>
                <div className="flex rounded-lg md:rounded-xl border border-slate-200 overflow-hidden focus-within:ring-2 focus-within:ring-[#FF5722]/20 focus-within:border-[#FF5722] transition-all shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)] focus-within:bg-white bg-slate-50">
                  <div className="border-r border-slate-200 px-2 md:px-3 py-2 md:py-3 flex items-center text-[12px] md:text-sm text-slate-600 font-bold bg-slate-100">
                    +91 <ChevronDown className="w-2.5 h-2.5 ml-0.5 md:w-3 md:h-3 md:ml-1" />
                  </div>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} pattern="^(\+91[\s]?)?[6-9][0-9]{9}$" title="Enter a valid 10-digit Indian phone number." className="flex-1 bg-transparent px-3 py-2 md:py-3 text-[13px] md:text-sm outline-hidden" placeholder="98765 43210" required />
                </div>
              </div>
              <div className="hidden sm:block">
                <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">Email Address <span className="text-red-500">*</span></label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} pattern="^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$" title="Enter a valid email address." className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm focus:bg-white focus:ring-2 focus:ring-[#FF5722]/20 focus:border-[#FF5722] outline-hidden transition-all shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)]" placeholder="john@hospital.com" required />
              </div>
            </div>

            <div>
              <label className="block text-[10px] md:text-xs font-bold text-slate-700 mb-1 uppercase tracking-wide">Your Requirements <span className="text-red-500">*</span></label>
              <textarea name="message" value={formData.message} onChange={handleChange} minLength={10} maxLength={1000} required className="w-full rounded-lg md:rounded-xl bg-slate-50 border border-slate-200 px-3 md:px-4 py-2 md:py-3 text-[13px] md:text-sm focus:bg-white focus:ring-2 focus:ring-[#FF5722]/20 focus:border-[#FF5722] outline-hidden transition-all resize-none shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)]" rows={2} placeholder="Tell us what you're looking for..."></textarea>
            </div>

            <button type="submit" disabled={status.loading} className="w-full flex justify-center items-center py-2.5 md:py-3.5 px-6 rounded-lg md:rounded-xl shadow-[0_8px_20px_rgba(255,87,34,0.25)] hover:shadow-[0_10px_25px_rgba(255,87,34,0.35)] text-[14px] md:text-base font-black text-white bg-gradient-to-r from-[#FF5722] to-[#FF9800] hover:from-[#E64A19] hover:to-[#F57C00] transition-all transform hover:-translate-y-1 mt-1 md:mt-2 disabled:opacity-70 disabled:hover:translate-y-0">
              {status.loading ? (
                "Processing..."
              ) : (
                <>
                  Submit Inquiry <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5 stroke-[2.5]" />
                </>
              )}
            </button>

            {status.message && (
              <div className={`p-2 md:p-4 rounded-lg md:rounded-xl border text-center animate-in fade-in slide-in-from-bottom-2 duration-300 mt-2 md:mt-4 ${status.type === 'success' ? 'bg-green-50 border-green-100 text-green-700' : 'bg-red-50 border-red-100 text-red-700'}`}>
                <p className="text-[12px] md:text-sm font-bold flex items-center justify-center gap-1.5 md:gap-2">
                  <CheckCircle2 className={`w-4 h-4 md:w-5 md:h-5 ${status.type === 'success' ? '' : 'hidden'}`} /> {status.message}
                </p>
              </div>
            )}
          </form>
        </div>

      </div>
    </div>
  );
}
