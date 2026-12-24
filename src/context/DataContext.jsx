import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { products as sampleProducts } from '../data/products'

const CUSTOM_PRODUCTS_KEY = 'gat.customProducts'
const ENQUIRIES_KEY = 'gat.enquiries'

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

const DataContext = createContext(null)

export function DataProvider({ children }) {
  const [customProducts, setCustomProducts] = useState(() => readJSON(CUSTOM_PRODUCTS_KEY, []))
  const [enquiries, setEnquiries] = useState(() => readJSON(ENQUIRIES_KEY, []))

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_PRODUCTS_KEY, JSON.stringify(customProducts))
    } catch {
      // ignore
    }
  }, [customProducts])

  useEffect(() => {
    try {
      localStorage.setItem(ENQUIRIES_KEY, JSON.stringify(enquiries))
    } catch {
      // ignore
    }
  }, [enquiries])

  const allProducts = useMemo(() => [...customProducts, ...sampleProducts], [customProducts])

  const getProductById = useCallback((id) => allProducts.find((p) => p.id === id), [allProducts])

  const addEnquiry = useCallback((enquiry) => {
    const record = { id: `q_${Date.now()}`, createdAt: new Date().toISOString(), ...enquiry }
    setEnquiries((prev) => [record, ...prev])
    return record
  }, [])

  const addProduct = useCallback((product) => {
    const record = { id: `p_${Date.now()}`, featured: false, ...product }
    setCustomProducts((prev) => [record, ...prev])
    return record
  }, [])

  const updateProduct = useCallback((id, updates) => {
    setCustomProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)))
  }, [])

  const deleteProduct = useCallback((id) => {
    setCustomProducts((prev) => prev.filter((p) => p.id !== id))
  }, [])

  const value = useMemo(
    () => ({
      products: allProducts,
      getProductById,
      enquiries,
      addEnquiry,
      addProduct,
      updateProduct,
      deleteProduct,
      customProducts,
    }),
    [allProducts, getProductById, enquiries, addEnquiry, addProduct, updateProduct, deleteProduct, customProducts],
  )

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used within DataProvider')
  return ctx
}
