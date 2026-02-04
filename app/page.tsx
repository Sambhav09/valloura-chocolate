import LandingHero from "./components/LandingHero";
import AboutChocolate from "./components/AboutChocolate";
import ProductShowcase from "./components/ProductShowcase";
import BrandStory from "./components/BrandStory";

export default function Home() {
  return (
    <main className="relative w-full">
      {/* Scroll Sequence Container */}
      <LandingHero />

      {/* Static Content Sections */}
      <div className="relative z-10 bg-veloura-dark">
        <AboutChocolate />
        <ProductShowcase />
        <BrandStory />
      </div>
    </main>
  );
}
