import PageBanner from '@/components/common/PageBanner'
import React from 'react'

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
      
    </div>
  )
}

export default page
