import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Check, X } from 'lucide-react'
import PageBanner from '@/components/common/PageBanner'
import SectionHeading from '@/components/common/SectionHeading'
import LightButton from '@/components/common/LightButton'

export const metadata: Metadata = {
  title: 'Recycling | SMAP',
  description: 'SMAP furniture is paper board through and through. Take it apart, flatten it and put it out with your paper and cardboard recycling.',
}

const steps = [
  {
    title: 'Take it apart',
    text: 'Work backwards from how you built it and slide each joint straight out. No screws or fixings to hunt for.',
  },
  {
    title: 'Flatten it',
    text: 'Lay the panels flat and stack them. Big panels can be folded or cut down to fit your bin.',
  },
  {
    title: 'Keep it clean and dry',
    text: 'Recycling takes clean, dry board. Leave it inside until collection day so rain doesn’t soak it.',
  },
  {
    title: 'Put it out with the paper',
    text: 'It goes in your paper and cardboard recycling. Too much for one bin? Your local recycling centre or transfer station takes cardboard too.',
  },
]

const yes = ['Clean, dry panels', 'Printed panels: the inks recycle with the board', 'The shipping box and paper packing (peel off the tape)']
const no = ['Board soaked through or mouldy', 'Board stained with food or grease', 'Anything you added yourself, like tape or stickers']

const pad = (n: number) => String(n).padStart(2, '0')

export default function RecyclingPage() {
  return (
    <div>
      <PageBanner
        title={<>Recycling<span className="text-kraft">.</span></>}
        description="Moving, or the kids outgrew it? Fold it back down and put it out with the paper."
        breadCrumbs={[{ label: 'recycling' }]}
      />

      {/* steps */}
      <div className="px-8 py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 tablet:grid-cols-2 gap-12">
          <div className="relative aspect-[5/4] tablet:aspect-[4/5] tablet:sticky tablet:top-32 tablet:self-start">
            <Image src="/images/packaging.webp" alt="Flat-packed SMAP board ready to recycle" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>

          <div className="flex flex-col gap-8">
            <SectionHeading eyebrow="end of life" title={<>Back to paper<span className="text-kraft">.</span></>} />
            <p className="text-muted text-lg max-w-lg">
              Every piece is corrugated and honeycomb board, with no plastic laminates or metal fixings to remove. When you’re done
              with it, it goes back into the paper stream.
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

      {/* what goes in */}
      <div className="px-8 py-15 bg-paper-2">
        <div className="max-w-7xl mx-auto grid grid-cols-1 tablet:grid-cols-2 gap-6">
          <div className="flex flex-col gap-4 p-6 sm:p-8 border border-kraft/30 bg-kraft/10">
            <h3 className="font-display font-bold text-2xl tracking-tight">In the recycling</h3>
            <ul className="flex flex-col gap-3">
              {yes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-ink/80">
                  <Check aria-hidden size={20} className="shrink-0 mt-0.5 text-kraft" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4 p-6 sm:p-8 border border-line bg-paper">
            <h3 className="font-display font-bold text-2xl tracking-tight">Not in the recycling</h3>
            <ul className="flex flex-col gap-3">
              {no.map((item) => (
                <li key={item} className="flex items-start gap-3 text-ink/80">
                  <X aria-hidden size={20} className="shrink-0 mt-0.5 text-muted" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="max-w-7xl mx-auto mt-6 text-sm text-muted">
          Collection rules differ between councils. If you’re not sure, check your council’s recycling page.
        </p>
      </div>

      {/* before you recycle */}
      <div className="px-8 py-20 bg-ink">
        <div className="max-w-7xl mx-auto flex flex-wrap items-end justify-between gap-8">
          <div className="flex flex-col gap-4">
            <SectionHeading
              eyebrow="before you recycle"
              titleColor="text-paper"
              eyebrowColor="text-paper-2/70"
              title={<>Pass it on<span className="text-kraft">.</span></>}
            />
            <p className="text-paper-2/70 text-lg max-w-md">
              Still in good shape? It packs flat and weighs next to nothing, so it’s easy to hand to a friend, a flatmate or the
              next tenant.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <LightButton label="shop new pieces" link="/shop" />
            <Link href="/assembly-guides" className="text-sm font-medium text-paper underline underline-offset-4 hover:text-kraft">
              Taking it apart? See the guide
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
