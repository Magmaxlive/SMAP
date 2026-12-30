import React, { Fragment } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { ReactNode } from 'react'


interface Breadcrumbs{
    label : string
    link? : string
}

interface BannerProps{
    title : ReactNode
    description : string
    breadCrumbs : Breadcrumbs[]
    bgImage? : string
}

const PageBanner = ({title,description,breadCrumbs,bgImage='/images/honeycomb.webp'}:BannerProps) => {
  return (
    <div className='relative overflow-hidden bg-ink py-10 px-8'>
        {/* background photo, cropped to fill, with a dark overlay so the white text stays readable */}
        {bgImage && (
            <>
                <Image src={bgImage} alt='' fill sizes='100vw' quality={90} preload className='object-cover' />
                <div aria-hidden className='absolute inset-0 bg-ink/85' />
            </>
        )}

        <div className="relative max-w-7xl mx-auto flex flex-col justify-between gap-8">
            <div className="flex flex-wrap gap-2 font-medium">
                <Link href='/' className='text-white/70 capitalize hover:text-white'>home</Link>

                {/* breadcrumbs */}
                {breadCrumbs?.map((i)=>(
                    <Fragment key={i.label}>
                        <span className='text-white/40' aria-hidden>/</span>
                        {i.link ? (
                            <Link className='text-white/70 capitalize hover:text-white' href={i.link}>{i.label}</Link>
                        ) : (
                            <span className='text-white/70 capitalize hover:text-white '>{i.label}</span>
                        )}
                    </Fragment>
                ))}
            </div>

           
            <div className="flex flex-col gap-4">
            {/* title */}
                <div className="font-black font-display text-[clamp(3rem,7vw,6rem)] capitalize leading-none tracking-tighter text-white">
                {title}
                </div>

                {/* description */}
                <p className="text-white/80 text-sm md:text-base max-w-sm">{description}</p>
                </div>
        </div>
      
    </div>
  )
}

export default PageBanner
