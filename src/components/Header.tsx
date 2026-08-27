"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import AppointmentModal from "./AppointmentModal";
import FloatingButtons from "./FloatingButtons";

export default function Header() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a');

      if (link && (link.getAttribute('href') === '#module' || link.getAttribute('href') === '/#module')) {
        e.preventDefault();
        e.stopPropagation();
        setIsModalOpen(true);
      }
    };

    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-[80px] items-center justify-between">

            {/* Logo */}
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center">
                <img src="/images/Logo/logo.png" alt="Shiv Balaji Surgical" className="h-[50px] w-auto object-contain" />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex flex-1 items-center justify-center space-x-8 text-[15px] font-bold text-slate-800">
              <Link href="#about" className="text-primary-orange transition-colors">About Us</Link>
              <Link href="#Categories" className="hover:text-primary-orange transition-colors">Top Categories</Link>
              <Link href="#Products" className="hover:text-primary-orange transition-colors">Our Products</Link>
              <Link href="#why-choose-us" className="hover:text-primary-orange transition-colors">Why Choose Us</Link>
              <Link href="#Testimonials" className="hover:text-primary-orange transition-colors">Our Testimonials</Link>
              <Link href="#footer" className="hover:text-primary-orange transition-colors">Contact Us</Link>
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center flex-shrink-0 space-x-3">
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center justify-center rounded btn-primary-gradient px-6 py-2.5 text-[15px] font-bold transition-colors shadow-sm cursor-pointer"
              >
                Get A Factory Price
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-1.5 text-slate-600 border border-slate-300 rounded-lg hover:text-primary-orange hover:border-primary-orange transition-colors focus:outline-hidden focus:ring-2 focus:ring-primary-orange/20 shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6 stroke-[2]" />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm lg:hidden transition-opacity" onClick={() => setIsMobileMenuOpen(false)}>
          <div
            className="fixed top-0 right-0 w-[85%] max-w-sm h-full bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-slate-100">
              <img src="/images/Logo/logo.png" alt="Shiv Balaji Surgical" className="h-[45px] w-auto object-contain" />
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 -mr-2 text-slate-500 hover:text-red-500 transition-colors">
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Drawer Links */}
            <div className="flex-1 overflow-y-auto py-2">
              <nav className="flex flex-col">
                {[
                  { name: 'About Us', href: '#about' },
                  { name: 'Top Categories', href: '#Categories' },
                  { name: 'Our Products', href: '#Products' },
                  { name: 'Why Choose Us', href: '#why-choose-us' },
                  { name: 'Our Testimonials', href: '#Testimonials' },
                  { name: 'Contact Us', href: '#footer' },
                ].map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="px-6 py-4 border-b border-slate-100/50 text-[16px] font-bold text-[#0f172a] hover:text-[#FF5722] hover:bg-slate-50 transition-colors flex items-center justify-between"
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Drawer Footer CTA */}
            <div className="p-6 border-t border-slate-100 pb-10">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsModalOpen(true);
                }}
                className="w-full bg-[#4db6ac] hover:bg-[#3d968d] text-white py-3.5 rounded-lg font-bold text-[16px] transition-colors shadow-sm cursor-pointer inline-flex items-center justify-center rounded btn-primary-gradient px-6 py-2.5 text-[15px] font-bold transition-colors shadow-sm cursor-pointer"
              >
                Get A Factory Price
              </button>
            </div>


          </div>
        </div>
      )}

      <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <FloatingButtons setShowModal={setIsModalOpen} />
    </>
  );
}
