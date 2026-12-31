import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Clock } from 'lucide-react'
import PageBanner from '@/components/common/PageBanner'
import SectionHeading from '@/components/common/SectionHeading'
import LightButton from '@/components/common/LightButton'
import { getProducts } from '@/lib/shopify/products'
import type { Product } from '@/lib/shopify/types'

// Product list comes from Shopify; webhooks refresh it, this is the safety net
export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Assembly guides | SMAP',
  description: 'How to put together SMAP paper furniture: no tools, no screws, no glue, and most pieces in under 15 minutes.',
}

const facts = [
  { value: '< 15', label: 'minutes for most pieces' },
  { value: '0', label: 'tools, screws or glue' },
  { value: '1', label: 'flat box per piece' },
]

const steps = [
  {
    title: 'Clear a space',
    text: 'Find a clean, dry patch of floor about twice the size of the finished piece. Lay every panel out flat, printed side up.',
  },
  {
    title: 'Match the prints',
    text: 'Each panel is printed with where it goes. Group them by their labels before you start, so nothing gets slotted in the wrong place.',
  },
  {
    title: 'Slot it together',
    text: 'Start with the largest panel. Line each tab up with its slot and push straight in, not at an angle, until the joint sits fully home.',
  },
  {
    title: 'Check, then sit',
    text: 'Press down on the top and corners so every joint is seated, and check it stands level. Then it’s ready to use.',
  },
]

const tips = [
  { title: 'Don’t force it', text: 'If a slot fights you, check the print. A wrong panel is the usual reason, and forcing it can crush the edge.' },
  { title: 'Keep it dry', text: 'Assemble indoors on a dry floor. Paper board doesn’t like standing water, damp floors or the outdoors.' },
  { title: 'Taking it apart', text: 'Moving? Work in reverse and slide each joint straight out. It packs flat again for the next place.' },
]

const pad = (n: number) => String(n).padStart(2, '0')

// cardImage lives in a client component file, so the server page picks the image itself
const productImage = (p: Product) => {
  const first = p.media.find((m) => m.type === 'image')
  return first?.type === 'image' ? first : (p.variants.find((v) => v.image)?.image ?? null)
}

export default async function AssemblyGuidesPage() {
  const products = await getProducts()

  return (
    <div>
      <PageBanner
        title={<>Assembly guides<span className="text-kraft">.</span></>}
        description="Flat in the box, furniture in minutes. No tools, no screws, no glue, just tabs and slots."
        breadCrumbs={[{ label: 'assembly guides' }]}
      />

      {/* quick facts */}
      <div className="px-8 py-15 border-b border-line">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
          {facts.map((f) => (
            <div key={f.label} className="flex items-center gap-4">
              <span className="font-display font-black text-[clamp(2.5rem,6vw,4rem)] tracking-tighter leading-none">{f.value}</span>
              <span className="text-xs text-muted font-semibold uppercase tracking-wide max-w-[10rem]">{f.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* general steps */}
      <div className="px-8 py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 tablet:grid-cols-2 gap-12">
          <div className="relative aspect-[5/4] tablet:aspect-[4/5] tablet:sticky tablet:top-32 tablet:self-start">
            <Image src="/images/assembly.webp" alt="Paper furniture panels being slotted together" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>

          <div className="flex flex-col gap-8">
            <SectionHeading eyebrow="every piece" title={<>Four steps<span className="text-kraft">.</span></>} />
            <p className="text-muted text-lg max-w-lg">
              Every SMAP piece goes together the same way. Your box also has a printed guide for that piece.
            </p>

            <ol className="flex flex-col">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-8 py-5 border-t border-line last:border-b">
                  <span className="font-semibold text-xs text-muted tabular-nums">{pad(i + 1)}</span>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-bold font-display text-2xl tracking-tight leading-none">{s.title}</h3>
                    <p className="text-muted max-w-lg">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* tips */}
      <div className="px-8 py-15 bg-paper-2">
        <div className="max-w-7xl mx-auto grid grid-cols-1 tablet:grid-cols-3 gap-6">
          {tips.map((t) => (
            <div key={t.title} className="flex flex-col gap-3 p-6 border border-kraft/30 bg-kraft/10 hover:border-kraft transition-colors">
              <h3 className="font-display font-bold text-xl tracking-tight">{t.title}</h3>
              <p className="text-ink/80">{t.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* per product */}
      {products.length > 0 && (
        <div className="px-8 py-20">
          <div className="max-w-7xl mx-auto flex flex-col gap-10">
            <SectionHeading eyebrow="by piece" title={<>Find your piece<span className="text-kraft">.</span></>} />

            <ul className="grid grid-cols-1 sm:grid-cols-2 tablet:grid-cols-3 gap-4">
              {products.map((p) => {
                const image = productImage(p)
                return (
                  <li key={p.id}>
                    <Link
                      href={`/shop/${p.handle}`}
                      className="group flex items-center gap-4 p-4 border border-line hover:border-ink transition-colors"
                    >
                      <span className="relative shrink-0 size-20 bg-paper-2 overflow-hidden">
                        {image && <Image src={image.url} alt={image.altText} fill sizes="80px" className="object-cover" />}
                      </span>
                      <span className="flex flex-col gap-1 min-w-0">
                        <span className="font-display font-bold text-lg tracking-tight truncate">{p.title}</span>
                        {p.specs.assemblyTime && (
                          <span className="flex items-center gap-1.5 text-sm text-muted">
                            <Clock aria-hidden size={14} /> {p.specs.assemblyTime}
                          </span>
                        )}
                      </span>
                      <ArrowRight aria-hidden size={18} className="ml-auto shrink-0 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      )}

      {/* help */}
      <div className="px-8 py-20 bg-ink">
        <div className="max-w-7xl mx-auto flex flex-wrap items-end justify-between gap-8">
          <div className="flex flex-col gap-4">
            <SectionHeading
              eyebrow="stuck?"
              titleColor="text-paper"
              eyebrowColor="text-paper-2/70"
              title={<>A panel won’t<br />slot in<span className="text-kraft">.</span></>}
            />
            <p className="text-paper-2/70 text-lg max-w-md">
              Send us a photo of where you’re up to and we’ll help you finish it. Missing or damaged part? We’ll send a new one.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <LightButton label="get help" link="/contact" />
            {/* the ink DarkButton would disappear on this ink band */}
            <Link href="/recycling" className="text-sm font-medium text-paper underline underline-offset-4 hover:text-kraft">
              How to recycle it
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
