import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PainPoints from "@/components/PainPoints";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import AiTutor from "@/components/AiTutor";
import RoiSection from "@/components/RoiSection";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import ArticleSection from "@/components/ArticleSection";
import Contact from "@/components/Contact";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <PainPoints />
        <HowItWorks />
        <Features />
        <AiTutor />
        <RoiSection />
        <Pricing />
        <Testimonials />
        <FinalCta />
        <ArticleSection />
        <Contact />

      </main>
      <Footer />
    </>
  );
}