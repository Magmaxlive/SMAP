import React from 'react'
import { MapSection } from '@/data/ContactData'
import SectionHeading from '../common/SectionHeading'

const LocationSection = () => {
  return (
    <div className='py-15 px-8 bg-ink'>
        <div className="max-w-7xl mx-auto grid grid-cols-1 tablet:grid-cols-2 gap-12">
            <div className='relative h-80 sm:h-100 tablet:h-auto tablet:min-h-100'>
                <iframe
                src={MapSection.location}
                title={MapSection.title}
                className="absolute inset-0 size-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                />
            </div>

            <div className="flex flex-col gap-8">
                <SectionHeading 
                    eyebrow='visit'
                    titleColor='text-paper'
                    eyebrowColor='text-paper-2/70'
                    title={<>come and <br /> sit on it <span className='text-kraft'>.</span></>} />

                <p className="text-white/80 text-lg max-w-lg">We've answered letters from Kerala since 1968. Drop us a line before you travel, so someone is there to show you around.</p>

                <dl  className="grid grid-cols-[7rem_1fr] border-b border-white/20">
                    {MapSection.details.map((i)=>(
                        <div key={i.title} className="col-span-2 grid grid-cols-subgrid py-4 border-t items-center border-white/20">
                            <dt className="font-bold capitalize text-paper font-display">{i.title}</dt>
                            <dd className="text-paper capitalize">{i.content}</dd>

                        </div>
                    ))}
                </dl>
            </div>
        </div>
      
    </div>
  )
}

export default LocationSection
