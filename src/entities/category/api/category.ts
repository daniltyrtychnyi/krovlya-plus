import type { Category } from '../model/types'
import { supabase } from '@/shared/api'
import normalizedCategoryName from '@/shared/utils/toSentenceCase' 

export const getCategories = async (): Promise<Category[]> => {
    const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name')

    if (error) {
        throw error
    }

    return data
}

export const createCategory = async (name: string): Promise<Category> => {
    const normalizedName = normalizedCategoryName(name)

    const { data, error } = await supabase
        .from('categories')
        .insert({ name: normalizedName })
        .select()
        .single()

    if (error) {
        throw error
    }

    return data
}

export const updateCategory = async (id: string, name: string): Promise<Category> => {
    const normalizedName = normalizedCategoryName(name)

    const { data, error } = await supabase
        .from('categories')
        .update({ name: normalizedName })
        .eq('id', id)
        .select()
        .single()

    if (error) {
        throw error
    }

    return data
}

export const deleteCategory = async (id: string): Promise<void> => {
    const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', id)

    if (error) {
        throw error
    }
}
