import { Plus } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import DarkButton from '../common/DarkButton'

// General questions shown on every product page. Edit to match your real policies.
const faqs: { q: string; a: string }[] = [
  {
    q: 'Is cardboard furniture actually strong?',
    a: 'Yes. Corrugated and honeycomb board are engineered for load: the flute and hexagon cells spread weight the same way an aircraft panel does. Each piece lists its tested maximum load in the specs above.',
  },
  {
    q: 'How long does assembly take?',
    a: 'Most pieces slot together in under 15 minutes. There are no screws, glue or tools, just tabs and slots, with a printed guide in the box.',
  },
  {
    q: 'What happens if it gets wet?',
    a: 'A spill wiped up quickly is fine. Paper board isn’t made for standing water, damp floors or outdoor use, so keep it indoors and away from wet areas.',
  },
  {
    q: 'How do I recycle it?',
    a: 'Flatten it and put it in your paper and cardboard recycling. The board and inks are recyclable, with no plastic laminates or metal fixings to remove.',
  },
  {
    q: 'How fast is shipping?',
    a: 'Orders are dispatched in 1–2 working days. Because everything packs flat, delivery is usually quicker and cheaper than for regular furniture. You’ll get a tracking link by email.',
  },
  {
    q: 'Can I return it?',
    a: 'Yes, within 7 days of delivery, unassembled and in its original packaging. Contact us and we’ll arrange the return.',
  },
]

const pad = (n: number) => String(n).padStart(2, '0')

const ProductFaqs = () => {
  return (
    <div className="grid grid-cols-1 tablet:grid-cols-2 gap-10 tablet:gap-16">
      {/* left: heading + contact prompt, stays in view while the list scrolls */}
      <div className="flex flex-col items-start gap-6 tablet:sticky tablet:top-32 tablet:self-start">
        <SectionHeading eyebrow="good to know" title={<>Questions<span className="text-kraft">.</span></>} />
        <p className="text-muted max-w-sm">
          The things people ask before their first piece of paper furniture. Something else on your mind?
        </p>
        <DarkButton label="ask us" link="/contact" />
      </div>

      {/* right: numbered accordion */}
      <div className="flex flex-col gap-3">
        {faqs.map(({ q, a }, index) => (
          // Native <details>: works without JavaScript and is keyboard accessible
          <details
            key={q}
            className="group border border-line bg-paper transition-colors duration-300 open:bg-paper-2 open:border-ink hover:border-ink"
          >
            <summary className="grid grid-cols-[auto_1fr_auto] items-center gap-4 sm:gap-6 p-5 sm:p-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <span className="text-xs font-semibold text-muted tabular-nums">
                {pad(index + 1)} / {pad(faqs.length)}
              </span>
              <span className="font-display font-bold text-lg sm:text-xl tracking-tight">{q}</span>
              <span className="p-2 rounded-full border border-line transition-colors duration-300 group-open:bg-ink group-open:border-ink group-open:text-paper">
                <Plus size={16} className="transition-transform duration-300 group-open:rotate-45" aria-hidden />
              </span>
            </summary>
            {/* indented to line up with the question, past the number column */}
            <p className="px-5 pb-6 sm:pl-[5.75rem] sm:pr-16 text-ink/80 max-w-2xl">{a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}

export default ProductFaqs
