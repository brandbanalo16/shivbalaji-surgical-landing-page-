import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="bg-slate-50 min-h-[calc(100vh-80px)] py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 md:p-12">
          <div className="text-center mb-10 border-b border-slate-100 pb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
              Privacy Policy
            </h1>
            <p className="text-sm text-slate-500 mb-3">
              Last updated: August 13, 2021
            </p>
            <p className="text-[15px] text-slate-600">
              Please read this privacy policy carefully before using Our Service.
            </p>
          </div>
          
          <div className="prose prose-slate max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-p:text-slate-700 prose-p:text-[15px] prose-li:text-[15px] prose-li:text-slate-700 prose-a:text-[#1e88e5] hover:prose-a:text-[#1565c0] prose-a:no-underline">
            <p className="text-slate-600 mb-6 leading-relaxed">
              At <strong>Shiv Balaji Surgical</strong>, accessible from our website, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by us and how we use it.
            </p>

            <h3 className="text-xl font-bold text-slate-800 mt-8 mb-4">1. Information We Collect</h3>
            <p className="text-slate-600 mb-6 leading-relaxed">
              The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information.
              If you contact us directly, we may receive additional information about you such as your name, email address, phone number, the contents of the message and/or attachments you may send us.
            </p>

            <h3 className="text-xl font-bold text-slate-800 mt-8 mb-4">2. How We Use Your Information</h3>
            <p className="text-slate-600 mb-4 leading-relaxed">
              We use the information we collect in various ways, including to:
            </p>
            <ul className="list-disc pl-6 text-slate-600 mb-6 space-y-2 leading-relaxed">
              <li>Provide, operate, and maintain our website;</li>
              <li>Improve, personalize, and expand our website;</li>
              <li>Understand and analyze how you use our website;</li>
              <li>Develop new products, services, features, and functionality;</li>
              <li>Communicate with you, either directly or through one of our partners, including for customer service.</li>
            </ul>

            <h3 className="text-xl font-bold text-slate-800 mt-8 mb-4">3. Log Files</h3>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Shiv Balaji Surgical follows a standard procedure of using log files. These files log visitors when they visit websites. The information collected by log files include internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks.
            </p>
            
            <h3 className="text-xl font-bold text-slate-800 mt-8 mb-4">4. Consent</h3>
            <p className="text-slate-600 mb-6 leading-relaxed">
              By using our website, you hereby consent to our Privacy Policy and agree to its terms.
            </p>

            <h2 className="text-xl mt-8 mb-4">Contact Us</h2>
            <p className="mb-4">
              If you have any questions about these Terms and Conditions, You can contact us:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Email Id :-</strong> <a href="mailto:shivbalajisurgical@gmail.com">shivbalajisurgical@gmail.com</a></li>
              <li><strong>Contact no :-</strong> <a href="tel:+917678285286">7678285286</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
