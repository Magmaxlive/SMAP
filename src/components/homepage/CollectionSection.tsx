import React from 'react'
import SectionHeading from '../common/SectionHeading'
import CollectionItem, { CollectionItemMobile } from '../common/CollectionItem'

// Links go to Shopify collections with these handles; create them in Shopify admin
const collections = [
    {
        title : 'students',
        description : "I don't want heavy things. I just need what works right now.",
        image:'/images/student.webp',
        link : '/collections/students'
    },
    {
        title : 'young families',
        description : "Kids outgrow everything. I need things that adapt.",
        link : '/collections/young-families',
        image:'/images/parent.webp',
    },
    {
        title : 'renters',
        description : "I need fun things that fit my vibe, not boring rental furniture.",
        image:'/images/renter.webp',
        link : '/collections/renters'
    },
    {
        title : 'workspace',
        description : "My workspace moves with me. Today here, tomorrow anywhere",
        image:'/images/workspace.webp',
        link : '/collections/workspace'
    },
]


const CollectionSection = () => {
  return (
    <div className='py-15 px-8 overflow-x-clip'>
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
            <div className="flex flex-col lg:flex-row justify-between gap-4">
                <SectionHeading title={<>Made for <br /> where you are now.</>} />
                <p className=" text-ink lg:self-end">Four collections for four kinds of moving.<br/> Pick the one that sounds like your week.</p>
            </div>

            <div className="hidden md:block">
                <CollectionItem Items={collections} />
            </div>

            <div className="md:hidden">
                <CollectionItemMobile items={collections} />
            </div>
            
        </div>
      
    </div>
  )
}

export default CollectionSection
