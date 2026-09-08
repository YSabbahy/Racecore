import Hero from "../components/Hero";
import Categories from "../components/Categories";
import ProductSection from "../components/ProductSection";
import Reviews from "../components/Reviews";
import ProSelection from "../components/ProSelection";
import RaceProtocols from "../components/RaceProtocols";
import Services from "../components/Services";
import useSEO from "../hooks/useSEO";

export default function Home() {
  useSEO({
    description:
      "RaceCore — precision-engineered superbikes, race-ready gear, and performance parts.",
  });

  return (
    <>
      <Hero />
      <Categories />
      <ProductSection />
      <Reviews />
      <ProSelection />
      <RaceProtocols />
      <Services />
    </>
  );
}
