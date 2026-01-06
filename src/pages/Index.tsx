import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { JourneySection } from "@/components/home/JourneySection";
import { BenefitsPreview } from "@/components/home/BenefitsPreview";
import { ResultsGallery } from "@/components/home/ResultsGallery";
import { TrustSection } from "@/components/home/TrustSection";
import { CTASection } from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <JourneySection />
      <BenefitsPreview />
      <ResultsGallery />
      <TrustSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
