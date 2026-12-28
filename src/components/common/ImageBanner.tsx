import React from 'react'
import type { ReactNode } from 'react'

interface ImageBannerProps {
    image : string
    mainText? : ReactNode
    description? : string
}

const ImageBanner = ({item}:{item:ImageBannerProps}) => {
  return (
    <div
      className='relative flex flex-col min-h-110 tablet:min-h-140 lg:min-h-160 justify-end bg-cover px-8 py-15 bg-center bg-no-repeat'
      style={{backgroundImage:`url(${item.image})`}}
    >
        {/* dark fade from the bottom so the white text stays readable over bright parts of the photo */}
        <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/40 via-40% to-transparent to-70%" />

        <div className="relative max-w-7xl mx-auto flex flex-col md:flex-row w-full md:items-end justify-between gap-8">
           <span className="font-bold text-paper capitalize leading-none tracking-tighter font-display text-[clamp(2.5rem,8vw,4.7rem)]">
                {item.mainText}
            </span> 
            <p className="text-paper max-w-sm">{item.description}</p> 
        </div>
      
    </div>
  )
}

export default ImageBanner
