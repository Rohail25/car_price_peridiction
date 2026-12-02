import { FinalCTA } from "@/components/home/FinalCTA";
import { HeroSection } from "@/components/home/HeroSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { WhyPlatform } from "@/components/home/WhyPlatform";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HowItWorks />
      <WhyPlatform />
      <FinalCTA />
    </>
  );
}
