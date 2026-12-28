import React from 'react'
import ImageBanner from '../common/ImageBanner'

const content = {
    image : '/images/packaging.webp',
    mainText : <>Light stuff.<br/>Big joy.</>,
    description : 'One box, one trip up the stairs. Even the tape is printed.'
}

const LastBannerSection = () => {
  return (
    <div>
      <ImageBanner item={content}  />
    </div>
  )
}

export default LastBannerSection
