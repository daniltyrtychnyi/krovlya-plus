import type { Category } from '@/entities/category'
import Input from '@/shared/ui/input'

interface ProductFiltersProps {
    searchQuery: string
    selectedCategory: string
    categories: Category[]
    onSearchChange: (value: string) => void
    onCategoryChange: (value: string) => void
}

const ProductFilters = ({
    searchQuery,
    selectedCategory,
    categories,
    onSearchChange,
    onCategoryChange,
}: ProductFiltersProps) => {
    return (
        <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
                <label
                    htmlFor="product-search"
                    className="mb-2 block text-sm text-slate-400"
                >
                    Поиск товаров
                </label>

                <Input
                    id="product-search"
                    type="text"
                    value={searchQuery}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder="Артикул, название или категория"
                />
            </div>

            <div>
                <label
                    htmlFor="category-filter"
                    className="mb-2 block text-sm text-slate-400"
                >
                    Фильтр по категории
                </label>

                <select
                    id="category-filter"
                    value={selectedCategory}
                    onChange={(event) => onCategoryChange(event.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-white"
                >
                    <option value="">Все категории</option>

                    {categories.map(({ id, name }) => (
                        <option key={id} value={id}>
                            {name}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    )
}

export default ProductFilters