import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

export interface CollectionItems {
    image : string
    badge? : string
    title : string
    category : string
    colors? : string[]
    link : string
}

const CollectionCard = ({image,badge,title,category,colors,link}:CollectionItems) => {
  return (
    <Link href={link} className='flex flex-col gap-2'>
        <div className="relative aspect-[4/5]">
            <Image src={image} fill alt={title} sizes="(min-width:1200px) 25vw, (min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className='object-cover absolute' />
                {badge &&
                    <span className="absolute top-2 text-[10px] font-semibold left-2 bg-paper-2 uppercase text-ink px-2 py-1 rounded-full tracking-widest">{badge}</span>
                }
        </div>
        <div className="flex justify-between gap-2">
            <span className="font-semibold capitalize">{title}</span>
            <span className="text-xs text-muted capitalize">{category}</span>
        </div>

        <div className="flex gap-1 mt-1">
            {colors?.map((i)=>(
                <span key={i} className="w-3 h-3 rounded-full border border-line" style={{backgroundColor:i}} />
            ))}
        </div>
      
    </Link>
  )
}

export default CollectionCard
