import { supabase } from '@/shared/api'

export const getCategories = async () => {
    const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name')

    if (error) {
        throw error
    }

    return data
}

const normalizedCategoryName = (name: string) => {
    const clearName = name.trim().toLowerCase()

    return clearName[0].toUpperCase() + clearName.slice(1)
}

export const createCategory = async (name: string) => {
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

export const updateCategory = async (id: string, name: string) => {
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

export const deleteCategory = async (id: string) => {
    const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', id)

    if (error) {
        return error
    }
}
