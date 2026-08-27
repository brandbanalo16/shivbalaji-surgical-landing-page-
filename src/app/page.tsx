import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import RangesGallery from "@/components/RangesGallery";
import TopProductGallery from "@/components/TopProductGallery";
import WhyChooseUs from "@/components/WhyChooseUs";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <RangesGallery />
      <TopProductGallery />
      <Team />
      <WhyChooseUs />
      <Testimonials />
    </>
  );
}
