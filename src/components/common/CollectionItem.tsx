"use client";

import React, { useRef, useState } from 'react'
import Link from 'next/link'
import { MoveRight } from 'lucide-react'
import Image from 'next/image'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'

export interface ItemsProps{
    title : string
    description : string
    image?: string
    link: string
}

const spring = { stiffness: 150, damping: 20, mass: 0.5 }

const CollectionItem = ({Items}:{Items:ItemsProps[]}) => {
  const listRef = useRef<HTMLDivElement>(null)
  const visible = useRef(false)
  const [active, setActive] = useState<number | null>(null)

  // Cursor position inside the list; the springs make the image trail behind smoothly
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const x = useSpring(mouseX, spring)
  const y = useSpring(mouseY, spring)
  // Whole pixels only: fractional positions make the image edges shimmer while moving
  const roundedX = useTransform(x, Math.round)
  const roundedY = useTransform(y, Math.round)

  const handleMove = (e: React.MouseEvent) => {
    const rect = listRef.current?.getBoundingClientRect()
    if (!rect) return
    const px = e.clientX - rect.left
    const py = e.clientY - rect.top
    mouseX.set(px)
    mouseY.set(py)
    // First move after entering: snap to the cursor instead of flying in from the corner
    if (!visible.current) {
      x.jump(px)
      y.jump(py)
      visible.current = true
    }
  }

  const handleLeave = () => {
    visible.current = false
    setActive(null)
  }

  const show = active !== null && !!Items[active]?.image

  return (
    <div
      ref={listRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className='relative border-t border-ink flex flex-col gap-6'
    >
        {Items.map((i,index)=>(
            <Link
              href={i.link}
              key={i.title}
              onMouseEnter={() => setActive(index)}
              className="grid grid-cols-[1fr_auto] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-center py-6 gap-4 tablet:gap-x-16 border-b border-line group"
            >
                <div className="flex gap-6 items-center">
                    <span className='text-xs font-semibold text-muted'>0{index+1} / 0{Items.length}</span>
                    <span className="text-3xl tablet:text-5xl font-bold font-display tracking-tighter capitalize group-hover:translate-x-5 transition-transform duration-500 ease-out">
                        {i.title}
                    </span>
                </div>

                <p className='col-span-2 order-last md:col-span-1 md:order-none max-w-[250px] tablet:max-w-md'>{i.description && <>&ldquo;{i.description}&rdquo;</>}</p>

                <div className='justify-self-end p-3 rounded-full border border-line transition-colors duration-300 group-hover:bg-ink group-hover:text-paper'>
                    <MoveRight className='transition-transform duration-300 group-hover:-rotate-45' />
                </div>
            </Link>
        ))}

        {/* Floating image that follows the cursor */}
        <motion.div
          aria-hidden
          style={{ x: roundedX, y: roundedY }}
          className="pointer-events-none absolute left-0 top-0 z-10 hidden md:block will-change-transform backface-hidden"
        >
            <div className="-translate-x-1/2 -translate-y-1/2">
                <motion.div
                  initial={false}
                  animate={{ opacity: show ? 1 : 0, scale: show ? 1 : 0.8 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="relative w-70 aspect-square overflow-hidden"
                >
                    {Items.map((i, index) => i.image && (
                        <Image
                          key={i.title}
                          src={i.image}
                          alt=""
                          fill
                          sizes="280px"
                          className={`object-cover transition-opacity duration-300 ${active === index ? 'opacity-100' : 'opacity-0'}`}
                        />
                    ))}
                </motion.div>
            </div>
        </motion.div>
    </div>
  )
}


export const CollectionItemMobile = ({items}:{items:ItemsProps[]}) => {
  return (
    <div className='border-t border-ink py-5 flex flex-col gap-10'>
        {items.map((i)=>(
            <Link key={i.title} href={i.link} className="flex flex-col gap-4 group">
                <div className="flex justify-between">
                    <h3 className="font-bold font-display text-2xl text-ink capitalize">{i.title}</h3>
                    <div className=' p-2.5 rounded-full border border-line transition-colors duration-300 group-hover:bg-ink group-hover:text-paper'>
                        <MoveRight className='transition-transform duration-300 group-hover:-rotate-45' size={18} />
                    </div>
                </div>
                {i.image &&
                  <div className="relative aspect-[6/4]">
                  <Image
                          key={i.title}
                          src={i.image}
                          alt=""
                          fill
                          sizes="100vw"
                          className='object-cover'
                        />
                </div>
                }
            </Link>
        ))}
      
    </div>
  )
}

export default CollectionItem
