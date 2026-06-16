import type { Product } from '../types/product'
import { ProductCard } from './ProductCard'

interface ProductListProps {
  products: Product[]
  selectedIds: string[]
  maxReached: boolean
  onToggle: (id: string) => void
}

export function ProductList({ products, selectedIds, maxReached, onToggle }: ProductListProps) {
  return (
    <section aria-label="Product list">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => {
          const isSelected = selectedIds.includes(product.id)
          return (
            <ProductCard
              key={product.id}
              product={product}
              isSelected={isSelected}
              isDisabled={maxReached && !isSelected}
              onToggle={onToggle}
            />
          )
        })}
      </div>
    </section>
  )
}
