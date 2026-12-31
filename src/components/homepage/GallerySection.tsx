import React from 'react'
import Gallery, { type GalleryProps } from '../common/Gallery'
import Timeline from '../common/Timeline';
import Image from 'next/image';

// width / height = the image file's real pixel size
const gallery : GalleryProps[] = [
    {
        image : '/images/gallery/a-founders.webp',
        description : 'The founders at work, Thenhipalam',
        width : 644, height : 906
    },
    {
        image : '/images/gallery/a-pugmill.webp',
        description : 'Pugmill brochure',
        width : 900, height : 672
    },
    {
        image : '/images/gallery/a-revolver.webp',
        description : 'Revolver Press',
        width : 885, height : 1213
    },
    {
        image : '/images/gallery/a-screwpress.webp',
        description : 'Hand Operated Screw Press',
        width : 893, height : 1227
    },
    {
        image : '/images/gallery/a-letterhead.webp',
        description : 'Letterhead. SSI registration dated 18-7-68',
        width : 886, height : 1186
    },
    {
        image : '/images/gallery/a-range.webp',
        description : 'Our range of products',
        width : 900, height : 1161
    },
    {
        image : '/images/gallery/a-1978.webp',
        description : 'Industries workshop booklet, 1978',
        width : 739, height : 1040
    }
]

const timeline = [
  {
    year: "1968",
    description:
      "SMAP Engineering Company registers as a small-scale industry in Kerala.",
  },
  {
    year: "1970",
    description:
      "Becomes a registered supplier to Southern Railway.",
  },
  {
    year: "1978",
    description:
      "Featured at the Kerala industries workshop in Trivandrum.",
  },
  {
    year: "2025",
    description:
      "SMAP starts again, in corrugated and honeycomb board.",
    yearColor : 'text-kraft'
  },
];

const GallerySection = () => {
  return (
    <div className='py-15 px-8 bg-paper-2 overflow-x-clip scroll-mt-22' id='since-1968'>
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-10'>
                <h1 className="font-black font-display text-[clamp(4rem,8vw,8rem)] leading-[0.9] capitalize tracking-tighter">
                since <br/> <span className="text-kraft">1968</span>
                </h1>
                <div className="flex flex-col gap-3 self-end">
                    <p className="text-ink max-w-md text-lg">
                        SMAP began as SMAP Engineering Company in Thenhipalam, Kerala. Founders, engineers and machinery makers: pugmills, presses and plywood machines in heavy cast iron.
                    </p>
                    <p className="text-muted max-w-md">
                        Nearly sixty years later we build in paper instead. The weight changed. The engineering didn&rsquo;t.
                    </p>
                </div>
            </div>

            <div className="mt-6">
                <Gallery items={gallery} />
            </div>

           <div className="mt-5">
             <Timeline items={timeline} />
           </div>

           <div className="flex gap-3 border-t border-line py-5 items-center">
                 <Image src='/images/mark.svg' height={40} width={40} alt='smap logo'  />
                 <p className="text-ink max-w-lg">The slanted hexagon on our 1960s brochures is the same shape our logo carries today. We kept it on purpose.</p>
           </div>


            
        </div>
      
    </div>
  )
}

export default GallerySection
