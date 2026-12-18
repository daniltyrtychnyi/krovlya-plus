import type { CreateProductDto, ProductWithCategory } from '../model/types'
import { supabase } from '@/shared/api'

export const getProducts = async (): Promise<ProductWithCategory[]> => {
    const { data, error } = await supabase
        .from('products')
        .select(`
            *,
            categories (
                name
            )
            `)
        .order('name')

    if (error) {
        throw error
    }

    return data
}

export const createProduct = async (product: CreateProductDto): Promise<ProductWithCategory> => {
    const { data, error } = await supabase
        .from('products')
        .insert(product)
        .select(`
            *,
            categories (
                name
            )
        `)
        .single()

    if (error) {
        throw error
    }

    return data
}

export const updateProduct = async (
    id: string,
    product: CreateProductDto
): Promise<ProductWithCategory> => {
    const { data, error } = await supabase
        .from('products')
        .update(product)
        .eq('id', id)
        .select(`
            *,
            categories (
                name
            )    
            `
        )
        .single()

    if (error) {
        throw error
    }

    return data
}
