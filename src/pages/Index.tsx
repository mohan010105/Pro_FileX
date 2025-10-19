import Navigation from "@/components/Navigation";
import Hero3D from "@/components/Hero3D";
import FeatureCards from "@/components/FeatureCards";
import HowItWorks from "@/components/HowItWorks";
import StatsBanner from "@/components/StatsBanner";
import FooterCTA from "@/components/FooterCTA";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero3D />
      <FeatureCards />
      <HowItWorks />
      <StatsBanner />
      <FooterCTA />
    </div>
  );
};

export default Index;
