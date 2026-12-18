export interface Product {
    id: string,
    article: string,
    name: string,
    category_id: string | null,
    unit: string,
    price: number,
    min_quantity: number,
    is_active: boolean,
    created_at: string,
    updated_at: string,
}

export type CreateProductDto = {
    article: string
    name: string
    category_id: string | null
    unit: string
    price: number
    min_quantity: number
}

export interface ProductFormValues {
    article: string
    name: string
    category_id: string
    unit: string
    price: string
    min_quantity: string
}

export interface ProductWithCategory extends Product {
    categories: {
        name: string
    } | null
}