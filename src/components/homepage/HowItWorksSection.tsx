import React from 'react'
import Image from 'next/image'
import SectionHeading from '../common/SectionHeading'

const steps = [
  {
    title: "Unpack it flat",
    description:
      "Everything ships as flat panels in one box you can carry up the stairs yourself.",
  },
  {
    title: "Slot it together",
    description:
      "Interlocking joints, no screws, no glue, no tools. Each panel is printed with where it goes.",
  },
  {
    title: "Make it yours",
    description:
      "Choose a print, or send your own. Flatbed printing goes straight onto the board.",
  },
  {
    title: "Recycle it",
    description:
      "Moving, or the kids outgrew it? Fold it back down and put it out with the paper.",
  },
];

const HowItWorksSection = () => {
  return (
    <div className='py-20 px-8 scroll-mt-22' id='how-it-works'>
        <div className="max-w-7xl mx-auto grid grid-cols-1 tablet:grid-cols-2 gap-12">
            <div className="relative aspect-[5/4] tablet:aspect-[4/5] tablet:sticky tablet:top-32 tablet:self-start">
                <Image src='/images/assembly.webp' fill alt='assembly' className='absolute object-cover' />
            </div>
            <div className="flex flex-col gap-8">
                <SectionHeading
                    eyebrow='how it works'
                    title={<>Slot. Sit. <br/> Move on.</>}
                />
                <div className="flex gap-3">
                    <span className="font-bold font-display text-[clamp(2.5rem,8vw,4.7rem)]">
                         &lt; 15
                    </span>

                    <span className="text-xs text-muted self-center font-semibold uppercase tracking-wide">minutes for most pieces</span>
                </div>

                <div className="flex flex-col">
                    {steps.map((i,index)=>(
                        <div key={i.title} className="flex gap-8 item-start py-5 border-t border-line">
                            <span className="font-semibold text-xs text-muted h-fit">0{index+1}</span>
                            <div className="flex flex-col gap-2">
                                <h5 className="font-bold font-display text-2xl tracking-tight leading-none">
                                    {i.title}
                                </h5>
                                <p className="text-muted max-w-lg">
                                    {i.description}
                                </p>
                            </div>
                        </div>
                        
                    ))}
                </div>
            </div>
        </div>
      
    </div>
  )
}

export default HowItWorksSection
