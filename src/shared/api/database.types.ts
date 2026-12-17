export type Database = {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string
          name: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          created_at?: string
        }
        Relationships: []
      }

      products: {
        Row: {
          id: string
          article: string
          name: string
          category_id: string | null
          unit: string
          price: number
          min_quantity: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          article: string
          name: string
          category_id?: string | null
          unit: string
          price?: number
          min_quantity?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          article?: string
          name?: string
          category_id?: string | null
          unit?: string
          price?: number
          min_quantity?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'products_category_id_fkey'
            columns: ['category_id']
            isOneToOne: false
            referencedRelation: 'categories'
            referencedColumns: ['id']
          }
        ]
      }

      stock_movements: {
        Row: {
          id: string
          product_id: string
          movement_type: string
          quantity: number
          reason: string | null
          created_at: string
        }
        Insert: {
          id?: string
          product_id: string
          movement_type: string
          quantity: number
          reason?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          product_id?: string
          movement_type?: string
          quantity?: number
          reason?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'stock_movements_product_id_fkey'
            columns: ['product_id']
            isOneToOne: false
            referencedRelation: 'products'
            referencedColumns: ['id']
          }
        ]
      }
    }

    Views: {
      product_stock: {
        Row: {
          product_id: string
          article: string
          name: string
          category_name: string | null
          unit: string
          min_quantity: number
          is_active: boolean
          quantity: number
        }
        Relationships: []
      }
    }

    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
