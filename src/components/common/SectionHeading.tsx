import React from 'react'
import ScrollRevealText, { type HeadingTag } from './ScrollRevealText'
import type { ReactNode } from 'react'

type Props = {
    eyebrow? : string,
    title? :  ReactNode ,
    reveal? : boolean,
    as? : HeadingTag
}

const titleClass = "font-display font-black text-4xl sm:text-5xl tablet:text-6xl lg:text-7xl tracking-tighter text-ink leading-none"

const SectionHeading = ({eyebrow,title,reveal = false,as: Tag = 'h2'}:Props) => {
  return (
    <div className='flex flex-col items-start gap-4'>
        {eyebrow &&
            <h4 className="font-semibold text-xs uppercase text-muted tracking-wider">{eyebrow}</h4>
        }

        {title && (
            reveal
            ? <ScrollRevealText as={Tag} className={titleClass}>{title}</ScrollRevealText>
            : <Tag className={titleClass}>{title}</Tag>
        )}
        
    </div>
  )
}

export default SectionHeading
