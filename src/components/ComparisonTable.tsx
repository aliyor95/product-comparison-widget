import { AnimatePresence, motion } from 'framer-motion'
import type { Product } from '../types/product'
import { specRows } from '../data/products'

interface ComparisonTableProps {
  products: Product[]
  onRemove: (id: string) => void
}

/**
 * Returns true when the selected products do not all share the same value for
 * the given spec, i.e. the row should be highlighted as a difference.
 */
function rowHasDifference(products: Product[], key: keyof Product['specs']): boolean {
  if (products.length < 2) return false
  const first = products[0].specs[key]
  return products.some((p) => p.specs[key] !== first)
}

export function ComparisonTable({ products, onRemove }: ComparisonTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th
                scope="col"
                className="sticky left-0 z-10 bg-gray-50 px-5 py-4 text-sm font-semibold text-gray-500"
              >
                Specification
              </th>
              <AnimatePresence initial={false}>
                {products.map((product) => (
                  <motion.th
                    key={product.id}
                    scope="col"
                    layout
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                    className="min-w-[180px] px-5 py-4 align-top"
                  >
                    <div className="flex flex-col gap-2">
                      <span className="text-xs font-medium uppercase tracking-wide text-brand-600">
                        {product.brand}
                      </span>
                      <span className="text-base font-semibold text-gray-900">{product.name}</span>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        className="inline-flex w-fit items-center gap-1 rounded-lg bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                        aria-label={`Remove ${product.name} from comparison`}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="h-3.5 w-3.5"
                        >
                          <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
                        </svg>
                        Remove
                      </button>
                    </div>
                  </motion.th>
                ))}
              </AnimatePresence>
            </tr>
          </thead>
          <tbody>
            {specRows.map((row) => {
              const highlighted = rowHasDifference(products, row.key)
              return (
                <motion.tr
                  key={row.key}
                  layout
                  className={`border-b border-gray-100 transition-colors last:border-b-0 ${
                    highlighted ? 'bg-brand-50/70' : 'bg-white'
                  }`}
                >
                  <th
                    scope="row"
                    className={`sticky left-0 z-10 px-5 py-3.5 text-sm font-medium text-gray-700 ${
                      highlighted ? 'bg-brand-50/70' : 'bg-white'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {row.label}
                      {highlighted && (
                        <span className="rounded-full bg-brand-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-brand-700">
                          Differs
                        </span>
                      )}
                    </span>
                  </th>
                  <AnimatePresence initial={false}>
                    {products.map((product) => (
                      <motion.td
                        key={product.id}
                        layout
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                        className="px-5 py-3.5 text-sm text-gray-900"
                      >
                        {row.format(product.specs[row.key])}
                      </motion.td>
                    ))}
                  </AnimatePresence>
                </motion.tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
