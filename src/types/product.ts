export interface ProductSpecs {
  /** Retail price in USD. */
  price: number
  /** Internal storage in gigabytes. */
  storage: number
  /** Memory (RAM) in gigabytes. */
  ram: number
  /** Screen size in inches. */
  screenSize: number
  /** System-on-chip / processor name. */
  processor: string
  /** Battery capacity in mAh. */
  battery: number
  /** Main camera resolution in megapixels. */
  camera: number
}

export interface Product {
  id: string
  name: string
  brand: string
  imageUrl: string
  specs: ProductSpecs
}

/** A single comparable row in the comparison table. */
export interface SpecRow {
  key: keyof ProductSpecs
  label: string
  /** Formats a raw spec value into a human-readable string. */
  format: (value: ProductSpecs[keyof ProductSpecs]) => string
}
