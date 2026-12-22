import DarkButton from "../common/DarkButton"
import LightButton from "../common/LightButton"


const Content = {
    eyebrow : 'Paper furniture · Est. 1968, Kerala',
    title : <>Live <br/> lightly</>,
    paragraph:'Furniture in printed corrugated and honeycomb board. It packs flat, slots together without tools and goes in the recycling when life moves on.'
}

const Hero = () => {
  return (
    <div className='py-20 px-8'>
        <div className="max-w-7xl mx-auto grid grid-cols-1 tablet:grid-cols-2 gap-10 items-center">
            <div className="flex flex-col items-start gap-8">
                <div className="flex flex-col gap-4">
                    <h3 className="uppercase text-xs text-muted tracking-wider font-semibold">{Content.eyebrow}</h3>
                    <h1 className="font-black text-[clamp(5rem,13vw,13rem)] leading-[0.95] tracking-tighter font-display">{Content.title}<span className="text-kraft">.</span></h1>
                </div>

                {/* paragraph and buttons */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 tablet:mt-4">
                    <p className="text-ink max-w-md">
                        {Content.paragraph}
                    </p>

                    <div className="flex flex-wrap gap-3 items-end">
                        <DarkButton label="shop the collection" link="/#shop" />
                        <LightButton label="the material" link="/#material"/>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Hero
