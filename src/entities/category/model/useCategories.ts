import { useEffect, useState } from 'react'
import { getCategories } from '../api/category'
import type { Category } from './types'

export const useCategories = () => {
    const [categories, setCategories] = useState<Category[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const data = await getCategories()
                setCategories(data)
            } catch {
                setError('Не удалось загрузить категории.')
            } finally {
                setIsLoading(false)
            }
        }

        fetchCategories()
    }, [])

    return {
        categories,
        setCategories,
        isLoading,
        error,
    }
}
