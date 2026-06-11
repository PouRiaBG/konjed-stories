import { AboutSection } from "./components/About";
import { FunFactsSection } from "./components/Facts";
import { GallerySection } from "./components/Gallery";
import { HeroSection } from "./components/Hero";
import { SignatureSection } from "./components/Sigature";
import { SeoStorySection } from "./components/Story";
import { SupportSection } from "./components/Support";

export const HomePage = () => {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SignatureSection />
      <GallerySection />
      <SupportSection />
      <SeoStorySection />
      <FunFactsSection />
    </>
  );
};
