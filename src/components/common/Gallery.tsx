import React from 'react'
import Image from 'next/image'

export interface GalleryProps{
    image : string
    description : string
    width : number    // real pixel size of the file, so each image keeps its own shape
    height : number
}

const Gallery = ({items}:{items:GalleryProps[]}) => {
  return (
    // -mx-3 px-3 pt-4: room so the tilted corners aren't cut off by the scroll area, without shifting the alignment
    <div className="flex gap-8 overflow-x-auto pt-4 pb-6 -mx-3 px-3 snap-x
                    [scrollbar-width:thin] [scrollbar-color:var(--color-muted)_transparent]">
      {items.map((i, index)=>(
        <figure key={i.image} className="flex flex-col items-start gap-3 shrink-0 snap-start">
            <Image
              src={i.image}
              alt={i.description}
              width={i.width}
              height={i.height}
              sizes="(min-width:1024px) 600px, (min-width:640px) 480px, 380px"
              className={`h-72 sm:h-90 tablet:h-105 w-auto shadow-lg shadow-ink/10 transition-transform duration-500 hover:rotate-0
                          ${index % 2 === 0 ? '-rotate-[1.5deg]' : 'rotate-[1.5deg]'}`}
            />
            {/* w-0 min-w-full: caption never widens the figure, it just wraps to the image's width */}
            <figcaption className="text-muted text-xs w-0 min-w-full">{i.description}</figcaption>
        </figure>
      ))}
    </div>
  )
}

export default Gallery
