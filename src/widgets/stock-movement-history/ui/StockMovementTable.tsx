
import type { StockMovementWithProduct } from '@/entities/stock-movement'

interface StockMovementTableProps {
    movements: StockMovementWithProduct[]
}

const movementLabels = {
    receipt: 'Поступление',
    issue: 'Отпуск',
    write_off: 'Списание',
}

const StockMovementTable = ({ movements }: StockMovementTableProps) => {
    if (movements.length === 0) {
        return (
            <p className="py-8 text-center text-sm text-slate-400">
                Операций пока нет.
            </p>
        )
    }

    return (
        <div className="overflow-x-auto rounded-xl border border-slate-700">
            <table className="w-full text-left text-sm">
                <thead className="bg-slate-900 text-slate-400">
                    <tr>
                        <th className="px-4 py-3 font-medium">Дата</th>
                        <th className="px-4 py-3 font-medium">Товар</th>
                        <th className="px-4 py-3 font-medium">Тип</th>
                        <th className="px-4 py-3 font-medium">Количество</th>
                        <th className="px-4 py-3 font-medium">Причина</th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-slate-700">
                    {movements.map((movement) => (
                        <tr key={movement.id} className="text-slate-300">
                            <td className="whitespace-nowrap px-4 py-3">
                                {new Intl.DateTimeFormat('ru-RU', {
                                    dateStyle: 'short',
                                    timeStyle: 'short',
                                }).format(new Date(movement.created_at))}
                            </td>

                            <td className="px-4 py-3">
                                {movement.products
                                    ? `${movement.products.article} — ${movement.products.name}`
                                    : 'Товар не найден'}
                            </td>

                            <td className="px-4 py-3">
                                {movementLabels[movement.movement_type]}
                            </td>

                            <td className="whitespace-nowrap px-4 py-3">
                                {movement.quantity} {movement.products?.unit ?? ''}
                            </td>

                            <td className="px-4 py-3">
                                {movement.reason || '—'}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default StockMovementTable
