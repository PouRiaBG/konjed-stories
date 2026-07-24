import { AboutSection } from "./components/About";
import { FunFactsSection } from "./components/Facts";
import { GallerySection } from "./components/Gallery";
import { HeroSection } from "./components/Hero";
import { SignatureSection } from "./components/Signature";
import { SeoStorySection } from "./components/Story";
import { SupportSection } from "./components/Support";
import type { SiteCopy } from "@/src/lib/localized-content";

export const HomePage = ({ copy }: { copy: SiteCopy }) => {
  const homeCopy = copy.home;

  return (
    <>
      <HeroSection copy={homeCopy.hero} />
      <AboutSection copy={homeCopy.about} />
      <SignatureSection copy={homeCopy.signature} />
      <GallerySection copy={homeCopy.gallery} />
      <SupportSection copy={homeCopy.support} />
      <SeoStorySection copy={homeCopy.story} />
      <FunFactsSection copy={homeCopy.facts} />
    </>
  );
};
