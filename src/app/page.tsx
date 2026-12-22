import BelieveSection from "@/components/homepage/BelieveSection";
import Hero from "@/components/homepage/Hero";
import InfoGrid from "@/components/homepage/InfoGrid";
import MovingItems from "@/components/homepage/MovingItems";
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
    </div>
  );
}
