import { useCallback, useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MAX_COMPARE, products } from './data/products'
import { useLocalStorage } from './hooks/useLocalStorage'
import { ProductList } from './components/ProductList'
import { ComparisonTable } from './components/ComparisonTable'

const STORAGE_KEY = 'pcw:selected-product-ids'

export default function App() {
  const [selectedIds, setSelectedIds] = useLocalStorage<string[]>(STORAGE_KEY, [])

  // Keep only ids that still map to a known product (guards against stale storage).
  const selectedProducts = useMemo(
    () =>
      selectedIds
        .map((id) => products.find((p) => p.id === id))
        .filter((p): p is (typeof products)[number] => Boolean(p)),
    [selectedIds],
  )

  const maxReached = selectedProducts.length >= MAX_COMPARE

  const toggleProduct = useCallback(
    (id: string) => {
      setSelectedIds((prev) => {
        if (prev.includes(id)) {
          return prev.filter((existing) => existing !== id)
        }
        if (prev.length >= MAX_COMPARE) {
          window.alert(`You can compare up to ${MAX_COMPARE} products at a time.`)
          return prev
        }
        return [...prev, id]
      })
    },
    [setSelectedIds],
  )

  const removeProduct = useCallback(
    (id: string) => {
      setSelectedIds((prev) => prev.filter((existing) => existing !== id))
    },
    [setSelectedIds],
  )

  const clearAll = useCallback(() => setSelectedIds([]), [setSelectedIds])

  return (
    <div className="min-h-screen">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path d="M15.5 2A1.5 1.5 0 0 0 14 3.5v13a1.5 1.5 0 0 0 3 0v-13A1.5 1.5 0 0 0 15.5 2ZM10 5a1.5 1.5 0 0 0-1.5 1.5v10a1.5 1.5 0 0 0 3 0v-10A1.5 1.5 0 0 0 10 5ZM4.5 9A1.5 1.5 0 0 0 3 10.5v6a1.5 1.5 0 0 0 3 0v-6A1.5 1.5 0 0 0 4.5 9Z" />
              </svg>
            </span>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              Product Comparison Widget
            </h1>
          </div>
          <p className="text-sm text-gray-500">
            Select up to {MAX_COMPARE} smartphones to compare their specs side by side.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">All Products</h2>
          <span
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              maxReached ? 'bg-brand-100 text-brand-700' : 'bg-gray-100 text-gray-600'
            }`}
          >
            {selectedProducts.length} / {MAX_COMPARE} selected
          </span>
        </div>

        <ProductList
          products={products}
          selectedIds={selectedIds}
          maxReached={maxReached}
          onToggle={toggleProduct}
        />

        <section className="mt-12" aria-label="Comparison">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Comparison</h2>
            <AnimatePresence>
              {selectedProducts.length > 0 && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={clearAll}
                  className="text-sm font-semibold text-brand-700 hover:text-brand-800"
                >
                  Clear all
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            {selectedProducts.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center"
              >
                <p className="text-base font-semibold text-gray-700">No products selected yet</p>
                <p className="mt-1 text-sm text-gray-500">
                  Add products from the list above to start comparing.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="table"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                <ComparisonTable products={selectedProducts} onRemove={removeProduct} />
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      <footer className="mx-auto max-w-7xl px-4 py-8 text-center text-xs text-gray-400 sm:px-6 lg:px-8">
        Rows shaded in red indicate specs that differ across the selected products.
      </footer>
    </div>
  )
}
