import React from 'react'

interface TimelineProps {
    year:string
    description : string
    yearColor ? : string
}

const Timeline = ({items}:{items:TimelineProps[]}) => {
  return (
    <div className='grid grid-cols-2 tablet:grid-cols-4 gap-8 border-t border-muted py-6'>
        {items.map((i)=>(
            <div key={i.year} className="flex flex-col gap-1">
                <h3 className={`${i.yearColor} font-bold tracking-tighter leading-none font-display text-[clamp(2.5rem,7vw,4rem)]`}>
                    {i.year}
                </h3>
                <p className="text-muted text-sm">
                    {i.description}
                </p>
            </div>
        ))}
      
    </div>
  )
}

export default Timeline
