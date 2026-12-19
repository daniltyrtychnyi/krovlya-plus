import { useCallback, useEffect, useState } from 'react'
import { getStock } from '../api/stock'
import type { StockItem } from './types'

export const useStock = () => {
    const [stock, setStock] = useState<StockItem[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')

    const refetch = useCallback(async () => {
        try {
            setError('')
            const data = await getStock()
            setStock(data)
        } catch (error) {
            console.error('Ошибка загрузки остатков: ', error)
            setError('Не удалось загрузить остатки.')
        } finally {
            setIsLoading(false)
        }
    }, [])

    useEffect(() => {
        refetch()
    }, [refetch])

    return {
        stock,
        isLoading,
        error,
        refetch,
    }
}