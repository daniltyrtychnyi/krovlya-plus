import { useEffect, useState } from 'react'
import { getProducts, createProduct, updateProduct } from '../api/product'
import type { ProductWithCategory, CreateProductDto } from './types'

export const useProducts = () => {
    const [products, setProducts] = useState<ProductWithCategory[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await getProducts()
                setProducts(data)
            } catch {
                setError('Не удалось загрузить товары.')
            } finally {
                setIsLoading(false)
            }
        }

        fetchProducts()
    }, [])

    const addProduct = async (productData: CreateProductDto) => {
        const newProduct = await createProduct(productData)

        setProducts((prevProducts) => [
            ...prevProducts,
            newProduct,
        ])

        return newProduct
    }

    const editProduct = async (
        id: string,
        productData: CreateProductDto,
    ) => {
        const updatedProduct = await updateProduct(id, productData)

        setProducts((prevProducts) =>
            prevProducts.map((product) =>
                product.id === id ? updatedProduct : product)
        )

        return updatedProduct
    }

    return {
        products,
        setProducts,
        isLoading,
        error,
        setError,
        addProduct,
        editProduct,
    }
}