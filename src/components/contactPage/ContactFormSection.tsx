import React from 'react'
import SectionHeading from '../common/SectionHeading'
import ContactForm from './ContactForm'

const ContactFormSection = () => {
  return (
    <div className='py-15 pt-5 px-8'>
        <div className="max-w-7xl mx-auto grid grid-cols-1 tablet:grid-cols-2 gap-10">
            <div className="flex flex-col gap-4">
                <SectionHeading title={<>write <br/> to us <span className='text-kraft'>.</span></>} />
                <p className="text-ink max-w-md">Pick a topic, tell us what's going on</p>
            </div>

            <ContactForm/>
            
        </div>
      
    </div>
  )
}

export default ContactFormSection
