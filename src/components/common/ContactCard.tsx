import React from 'react'
import type { ComponentType } from 'react'
import Link from 'next/link'
import { MoveRight } from 'lucide-react'

interface CardProps{
    icon : ComponentType<{ size?: number | string }>
    title : string
    content : string
    link : string
}

const ContactCard = ({icon:Icon,title,content,link}:CardProps) => {
  return (
    <Link href={link} className='p-6 border border-line flex justify-between items-center gap-4'>
        <div className="flex gap-4">
            <div className="bg-mint text-ink rounded-full p-3 w-fit h-fit">
                <Icon size={25} />
            </div>
            <div className="flex flex-col text-ink">
                <h4 className="font-display capitalize font-bold text-xl md:text-2xl">{title}</h4>
                <span className="">{content}</span>
            </div>
        </div>

        <MoveRight/>
      
    </Link>
  )
}

export default ContactCard
