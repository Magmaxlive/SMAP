import React from 'react'
import SectionHeading from '../common/SectionHeading'
import { Check } from 'lucide-react'

const WeAre = [
    'Joyful sustainability',
    'Furniture for people who move',
    'Beautiful temporary solutions',
    'Freedom from permanence'
]

const WeAreNot = [
    'Cheap cardboard furniture',
    'Heavy, permanent designs',
    'Preachy about the planet',
    'Only for kids'
]

const BelieveSection = () => {
  return (
    <div className='py-15 px-8'>
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
            <SectionHeading  eyebrow='What we believe'
            capitalize={false}
            title="Your furniture should move with you, not hold you back. Beautiful things don't have to last forever. They just need to make life better right now."
            reveal />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                <div className="flex flex-col gap-6">
                    <SectionHeading eyebrow='we are' />

                    <ul className="flex flex-col gap-2">
                        {WeAre.map((i,index)=>(
                            <li key={index} className="border-t last:border-b border-line flex justify-between text-ink py-3">
                                {i} <span>✓</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex flex-col gap-6">
                    <SectionHeading eyebrow='we are not' />

                    <ul className="flex flex-col gap-2">
                        {WeAreNot.map((i,index)=>(
                            <li key={index} className="border-t line-through decoration-muted last:border-b border-line flex justify-between text-ink py-3">
                                {i} <span>*</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>

        
      
    </div>
  )
}

export default BelieveSection
