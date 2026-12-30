import React from 'react'
import SectionHeading from './SectionHeading'

const ContactFormSection = () => {
  return (
    <div className='py-15 pt-5 px-8'>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-4">
                <SectionHeading title={<>write <br/> to us <span className='text-kraft'>.</span></>} />
                <p className="text-ink max-w-md">Pick a topic, tell us what's going on</p>
            </div>
            
        </div>
      
    </div>
  )
}

export default ContactFormSection
