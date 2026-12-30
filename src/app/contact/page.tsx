import ContactCard from '@/components/contactPage/ContactCard'
import ContactFormSection from '@/components/contactPage/ContactFormSection'
import PageBanner from '@/components/common/PageBanner'
import { contact } from '@/data/ContactData'
import React from 'react'
import LocationSection from '@/components/contactPage/LocationSection'


const page = () => {
  return (
    <div>
        <PageBanner 
            title={<>Say hello<span className='text-kraft'>.</span></>}
            description="A question about a piece, a print of your own, or a panel that won't slot in."
            breadCrumbs={[
                {
                    label : 'contact'
                }
            ]}
            />

            {/* contact cards */}
            <div className="py-15 px-8">
              <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 tablet:grid-cols-3 gap-4">
                {contact.map((i)=>{
                  const icon = i.icon;
                  return(
                    <ContactCard key={i.title} icon={icon} title={i.title} content={i.content} link={i.link} />
                  )
                })}
              </div>
            </div>

            {/* form section */}
            <ContactFormSection/>

            {/* location section */}
            <LocationSection/>
      
    </div>
  )
}

export default page
