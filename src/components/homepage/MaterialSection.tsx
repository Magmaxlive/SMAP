import React from 'react'
import Image from 'next/image'
import SectionHeading from '../common/SectionHeading'
import FluteChart from './FluteChart'
import HoneycombCard from './HoneycombCard'

const contents = {
    description : 'Corrugated board is two flat liners with a wave between them. The liner gives the clean printed face. The wave, called the flute, takes the load and absorbs knocks. Each flute size has a letter.'
}

const MaterialSection = () => {
  return (
    <div id='material' className='py-20 px-8 bg-ink scroll-mt-22'>
        <div className="max-w-7xl mx-auto grid grid-cols-1 tablet:grid-cols-2 gap-12">
            <div className="relative aspect-video tablet:aspect-[4/5] tablet:sticky tablet:top-32 tablet:self-start">
                <Image src='/images/honeycomb.webp' fill alt='honeycomb' className='absolute object-cover' />
            </div>

            <div className="flex flex-col gap-8">
                <SectionHeading
                    eyebrow='the material'
                    titleColor='text-paper'
                    eyebrowColor='text-paper-2/70'
                    title={<>
                        Paper,<br/>engineered.
                    </>}
                />

                <p className="text-paper-2/70 text-lg max-w-md">
                    {contents.description}
                </p>
                 
                <FluteChart />
            
                <HoneycombCard />
            </div>

           

        </div>
      
    </div>
  )
}

export default MaterialSection
