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
import { getProducts } from "@/lib/shopify/products";

const items = [
  'effortless','joy','movement','urban living','playful','practical','lightness'
]

// Safety net only; Shopify webhooks refresh the product carousel
export const revalidate = 3600;

// Products tagged "badge:…" in Shopify (e.g. badge:new) come first in the carousel
const NEW_ARRIVALS = 8;

export default async function Home() {
  const products = await getProducts();
  const featured = [...products]
    .sort((a, b) => Number(b.tags.some((t) => t.startsWith('badge:'))) - Number(a.tags.some((t) => t.startsWith('badge:'))))
    .slice(0, NEW_ARRIVALS);

  return (
    <div>
      <Hero/>
      <InfoGrid/>
      <MovingItems items={items}/>
      <BelieveSection/>
      <CollectionSection/>
      <TheCollections products={featured}/>
      <MaterialSection/>
      <HowItWorksSection/>
      <GallerySection/>
      <LastBannerSection/>
    </div>
  );
}
