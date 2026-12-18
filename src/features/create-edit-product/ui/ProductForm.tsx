import type { ChangeEvent, FormEvent } from 'react'
import type { Category } from '@/entities/category'
import type { ProductFormValues } from '@/entities/product'
import Input from '@/shared/ui/input'
import Button from '@/shared/ui/button'

interface ProductFormProps {
    formData: ProductFormValues
    categories: Category[]
    isSubmitting: boolean
    isEditing: boolean
    onChange: (
        event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => void
    onSubmit: (event: FormEvent<HTMLFormElement>) => void
    onCancel: () => void
}

const ProductForm = ({
    formData,
    categories,
    isSubmitting,
    isEditing,
    onChange,
    onSubmit,
    onCancel
}: ProductFormProps) => {
    return (
        <form
            onSubmit={onSubmit}
            className="mb-8 grid grid-cols-1 gap-4 rounded-xl border border-slate-800 p-5 sm:grid-cols-2 lg:grid-cols-3"
        >
            <div>
                <label className="mb-2 block text-sm text-slate-400">
                    Артикул
                </label>
                <Input
                    name="article"
                    placeholder="Например, PIL-001"
                    value={formData.article}
                    onChange={onChange}
                />
            </div>

            <div>
                <label className="mb-2 block text-sm text-slate-400">
                    Название товара
                </label>
                <Input
                    name="name"
                    placeholder="Например, Доска обрезная"
                    value={formData.name}
                    onChange={onChange}
                />
            </div>

            <div>
                <label className="mb-2 block text-sm text-slate-400">
                    Категория
                </label>
                <select
                    name="category_id"
                    value={formData.category_id}
                    onChange={onChange}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-white"
                >
                    <option value="">Без категории</option>

                    {categories.map(({ id, name }) => (
                        <option key={id} value={id}>
                            {name}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label className="mb-2 block text-sm text-slate-400">
                    Единица измерения
                </label>
                <Input
                    name="unit"
                    placeholder="Например, шт, м, кг"
                    value={formData.unit}
                    onChange={onChange}
                />
            </div>

            <div>
                <label className="mb-2 block text-sm text-slate-400">
                    Цена за единицу (₽)
                </label>
                <Input
                    name="price"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="Введите цену"
                    value={formData.price}
                    onChange={onChange}
                />
            </div>

            <div>
                <label className="mb-2 block text-sm text-slate-400">
                    Минимальный остаток
                </label>
                <Input
                    name="min_quantity"
                    type="number"
                    min="0"
                    step="0.001"
                    placeholder="Введите количество"
                    value={formData.min_quantity}
                    onChange={onChange}
                />
            </div>

            <div className="flex flex-wrap gap-3 sm:col-span-2 lg:col-span-3">
                <Button
                    type="submit"
                    disabled={isSubmitting}
                >
                    {isSubmitting
                        ? 'Сохранение...'
                        : isEditing
                            ? 'Сохранить изменения'
                            : 'Добавить товар'}
                </Button>

                {isEditing && (
                    <Button
                        type="button"
                        onClick={onCancel}
                        disabled={isSubmitting}
                    >
                        Отменить редактирование
                    </Button>
                )}
            </div>
        </form>
    )
}

export default ProductForm