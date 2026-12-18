import type { ProductWithCategory } from '@/entities/product'

interface ProductTableProps {
    products: ProductWithCategory[]
    onEdit: (product: ProductWithCategory) => void,
}

const ProductTable = ({ products, onEdit }: ProductTableProps) => {
    return (
        <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left text-sm">
                <thead className="bg-slate-900 text-slate-400">
                    <tr>
                        <th className="px-5 py-3">Артикул</th>
                        <th className="px-5 py-3">Название</th>
                        <th className="px-5 py-3">Категория</th>
                        <th className="px-5 py-3">Ед. изм.</th>
                        <th className="px-5 py-3">Цена</th>
                        <th className="px-4 py-3 text-left">
                            Действия
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {products.length > 0 ? (
                        products.map((product) => (
                            <tr
                                key={product.id}
                                className="border-t border-slate-800"
                            >
                                <td className="px-5 py-4">
                                    {product.article}
                                </td>
                                <td className="px-5 py-4">
                                    {product.name}
                                </td>
                                <td className="px-5 py-4">
                                    {product.categories?.name ?? '—'}
                                </td>
                                <td className="px-5 py-4">
                                    {product.unit}
                                </td>
                                <td className="px-5 py-4">
                                    {product.price.toString()}&nbsp;&#8381;
                                </td>
                                <button
                                    type="button"
                                    onClick={() => onEdit(product)}
                                    className="text-sm text-blue-400 transition hover:text-blue-300 px-5 py-4"
                                >
                                    Редактировать
                                </button>
                            </tr>
                        ))
                    )
                        : (
                            <tr>
                                <td colSpan={6} className="px-5 py-8 text-center text-slate-400">
                                    По вашему запросу ничего не найдено
                                </td>
                            </tr>
                        )
                    }
                </tbody>
            </table>
        </div>
    )
}

export default ProductTable
