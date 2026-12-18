import { useCallback, useEffect, useState } from 'react'
import { getStockMovements } from '../api/stockMovement'
import type { StockMovementWithProduct } from './types'

export const useStockMovements = () => {
    const [movements, setMovements] = useState<StockMovementWithProduct[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')

    const refetch = useCallback(async () => {
        try {
            setError('')
            const data = await getStockMovements()
            setMovements(data)
        } catch (error: unknown) {
            console.error('Ошибка загрузки истории операций:', error)

            if (
                typeof error === 'object' &&
                error !== null &&
                'message' in error &&
                typeof error.message === 'string'
            ) {
                setError(error.message)
            } else {
                setError('Не удалось загрузить историю операций.')
            }
        } finally {
            setIsLoading(false)
        }
    }, [])

    useEffect(() => {
        void refetch()
    }, [refetch])

    return {
        movements,
        isLoading,
        error,
        refetch,
    }
}
