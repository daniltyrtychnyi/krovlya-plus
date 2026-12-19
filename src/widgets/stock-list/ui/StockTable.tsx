import type { StockItem } from '@/entities/stock'

interface StockTableProps {
    stock: StockItem[]
}

const StockTable = ({ stock }: StockTableProps) => {
    if (stock.length === 0) {
        return (
            <p className="py-8 text-center text-sm text-slate-400">
                Товары на складе отсутствуют.
            </p>
        )
    }

    return (
        <div className="overflow-x-auto rounded-xl border border-slate-700">
            <table className="w-full text-left text-sm">
                <thead className="bg-slate-900 text-slate-400">
                    <tr>
                        <th className="px-4 py-3 font-medium">Артикул</th>
                        <th className="px-4 py-3 font-medium">Товар</th>
                        <th className="px-4 py-3 font-medium">Категория</th>
                        <th className="px-4 py-3 font-medium">Остаток</th>
                        <th className="px-4 py-3 font-medium">Минимум</th>
                        <th className="px-4 py-3 font-medium">Статус</th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-slate-700">
                    {stock.filter((item) => item.is_active).map((item) => {
                        const isLowStock = item.quantity <= item.min_quantity

                        return (
                            <tr key={item.product_id} className="text-slate-300">
                                <td className="whitespace-nowrap px-4 py-3">
                                    {item.article}
                                </td>

                                <td className="px-4 py-3 font-medium text-white">
                                    {item.name}
                                </td>

                                <td className="px-4 py-3">
                                    {item.category_name || '—'}
                                </td>

                                <td className="whitespace-nowrap px-4 py-3">
                                    {item.quantity} {item.unit}
                                </td>

                                <td className="whitespace-nowrap px-4 py-3">
                                    {item.min_quantity} {item.unit}
                                </td>

                                <td className="px-4 py-3">
                                    {isLowStock ? (
                                        <span className="text-red-400">
                                            Низкий запас
                                        </span>
                                    ) : (
                                        <span className="text-green-400">
                                            В норме
                                        </span>
                                    )}
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}

export default StockTable
