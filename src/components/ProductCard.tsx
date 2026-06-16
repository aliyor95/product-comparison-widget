import { motion } from 'framer-motion'
import type { Product } from '../types/product'

interface ProductCardProps {
  product: Product
  isSelected: boolean
  /** True when the selection limit is reached and this card is not selected. */
  isDisabled: boolean
  onToggle: (id: string) => void
}

export function ProductCard({ product, isSelected, isDisabled, onToggle }: ProductCardProps) {
  return (
    <motion.div
      layout
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={`flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-colors ${
        isSelected ? 'border-brand-500 ring-2 ring-brand-200' : 'border-gray-200'
      }`}
    >
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          onError={(e) => {
            e.currentTarget.style.visibility = 'hidden'
          }}
        />
        {isSelected && (
          <span className="absolute right-3 top-3 rounded-full bg-brand-600 px-2.5 py-1 text-xs font-semibold text-white shadow">
            Selected
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-brand-600">{product.brand}</p>
        <h3 className="mt-0.5 text-lg font-semibold text-gray-900">{product.name}</h3>
        <div className="mt-1 flex items-baseline gap-2 text-sm text-gray-500">
          <span className="text-xl font-bold text-gray-900">
            ${product.specs.price.toLocaleString()}
          </span>
          <span>
            · {product.specs.storage} GB · {product.specs.ram} GB RAM
          </span>
        </div>

        <button
          type="button"
          disabled={isDisabled}
          onClick={() => onToggle(product.id)}
          className={`mt-4 w-full rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 ${
            isSelected
              ? 'bg-brand-600 text-white hover:bg-brand-700'
              : isDisabled
                ? 'cursor-not-allowed bg-gray-100 text-gray-400'
                : 'bg-brand-50 text-brand-700 hover:bg-brand-100'
          }`}
        >
          {isSelected ? 'Remove from Compare' : isDisabled ? 'Limit Reached' : 'Add to Compare'}
        </button>
      </div>
    </motion.div>
  )
}
