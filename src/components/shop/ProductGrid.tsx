import { Frown } from 'lucide-react'
import type { Product } from '@/lib/shopify/types'
import ProductCard from './ProductCard'
import BackButton from '../common/BackButton';

type Props = { products: Product[]; empty?: string; collectionHandle?: string }

const ProductGrid = ({ products, empty = 'No products here yet.', collectionHandle }: Props) => {
  if (!products.length) return <div className='flex flex-col justify-center items-center gap-4'>
      <span className="grid place-items-center size-20 rounded-full bg-kraft/10 border border-kraft/30 text-kraft">
        <Frown aria-hidden className="size-10" strokeWidth={1.5} />
      </span>
      <p className="text-muted text-lg text-center font-medium">{empty}</p>
      <BackButton className="flex gap-2 justify-center items-center h-fit w-fit bg-ink border border-ink rounded-full hover:bg-paper-2 p-2 px-3 text-sm font-medium text-paper hover:text-ink cursor-pointer" />
  </div>
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 tablet:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} collectionHandle={collectionHandle} />
      ))}
    </div>
  )
}

export default ProductGrid
