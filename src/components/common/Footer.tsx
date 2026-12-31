import React from 'react'
import EmailForm from './EmailForm'
import Link from 'next/link'
import Image from 'next/image'
import { getCollections } from '@/lib/shopify/products'

const content = {
  paragraph : 'SMAP makes flat-packed furniture from printed corrugated and honeycomb board. Light to carry, easy to love, and gentle on the planet.',


  aboutlinks : [
    {
      title : 'since 1968',
      link : '/#since-1968'
    },
    {
      title : 'material',
      link : '/#material'
    },
    {
      title : 'how it works',
      link : '/#how-it-works'
    },
    
  ],

   helplinks : [
    {
      title : 'assembly guides',
      link : '/assembly-guides'
    },
    {
      title : 'recycling',
      link : '/recycling'
    },
    {
      title : 'contact',
      link : '/contact'
    },
    
  ]
}

const Footer = async () => {
  const collections = await getCollections()
  const shopLinks = collections
  .filter((c) => c.handle !== 'frontpage')
  .map((c) => ({title : c.title, link : `/collections/${c.handle}`}))
  return (
    <div className='pt-15 pb-8 px-8 border-t border-line'>
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
            <div className="flex justify-between flex-wrap gap-8">
                <h2 className="font-display font-black text-[clamp(2rem,5vw,3.25rem)] tracking-tighter leading-none text-ink">Moving soon?<br/>So are we.</h2>
                <div className="flex flex-col gap-4">
                  <span className="text-xs uppercase tracking-wider font-semibold text-muted">New pieces and restocks, about once a month Email address</span>
                  <EmailForm/>
                </div>
            </div>

            {/* second section */}

            <div className="flex border-t border-line pt-8 justify-between flex-wrap gap-8">
                <p className="text-muted text-sm max-w-xs">
                  {content.paragraph}
                </p>

                {/* shop */}
                <div className="flex flex-col gap-3">
                  <span className="text-xs font-bold tracking-wider uppercase text-muted">
                    shop
                  </span>

                  <ul className="flex flex-col gap-2">
                    {shopLinks.map((i)=>(
                      <li key={i.title} className='capitalize hover:underline underline-offset-4 text-sm'><Link href={i.link}>{i.title}</Link></li>
                    ))}
                  </ul>
                </div>

                {/* about */}
                <div className="flex flex-col gap-3">
                  <span className="text-xs font-bold tracking-wider uppercase text-muted">
                    about
                  </span>

                  <ul className="flex flex-col gap-2">
                    {content.aboutlinks.map((i)=>(
                      <li key={i.title} className='capitalize hover:underline underline-offset-4 text-sm'><Link href={i.link}>{i.title}</Link></li>
                    ))}
                  </ul>
                </div>

                {/* help */}
                <div className="flex flex-col gap-3">
                  <span className="text-xs font-bold tracking-wider uppercase text-muted">
                    help
                  </span>

                  <ul className="flex flex-col gap-2">
                    {content.helplinks.map((i)=>(
                      <li key={i.title} className='capitalize hover:underline underline-offset-4 text-sm'><Link href={i.link}>{i.title}</Link></li>
                    ))}
                  </ul>
                </div>
            </div>

            {/* third section */}
            <div className="flex flex-col gap-8">
              <Image src='/images/logo.svg' width={81} height={43} className='self-center w-1/2 sm:w-1/3 max-w-sm h-auto' alt='SMAP logo' />
              <div className="flex justify-between flex-wrap gap-5">
                <span className='text-sm text-muted capitalize'>&copy; {new Date().getFullYear()} SMAP .live lightly.</span>
                <span className='text-sm text-muted capitalize'>made in kerala</span>
              </div>
            </div>
        </div>
      
    </div>
  )
}

export default Footer
