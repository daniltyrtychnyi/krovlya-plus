export type MovementType = 'receipt' | 'issue' | 'write_off'

export interface CreateStockMovementDto {
    product_id: string
    movement_type: MovementType
    quantity: number
    reason?: string
}

export interface StockMovement {
    id: string
    product_id: string
    movement_type: MovementType
    quantity: number
    reason: string | null
    created_at: string
}

export interface StockMovementWithProduct extends StockMovement {
    products: {
        article: string
        name: string
        unit: string
    } | null
}