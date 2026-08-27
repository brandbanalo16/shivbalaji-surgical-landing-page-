"use client";

import React from 'react';
import { Star } from 'lucide-react';

const GoogleLogo = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

const getInitials = (name: string) => {
  return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
};

const getAvatarColor = (initials: string) => {
  const colors = [
    'bg-blue-500', 'bg-red-500', 'bg-green-500', 'bg-yellow-500',
    'bg-indigo-500', 'bg-purple-500', 'bg-pink-500', 'bg-teal-500'
  ];
  let sum = 0;
  for (let i = 0; i < initials.length; i++) {
    sum += initials.charCodeAt(i);
  }
  return colors[sum % colors.length];
};

interface Review {
  id: number;
  name: string;
  text: string;
  rating: number;
}

const reviewsRow1: Review[] = [
  { id: 1, name: "Ashish Soni", rating: 5, text: "Very satisfied with Shiv Balaji Surgical's products. The quality is excellent, the pricing is reasonable, and their products provide a reliable option for hospital requirements." },
  { id: 2, name: "Rohit Raw", rating: 5, text: "Excellent-quality medical furniture with reliable performance. Very satisfied with the overall product quality and timely delivery across our new clinic setups." },
  { id: 3, name: "Nitin Upadhye", rating: 4, text: "My experience was generally positive. The quality of the ICU beds is fantastic. Customer service was helpful in guiding us through the bulk order process." },
  { id: 4, name: "Customer Review", rating: 5, text: "Great experience with Shiv Balaji Surgical. High-quality products, timely delivery, and excellent support. One of the most trusted medical furniture manufacturers in India." },
  { id: 5, name: "Dr. Ananya Sharma", rating: 5, text: "We have furnished our entire new wing with their ward beds and overbed tables. Outstanding durability and the finish is premium. Highly recommended!" },
];

const reviewsRow2: Review[] = [
  { id: 6, name: "Avanish Kakkar", rating: 5, text: "A positive experience. The company focuses on quality products and reliable manufacturing services. The examination couches are incredibly sturdy." },
  { id: 7, name: "Ayaan Zenith", rating: 5, text: "They offer quality healthcare products along with dependable service and support. A great option for hospital procurement and bulk healthcare business opportunities." },
  { id: 8, name: "Ruchi Sharma", rating: 4, text: "A good experience with Shiv Balaji Surgical. The company provides premium hospital furniture and strives to deliver reliable service to its clients across the country." },
  { id: 9, name: "Raja Sanyal", rating: 5, text: "The products are excellent and the delivery has been on time. The semi-fowler beds are exactly as described and provide great comfort to the patients." },
  { id: 10, name: "Priya Desai", rating: 5, text: "Impressive craftsmanship! The pediatric beds are safe, visually appealing for children's wards, and very easy to maintain. Great job by the team." },
];

const ReviewCard = ({ review }: { review: Review }) => {
  const initials = getInitials(review.name);
  const bgColor = getAvatarColor(initials);

  return (
    <a href="#module" className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-slate-100 w-[380px] md:w-[420px] h-[220px] flex-shrink-0 mx-3 flex flex-col hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.1)] transition-shadow block cursor-pointer text-left">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`${bgColor} text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shrink-0`}>
            {initials}
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-[15px]">{review.name}</h4>
            <div className="flex items-center gap-1 mt-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-3.5 h-3.5 ${i < review.rating ? 'fill-[#FBBC05] text-[#FBBC05]' : 'fill-slate-200 text-slate-200'}`} />
              ))}
            </div>
          </div>
        </div>
        <GoogleLogo />
      </div>
      <p className="text-slate-600 text-[14.5px] leading-relaxed flex-grow">
        {review.text}
      </p>
    </a>
  );
};

export default function Testimonials() {
  // Double the arrays for seamless infinite scroll
  const row1 = [...reviewsRow1, ...reviewsRow1];
  const row2 = [...reviewsRow2, ...reviewsRow2];

  return (
    <section id="Testimonials" className="py-[50px] md:py-20 bg-slate-50 overflow-hidden relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-6 md:mb-16 text-center z-10 relative">
        <div className="inline-block border border-[#FF5722]/30 bg-[#FF5722]/10 text-[#FF5722] font-extrabold text-[11px] tracking-widest uppercase px-4 py-1.5 rounded-full mb-3 md:mb-4">
          TESTIMONIALS
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-[#1e293b] tracking-tight">
          What Our Clients Say
        </h2>
      </div>

      {/* Fade masks for edges */}
      <div className="absolute left-0 top-0 bottom-0 w-12 md:w-32 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-12 md:w-32 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none"></div>

      <div className="flex flex-col gap-6 relative z-0">
        {/* Row 1 - Scrolls Left */}
        <div className="flex w-max animate-scroll-left">
          {row1.map((review, idx) => (
            <ReviewCard key={`${review.id}-${idx}`} review={review} />
          ))}
        </div>

      </div>
    </section>
  );
}
