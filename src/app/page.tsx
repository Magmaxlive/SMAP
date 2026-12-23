import BelieveSection from "@/components/homepage/BelieveSection";
import CollectionSection from "@/components/homepage/CollectionSection";
import GallerySection from "@/components/homepage/GallerySection";
import Hero from "@/components/homepage/Hero";
import HowItWorksSection from "@/components/homepage/HowItWorksSection";
import InfoGrid from "@/components/homepage/InfoGrid";
import LastBannerSection from "@/components/homepage/LastBannerSection";
import MaterialSection from "@/components/homepage/MaterialSection";
import MovingItems from "@/components/homepage/MovingItems";
import TheCollections from "@/components/homepage/TheCollections";
import Image from "next/image";

const items = [
  'effortless','joy','movement','urban living','playful','practical','lightness'
]

export default function Home() {
  return (
    <div>
      <Hero/>
      <InfoGrid/>
      <MovingItems items={items}/>
      <BelieveSection/>
      <CollectionSection/>
      <TheCollections/>
      <MaterialSection/>
      <HowItWorksSection/>
      <GallerySection/>
      <LastBannerSection/>
    </div>
  );
}
