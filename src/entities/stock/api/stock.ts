import { supabase } from '@/shared/api'
import type { StockItem } from '../model/types'

export const getStock = async (): Promise<StockItem[]> => {
    const { data, error } = await supabase
        .from('product_stock')
        .select('*')
        .order('name')

    if (error) {
        throw error
    }

    return data
}