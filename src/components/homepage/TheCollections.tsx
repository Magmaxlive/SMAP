"use client";

import React, { useEffect, useRef, useState } from 'react'
import SectionHeading from '../common/SectionHeading'
import { ArrowRight,ArrowLeft } from 'lucide-react'
import type { CollectionItems } from '../common/CollectionCard'
import CollectionCard from '../common/CollectionCard'

const items : CollectionItems[] = [
    {
        image : '/images/collections/p-chaise.webp',
        badge : 'new',
        title : 'lounge chaise',
        category : 'honeycomb board',
        colors : ['#B8895A','#1A1818'],
        link : '/shop'
    },
    {
        image : '/images/collections/p-horse.webp',
        badge : 'kids',
        title : 'rocking horse',
        category : 'printed corrugated',
        colors : ['#B8895A','#73D8C9','#F2D461'],
        link : '/shop'
    },
    {
        image : '/images/collections/p-tiger.webp',
        badge : 'customisable',
        title : 'tiger chair',
        category : 'printed corrugated',
        colors : ['#B8895A','#73D8C9'],
        link : '/shop'
    },
    {
        image : '/images/collections/p-armchair.webp',
        title : 'light armchair',
        category : 'corrugated',
        colors : ['#B8895A','#73D8C9'],
        link : '/shop'
    },
    {
        image : '/images/collections/p-lounge.webp',
        title : 'living room set',
        category : 'mixed board',
        colors : ['#B8895A','#EAE9E4'],
        link : '/shop'
    },
    {
        image : '/images/collections/workspace.webp',
        title : 'laptop riser',
        category : 'corrugated, b-flute',
        colors : ['#B8895A','#56B4E5','#73D8C9'],
        link : '/shop'
    },
]

const arrowClass = 'p-3 rounded-full border border-line transition-colors duration-300 hover:bg-ink hover:text-paper h-fit w-fit cursor-pointer disabled:opacity-30 disabled:pointer-events-none'

const TheCollections = () => {
  const trackRef = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  // Enable/disable the arrows depending on whether there's more to scroll
  const updateButtons = () => {
    const t = trackRef.current
    if (!t) return
    setCanPrev(t.scrollLeft > 1)
    setCanNext(t.scrollLeft + t.clientWidth < t.scrollWidth - 1)
  }

  // Check on load and whenever the window is resized (cards per view change)
  useEffect(() => {
    updateButtons()
    window.addEventListener('resize', updateButtons)
    return () => window.removeEventListener('resize', updateButtons)
  }, [])

  // Scroll by exactly one card (card width + gap)
  const scroll = (dir: 1 | -1) => {
    const track = trackRef.current
    const card = track?.firstElementChild as HTMLElement | null
    if (!track || !card) return
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0
    track.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: 'smooth' })
  }

  return (
    <div className='py-15 px-8'>
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
            <div className="flex flex-wrap justify-between gap-6 items-center">
                <SectionHeading
                    eyebrow='New Arrivals'
                    title='The collection'
                />

                <div className="flex gap-3">
                    <button type='button' onClick={() => scroll(-1)} disabled={!canPrev} aria-label='Previous' className={arrowClass}>
                        <ArrowLeft />
                    </button>
                    <button type='button' onClick={() => scroll(1)} disabled={!canNext} aria-label='Next' className={arrowClass}>
                        <ArrowRight />
                    </button>
                </div>
            </div>

            {/* cards carousel: 1 / 2 / 3 / 4 visible, same widths as the old grid */}

            <div
                ref={trackRef}
                onScroll={updateButtons}
                className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                {items.map((i)=>(
                    <div
                        key={i.title}
                        className="snap-start shrink-0 basis-full sm:basis-[calc((100%-1.5rem)/2)] tablet:basis-[calc((100%-3rem)/3)] lg:basis-[calc((100%-4.5rem)/4)]"
                    >
                        <CollectionCard image={i.image} badge={i.badge} title={i.title} category={i.category} colors={i.colors} link={i.link} />
                    </div>
                ))}
            </div>

        </div>
      
    </div>
  )
}

export default TheCollections
