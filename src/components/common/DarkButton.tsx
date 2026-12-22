import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface BtnProps {
    label : string
    link : string
}

const DarkButton = ({label,link}:BtnProps) => {
  return (
    <Link href={link} className='flex gap-2 justify-center items-center h-fit w-fit bg-ink rounded-full hover:bg-mint p-3 px-4 text-sm font-medium capitalize text-paper hover:text-ink'>
      {label} <ArrowRight strokeWidth={2} size={18} />
    </Link>
  )
}

export default DarkButton
