import Link from 'next/link';

export default function ThankYou() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center p-4 font-sans">
      <div className="bg-white rounded-3xl p-10 md:p-14 max-w-lg w-full text-center shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)]">
        {/* Success Icon */}
        <div className="w-24 h-24 bg-[#FFF7ED] rounded-full flex items-center justify-center mx-auto mb-8">
          <svg
            className="w-12 h-12 text-[#F97316]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#1F2937] mb-4">
          Thank You!
        </h1>

        {/* Message */}
        <p className="text-gray-500 text-[15px] md:text-base leading-relaxed mb-10">
          Your enquiry has been successfully submitted. Our team at{' '}
          <strong className="text-[#F97316] font-semibold">
            Shiv Balaji Surgical
          </strong>{' '}
          will get back to you shortly.
        </p>

        {/* Button */}
        <a
          href="https://shivbalajisurgicals.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-[#F97316] hover:bg-[#EA580C] text-white font-bold py-4 px-10 rounded-xl transition-colors duration-300 w-full sm:w-auto"
        >
          Go to Website
        </a>
      </div>
    </div>
  );
}
