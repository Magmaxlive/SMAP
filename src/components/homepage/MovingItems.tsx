import React from 'react'
import Image from 'next/image'



type Props = {
    items : string[]
}

function Item ({content}:{content:string}){
    return (
        <div className="flex items-center gap-4">
            <Image src='/images/mark.svg' height={25} width={25} alt='smap logo'  />
            <span className="font-display text-2xl md:text-3xl capitalize text-ink font-bold whitespace-nowrap">
                {content}
            </span>
        </div>
    )
}

function Row({items}:Props){
    return(
        <div className="flex shrink-0 items-center gap-6 pr-6">
            {items.map((i,index)=>(
                <Item key={index} content={i} />
            ))}
        </div>
    )
}

const MovingItems = ({items}:Props) => {
  return (
    <div className='py-5 border-y border-line overflow-hidden'>
        <div className="flex w-max animate-marquee group-hover:[animation-play-state-paused]">
            <Row items={items} />
            <Row items={items} />
        </div>
      
    </div>
  )
}

export default MovingItems
