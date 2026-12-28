import DarkButton from "../common/DarkButton"
import LightButton from "../common/LightButton"
import Image from "next/image"


const Content = {
    eyebrow : 'Paper furniture · Est. 1968, Kerala',
    title : <>Live <br/> lightly</>,
    paragraph:'Furniture in printed corrugated and honeycomb board. It packs flat, slots together without tools and goes in the recycling when life moves on.',
    image : {
        src : '/images/hero.webp',
        cardDescription : 'Lounge Chaise, lifted with one hand',
        cardNumber : 1,
    }
}

const Hero = () => {
  return (
    <div className='py-15 px-8'>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            {/* first coloumn */}
            <div className="flex flex-col items-start gap-8">
                <div className="flex flex-col gap-4">
                    <h3 className="uppercase text-xs text-muted tracking-wider font-semibold">{Content.eyebrow}</h3>
                    <h1 className="font-black text-[clamp(5rem,13vw,12rem)] leading-[0.95] tracking-tighter font-display">{Content.title}<span className="text-kraft">.</span></h1>
                </div>

                {/* paragraph and buttons */}
                <div className="grid grid-cols-1  gap-6 tablet:mt-4">
                    <p className="text-ink max-w-md">
                        {Content.paragraph}
                    </p>

                    <div className="flex flex-wrap gap-3 items-end">
                        <DarkButton label="shop the collection" link="/#shop" />
                        <LightButton label="the material" link="/#material"/>
                    </div>
                </div>
            </div>

            {/* second coloumn */}

            <div className="relative aspect-square md:aspect-[4/5]">
                <Image src={Content.image.src} alt="hero image" fill sizes="(min-width:1344px) 616px, (min-width:768px) 50vw, 100vw" className="object-cover" />
                <div className="flex gap-2 items-center absolute bottom-3 left-3 bg-paper text-ink p-2 px-3 rounded-full text-xs font-medium"> <span className="bg-mint inline-flex  min-w-5 h-5 justify-center items-center text-ink rounded-full">{Content.image.cardNumber}</span> {Content.image.cardDescription}</div>
            </div>
        </div>
    </div>
  )
}

export default Hero
