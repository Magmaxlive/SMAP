import type { Product } from '@/lib/shopify/types'
import ProductCard from './ProductCard'

const ProductGrid = ({ products, empty = 'No products here yet.' }: { products: Product[]; empty?: string }) => {
  if (!products.length) return <p className="text-muted">{empty}</p>
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 tablet:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}

export default ProductGrid
