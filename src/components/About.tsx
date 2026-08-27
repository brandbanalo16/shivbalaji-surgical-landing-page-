import { CheckCircle2, ShieldCheck, Clock, Award, Building2, Stethoscope } from "lucide-react";

export default function About() {
  const facilities = [
    "Hospitals",
    "Clinics",
    "Nursing Homes",
    "Diagnostic Centers",
    "Medical Institutions",
    "Healthcare Facilities"
  ];

  return (
    <section id="about" className="py-6 md:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-3xl transform -rotate-3 scale-105 z-0"></div>
            <div className="relative bg-slate-100 rounded-3xl overflow-hidden shadow-xl border border-slate-200 z-10 aspect-[4/3] flex items-center justify-center">
              {/* Fallback image placeholder if no real image provided */}
              <div className="text-center ">

                <p className="text-slate-500 font-medium">
                  <img src="./images/banner/about.png" alt="Shiv Balaji Surgical Facility" />
                </p>
              </div>

              {/* Premium Experience Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 md:right-auto md:w-auto bg-white/70 backdrop-blur-xl p-3 pr-8 rounded-[20px] shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/60 flex items-center gap-4 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgb(0,0,0,0.2)] transition-all duration-300 group overflow-hidden">
                {/* Subtle shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#FF5722] to-[#ea5f23] flex items-center justify-center text-white shadow-[0_4px_15px_rgba(255,87,34,0.4)] shrink-0">
                  <Award className="h-7 w-7" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="font-black text-[#0f172a] text-[20px] leading-tight tracking-tight">7+ Years of Experience</p>
                  <p className="text-[14.5px] text-slate-500 font-semibold leading-tight">Trusted Excellence</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary font-medium text-sm mb-6">
              <ShieldCheck className="h-4 w-4" />
              <span>About Our Company</span>
            </div>

            <h2 className="text-2xl md:text-4xl font-bold text-slate-900 mb-4 md:mb-6 tracking-tight leading-snug md:leading-tight">
              Trusted Hospital Furniture &amp; <span className="text-primary">Surgical Equipment</span> Manufacturer
            </h2>

            <p className="text-[15px] md:text-lg text-slate-600 mb-6 md:mb-8 leading-relaxed">
              With <strong>7+ Years of Experience</strong>, Shiv Balaji Surgical is a trusted{" "}
              <strong>Hospital Furniture &amp; Surgical Equipment Manufacturer</strong>{" "}
              offering a wide range of quality healthcare solutions. Partner with a
              reliable <strong>Hospital Furniture Manufacturer in Delhi</strong> for
              durable products, customized solutions, competitive pricing, and complete
              support for hospitals, clinics, and healthcare facilities.

            </p>


            <div className="mb-6 md:mb-10">
              <h3 className="font-semibold text-slate-900 mb-3 md:mb-4 text-[15px] md:text-lg">We Proudly Serve:</h3>
              <div className="grid grid-cols-2 gap-y-2 md:gap-y-3 gap-x-2 md:gap-x-4">
                {facilities.map((facility, index) => (
                  <div key={index} className="flex items-start md:items-center gap-1.5 md:gap-2">
                    <CheckCircle2 className="h-4 w-4 md:h-5 md:w-5 text-accent flex-shrink-0 mt-0.5 md:mt-0" />
                    <span className="text-slate-700 text-[13px] md:text-base leading-tight md:leading-normal">{facility}</span>
                  </div>
                ))}
              </div>
            </div>

            <a href="#module" className="inline-flex items-center justify-center rounded-full bg-slate-900 text-white px-6 md:px-8 py-2.5 md:py-3.5 text-[14px] md:text-base font-medium hover:bg-primary transition-colors shadow-lg hover:shadow-xl">
              Learn More About Us
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
