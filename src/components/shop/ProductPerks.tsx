import { Package, Recycle, RotateCcw, Truck, type LucideIcon } from 'lucide-react'

// Edit these to match your actual policies
const perks: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: RotateCcw, title: '7 day returns', text: 'Not right? Send it back within 7 days.' },
  { icon: Truck, title: 'Fast shipping', text: 'Dispatched in 1–2 working days.' },
  { icon: Package, title: 'Flat-packed', text: 'Slots together in minutes, no tools.' },
  { icon: Recycle, title: 'Fully recyclable', text: 'Goes in the paper bin when you move on.' },
]

const ProductPerks = () => {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 tablet:grid-cols-4 gap-6">
      {perks.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex flex-col gap-3 bg-kraft/10 border border-kraft/30 p-6 transition-colors duration-300 hover:border-kraft">
          <span className="w-11 h-11 rounded-full bg-paper flex items-center justify-center">
            <Icon size={20} strokeWidth={1.75} className="text-kraft" aria-hidden />
          </span>
          <span className="font-display font-bold text-xl tracking-tight">{title}</span>
          <span className="text-sm text-muted">{text}</span>
        </li>
      ))}
    </ul>
  )
}

export default ProductPerks
