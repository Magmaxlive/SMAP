"use client";

import React, { useEffect, useRef, useState } from 'react'
import SectionHeading from '../common/SectionHeading'
import { ArrowRight,ArrowLeft } from 'lucide-react'
import type { Product } from '@/lib/shopify/types'
import ProductCard from '../shop/ProductCard'

const arrowClass = 'p-3 rounded-full border border-line transition-colors duration-300 hover:bg-ink hover:text-paper h-fit w-fit cursor-pointer disabled:opacity-30 disabled:pointer-events-none'

const TheCollections = ({ products }: { products: Product[] }) => {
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
                {products.map((p)=>(
                    <div
                        key={p.id}
                        className="snap-start shrink-0 basis-full sm:basis-[calc((100%-1.5rem)/2)] tablet:basis-[calc((100%-3rem)/3)] lg:basis-[calc((100%-4.5rem)/4)]"
                    >
                        <ProductCard product={p} sizes="(min-width:1200px) 25vw, (min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
                    </div>
                ))}
            </div>

        </div>
      
    </div>
  )
}

export default TheCollections
