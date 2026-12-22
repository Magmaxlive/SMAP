import React from 'react'
import ScrollRevealText from './ScrollRevealText'

type Props = {
    eyebrow? : string,
    title? : string,
    reveal? : boolean
}

const titleClass = "font-display font-black text-4xl sm:text-5xl tablet:text-7xl tracking-tighter text-ink leading-tight"

const SectionHeading = ({eyebrow,title,reveal = false}:Props) => {
  return (
    <div className='flex flex-col items-start gap-4'>
        {eyebrow &&
            <h4 className="font-semibold text-xs uppercase text-muted tracking-wider">{eyebrow}</h4>
        }

        {title && (
            reveal
            ? <ScrollRevealText text={title} className={titleClass} />
            : <h2 className={titleClass}>{title}</h2>
        )}
        
    </div>
  )
}

export default SectionHeading
