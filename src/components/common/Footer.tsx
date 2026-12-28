import React from 'react'
import SectionHeading from './SectionHeading'
import EmailForm from './EmailForm'
import Link from 'next/link'

const content = {
  paragraph : 'SMAP makes flat-packed furniture from printed corrugated and honeycomb board. Light to carry, easy to love, and gentle on the planet.',

  shoplinks : [
    {
      title : 'students',
      link : '/shop'
    },
    {
      title : 'young families',
      link : '/shop'
    },
    {
      title : 'renters',
      link : '/shop'
    },
    {
      title : 'workspace',
      link : '/shop'
    }
  ],

  aboutlinks : [
    {
      title : 'since 1968',
      link : '/#heritage'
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
      link : '/#guides'
    },
    {
      title : 'recycling',
      link : '/#recycling'
    },
    {
      title : 'contact',
      link : '/contact'
    },
    
  ]
}

const Footer = () => {
  return (
    <div className='py-20 px-8'>
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
            <div className="flex justify-between flex-wrap gap-8">
                <SectionHeading title={<>Moving soon?<br/>So are we.</>}  />
                <div className="flex flex-col gap-3">
                  <span className="text-xs uppercase tracking-wider font-semibold text-muted">New pieces and restocks, about once a month Email address</span>
                  <EmailForm/>
                </div>
            </div>

            {/* second section */}

            <div className="flex border-t border-line py-8 justify-between flex-wrap gap-8">
                <p className="text-muted text-sm max-w-sm">
                  {content.paragraph}
                </p>

                {/* shop */}
                <div className="flex flex-col gap-3">
                  <span className="text-xs font-semibold tracking-wider uppercase text-muted">
                    shop
                  </span>

                  <ul className="flex flex-col gap-2">
                    {content.shoplinks.map((i)=>(
                      <li key={i.link} className='capitalize hover:underline underline-offset-4 text-sm'><Link href={i.link}>{i.title}</Link></li>
                    ))}
                  </ul>
                </div>

                {/* about */}
                <div className="flex flex-col gap-3">
                  <span className="text-xs font-semibold tracking-wider uppercase text-muted">
                    about
                  </span>

                  <ul className="flex flex-col gap-2">
                    {content.aboutlinks.map((i)=>(
                      <li key={i.link} className='capitalize hover:underline underline-offset-4 text-sm'><Link href={i.link}>{i.title}</Link></li>
                    ))}
                  </ul>
                </div>

                {/* help */}
                <div className="flex flex-col gap-3">
                  <span className="text-xs font-semibold tracking-wider uppercase text-muted">
                    help
                  </span>

                  <ul className="flex flex-col gap-2">
                    {content.helplinks.map((i)=>(
                      <li key={i.link} className='capitalize hover:underline underline-offset-4 text-sm'><Link href={i.link}>{i.title}</Link></li>
                    ))}
                  </ul>
                </div>
            </div>
        </div>
      
    </div>
  )
}

export default Footer
