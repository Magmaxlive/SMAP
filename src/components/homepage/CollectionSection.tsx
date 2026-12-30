import React from 'react'
import SectionHeading from '../common/SectionHeading'
import CollectionItem, { CollectionItemMobile, type ItemsProps } from '../common/CollectionItem'
import type { Collection } from '@/lib/shopify/types'

const NUMBER_WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']

const CollectionSection = ({ collections }: { collections: Collection[] }) => {
  // Title, description (shown as the quote) and image all come from the Shopify collection
  const items: ItemsProps[] = collections.map((c) => ({
    title: c.title,
    description: c.description,
    image: c.image?.url,
    link: `/collections/${c.handle}`,
  }))
  if (!items.length) return null

  const count = NUMBER_WORDS[items.length] ?? String(items.length)
  const countLabel = count.charAt(0).toUpperCase() + count.slice(1)

  return (
    <div className='py-15 px-8 overflow-x-clip'>
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
            <div className="flex flex-col lg:flex-row justify-between gap-4">
                <SectionHeading title={<>Made for <br /> where you are now.</>} />
                <p className=" text-ink lg:self-end">{countLabel} collection{items.length === 1 ? '' : 's'} for {count} kind{items.length === 1 ? '' : 's'} of moving.<br/> Pick the one that sounds like your week.</p>
            </div>

            <div className="hidden md:block">
                <CollectionItem Items={items} />
            </div>

            <div className="md:hidden">
                <CollectionItemMobile items={items} />
            </div>
            
        </div>
      
    </div>
  )
}

export default CollectionSection
