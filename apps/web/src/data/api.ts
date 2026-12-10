import type { Product } from '../types'

export async function getProducts(): Promise<Product[]> {
  const res = await fetch(`${import.meta.env.BASE_URL}mock/products.json`)
  return res.json()
}
