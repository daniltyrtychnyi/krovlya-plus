export interface StockItem {
    product_id: string
    article: string
    name: string
    category_name: string | null
    unit: string
    min_quantity: number
    is_active: boolean
    quantity: number
}