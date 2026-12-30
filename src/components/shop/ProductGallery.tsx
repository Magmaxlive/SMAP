'use client'

import Image from 'next/image'
import type { Media } from '@/lib/shopify/types'

type Props = {
  media: Media[]
  index: number
  onIndexChange: (index: number) => void
  title: string
}

const mediaKey = (m: Media) => (m.type === 'image' ? m.url : m.videoUrl)

const ProductGallery = ({ media, index, onIndexChange, title }: Props) => {
  const current = media[index] ?? media[0]

  if (!current) {
    return <div className="aspect-[4/5] bg-paper-2" aria-label={`${title}: no image yet`} />
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-[4/5] bg-paper-2 overflow-hidden">
        {current.type === 'image' ? (
          <Image
            key={current.url}
            src={current.url}
            alt={current.altText}
            fill
            sizes="(min-width:1344px) 616px, (min-width:1024px) 50vw, 100vw"
            className="object-cover"
            loading="eager"
            fetchPriority="high"
          />
        ) : (
          <video
            key={current.videoUrl}
            src={current.videoUrl}
            poster={current.previewUrl || undefined}
            controls
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
      </div>

      {media.length > 1 && (
        <div className="grid grid-cols-5 gap-3">
          {media.map((m, i) => (
            <button
              key={mediaKey(m)}
              type="button"
              onClick={() => onIndexChange(i)}
              aria-label={`Show image ${i + 1} of ${media.length}`}
              aria-current={i === index}
              className={`relative aspect-square bg-paper-2 overflow-hidden cursor-pointer border ${
                i === index ? 'border-ink' : 'border-transparent hover:border-line'
              }`}
            >
              <Image
                src={m.type === 'image' ? m.url : m.previewUrl || '/images/mark.svg'}
                alt=""
                fill
                sizes="120px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductGallery
