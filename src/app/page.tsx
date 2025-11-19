import CTA from "@/components/CTA";
import DeveloperSection from "@/components/DeveloperSection";
import FeatureCards from "@/components/FeatureCards";
import Footer from "@/components/Footer";
import HeroClients from "@/components/HeroClients";
import HeroSection from "@/components/HeroSection";
import IndustryTabs from "@/components/IndustryTabs";
import NotDeveloper from "@/components/NotDeveloper";
import NoticBanner from "@/components/NoticBanner";
import PromoHeroSection from "@/components/PromoHeroSection";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <NoticBanner />
      <section className="relative bg-gradient-to-b from-white to-[#f1f5fa] py-12">
        <HeroSection />
        <HeroClients />
      </section>

      <PromoHeroSection />
      <IndustryTabs />
      <FeatureCards />
      <DeveloperSection />
      <NotDeveloper />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}
