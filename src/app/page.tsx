import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { FeaturesGrid } from '@/components/FeaturesGrid';
import { WhyChooseSection } from '@/components/WhyChooseSection';
import { PricingSection } from '@/components/PricingSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      <Navbar />
      <HeroSection />
      <FeaturesGrid />
      <WhyChooseSection />
      <PricingSection />
      <ProjectsSection />
      <Footer />
    </div>
  );
}
