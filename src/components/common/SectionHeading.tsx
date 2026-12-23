import React from 'react'
import ScrollRevealText, { type HeadingTag } from './ScrollRevealText'
import type { ReactNode } from 'react'

type Props = {
    eyebrow? : string,
    title? :  ReactNode ,
    reveal? : boolean,
    as? : HeadingTag,
    titleColor? : string,
    eyebrowColor? : string,
}


const SectionHeading = ({eyebrow,title,reveal = false,as: Tag = 'h2',titleColor='text-ink',eyebrowColor='text-muted'}:Props) => {
    const titleClass = `font-display font-black text-[clamp(2.25rem,8vw,4.5rem)] tracking-tighter ${titleColor} leading-none`
  return (
    <div className='flex flex-col items-start gap-4'>
        {eyebrow &&
            <h4 className={`font-semibold text-xs uppercase ${eyebrowColor} tracking-wider`}>{eyebrow}</h4>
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
