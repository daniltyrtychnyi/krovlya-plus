import { supabase } from '@/shared/api'
import type { CreateStockMovementDto, StockMovement, StockMovementWithProduct } from '../model/types'

export const createStockMovement = async (
    movement: CreateStockMovementDto
): Promise<StockMovement> => {
    const { data, error } = await supabase
        .rpc('create_stock_movement', {
            p_product_id: movement.product_id,
            p_movement_type: movement.movement_type,
            p_quantity: movement.quantity,
            p_reason: movement.reason ?? null,
        })

    if (error) {
        throw error
    }

    return data
}

export const getStockMovements = async (): Promise<StockMovementWithProduct[]> => {
    const { data, error } = await supabase
        .from('stock_movements')
        .select(`
            id,
            product_id,
            movement_type,
            quantity,
            reason,
            created_at,
            products (
                article,
                name,
                unit
            )
        `)
        .order('created_at', { ascending: false })

    if (error) {
        throw error
    }

    return data
}
