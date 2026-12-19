import { useStock } from '@/entities/stock'
import { StockTable } from '@/widgets/stock-list'

const StockPage = () => {
    const {
        stock,
        isLoading,
        error,
    } = useStock()

    if (isLoading) {
        return <p className="text-slate-400">Загрузка остатков...</p>
    }

    if (error) {
        return <p className="text-red-400">{error}</p>
    }

    const activeStock = stock.filter((item) => item.is_active)

    const lowStock = activeStock.filter(
        (item) => item.quantity <= item.min_quantity
    )

    const totalValue = activeStock.reduce(
        (total, item) => total + item.quantity * (
            0
        ),
        0
    )

    return (
        <div>
            <h1 className="mb-6 text-2xl font-semibold">
                Складские остатки
            </h1>

            <div className="mb-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-5">
                    <p className="text-sm text-slate-400">
                        Позиций на складе
                    </p>
                    <p className="mt-2 text-2xl font-semibold">
                        {activeStock.length}
                    </p>
                </div>

                <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-5">
                    <p className="text-sm text-slate-400">
                        Низкий запас
                    </p>
                    <p className="mt-2 text-2xl font-semibold text-red-400">
                        {lowStock.length}
                    </p>
                </div>
            </div>

            <StockTable stock={stock} />
        </div>
    )
}

export default StockPage
