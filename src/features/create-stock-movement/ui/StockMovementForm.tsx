import { useState } from 'react'
import type { FormEvent } from 'react'
import type { ProductWithCategory } from '@/entities/product'
import type { MovementType, CreateStockMovementDto } from '@/entities/stock-movement'
import Input from '@/shared/ui/input'
import Button from '@/shared/ui/button'

interface StockMovementFormProps {
    products: ProductWithCategory[]
    isSubmitting: boolean
    onSubmit: (movement: CreateStockMovementDto) => Promise<void>
}

const StockMovementForm = ({
    products,
    isSubmitting,
    onSubmit,
}: StockMovementFormProps) => {
    const [productId, setProductId] = useState('')
    const [movementType, setMovementType] = useState<MovementType>('receipt')
    const [quantity, setQuantity] = useState('')
    const [reason, setReason] = useState('')
    const [error, setError] = useState('')

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        const parsedQuantity = Number(quantity)

        if (!productId) {
            setError('Выберите товар.')
            return
        }

        if (!quantity || !Number.isFinite(parsedQuantity) || parsedQuantity <= 0) {
            setError('Введите количество больше нуля.')
            return
        }

        setError('')

        try {
            await onSubmit({
                product_id: productId,
                movement_type: movementType,
                quantity: parsedQuantity,
                reason: reason.trim() || undefined,
            })

            setProductId('')
            setMovementType('receipt')
            setQuantity('')
            setReason('')
        } catch (error: unknown) {
            console.error('Ошибка создания складской операции:', error)

            if (
                typeof error === 'object' &&
                error !== null &&
                'message' in error &&
                typeof error.message === 'string'
            ) {
                setError(error.message)
            } else {
                setError('Не удалось создать операцию. Проверьте консоль.')
            }
        }
    }



    return (
        <form
            onSubmit={handleSubmit}
            className="mb-6 rounded-xl border border-slate-700 bg-slate-900/50 p-5"
        >
            <h2 className="mb-5 text-lg font-semibold">
                Новая операция
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-2">
                    <span className="text-sm font-medium text-slate-300">
                        Товар
                    </span>
                    <select
                        value={productId}
                        onChange={(event) => setProductId(event.target.value)}
                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white outline-none transition-colors focus:border-blue-500"
                    >
                        <option value="">Выберите товар</option>
                        {products
                            .filter((product) => product.is_active)
                            .map((product) => (
                                <option key={product.id} value={product.id}>
                                    {product.article} — {product.name}
                                </option>
                            ))}
                    </select>
                </label>

                <label className="flex flex-col gap-2">
                    <span className="text-sm font-medium text-slate-300">
                        Тип операции
                    </span>
                    <select
                        value={movementType}
                        onChange={(event) =>
                            setMovementType(event.target.value as MovementType)
                        }
                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white outline-none transition-colors focus:border-blue-500"
                    >
                        <option value="receipt">Поступление</option>
                        <option value="issue">Отпуск</option>
                        <option value="write_off">Списание</option>
                    </select>
                </label>

                <label className="flex flex-col gap-2">
                    <span className="text-sm font-medium text-slate-300">
                        Количество
                    </span>
                    <Input
                        type="number"
                        value={quantity}
                        onChange={(event) => setQuantity(event.target.value)}
                        placeholder="Введите количество"
                        min="0.001"
                        step="0.001"
                    />
                </label>

                <label className="flex flex-col gap-2">
                    <span className="text-sm font-medium text-slate-300">
                        Причина / комментарий
                    </span>
                    <Input
                        value={reason}
                        onChange={(event) => setReason(event.target.value)}
                        placeholder="Например: поступление от поставщика"
                    />
                </label>
            </div>

            {error && (
                <p className="mt-4 text-sm text-red-400">{error}</p>
            )}

            <div className="mt-6">
                <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Сохранение...' : 'Создать операцию'}
                </Button>
            </div>
        </form>
    )
}

export default StockMovementForm
