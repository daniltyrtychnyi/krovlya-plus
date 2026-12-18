import { useState } from 'react'
import { useProducts } from '@/entities/product'
import { createStockMovement } from '@/entities/stock-movement'
import type { CreateStockMovementDto } from '@/entities/stock-movement'
import { StockMovementForm } from '@/features/create-stock-movement'
import { useStockMovements } from '@/entities/stock-movement'
import { StockMovementTable } from '@/widgets/stock-movement-history'

const OperationsPage = () => {
    const {
        products,
        isLoading,
        error: productsError,
    } = useProducts()

    const {
        movements,
        isLoading: isMovementsLoading,
        error: movementsError,
        refetch,
    } = useStockMovements()

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [successMessage, setSuccessMessage] = useState('')

    const handleCreateMovement = async (
        movement: CreateStockMovementDto
    ) => {
        setIsSubmitting(true)
        setSuccessMessage('')

        try {
            await createStockMovement(movement)

            await refetch()

            setSuccessMessage('Операция успешно создана.')
        } finally {
            setIsSubmitting(false)
        }
    }

    if (isLoading) {
        return <p>Загрузка товаров...</p>
    }

    if (productsError) {
        return <p className="text-red-600">{productsError}</p>
    }

    return (
        <div>
            <h1 className="mb-6 text-2xl font-semibold">
                Складские операции
            </h1>

            <StockMovementForm
                products={products}
                isSubmitting={isSubmitting}
                onSubmit={handleCreateMovement}
            />

            {successMessage && (
                <p className="mt-4 text-sm text-green-400">
                    {successMessage}
                </p>
            )}

            <section className="mt-8">
                <h2 className="mb-4 text-xl font-semibold">
                    История операций
                </h2>

                {isMovementsLoading ? (
                    <p className="text-slate-400">Загрузка истории...</p>
                ) : movementsError ? (
                    <p className="text-red-400">{movementsError}</p>
                ) : (
                    <StockMovementTable movements={movements} />
                )}
            </section>
        </div>
    )
}

export default OperationsPage
