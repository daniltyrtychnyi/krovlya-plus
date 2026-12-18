import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import ProductForm from '@/features/create-edit-product/ui/ProductForm'
import ProductFilters from '@/features/filter-products/ui/ProductFilters'
import { ProductTable } from '@/widgets/product-list'
import { useProducts } from '@/entities/product'
import type { ProductWithCategory, ProductFormValues, CreateProductDto } from '@/entities/product'
import { useCategories } from '@/entities/category'

const initialFormData: ProductFormValues = {
    article: '',
    name: '',
    category_id: '',
    unit: '',
    price: '',
    min_quantity: '',
}

const ProductsPage = () => {
    const {
        products,
        isLoading,
        error,
        setError,
        addProduct,
        editProduct,
    } = useProducts()
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('')

    const [isCreating, setIsCreating] = useState(false)
    const [formData, setFormData] = useState<ProductFormValues>(initialFormData)
    const [editingProductId, setEditingProductId] = useState<string | null>(null)

    const {
        categories,
        isLoading: isCategoriesLoading,
        error: categoriesError,
    } = useCategories()

    const handleChange = (
        event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = event.target

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleEditProduct = (product: ProductWithCategory) => {
        setEditingProductId(product.id)

        setFormData({
            article: product.article,
            name: product.name,
            category_id: product.category_id ?? '',
            unit: product.unit,
            price: product.price.toString(),
            min_quantity: product.min_quantity.toString(),
        })

        setError('')
    }

    const handleCancelEdit = () => {
        setEditingProductId(null)
        setFormData(initialFormData)
        setError('')
    }

    const validateProduct = () => {
        if (!formData.article.trim()) {
            return 'Введите артикул товара.'
        }

        if (!formData.name.trim()) {
            return 'Введите название товара.'
        }

        if (!formData.unit.trim()) {
            return 'Укажите единицу измерения.'
        }

        if (!formData.price.trim()) {
            return 'Введите цену товара.'
        }

        if (!formData.min_quantity.trim()) {
            return 'Введите минимальный остаток.'
        }

        const price = Number(formData.price)
        const minQuantity = Number(formData.min_quantity)

        if (!Number.isFinite(price) || price < 0) {
            return 'Цена должна быть неотрицательным числом.'
        }

        if (!Number.isFinite(minQuantity) || minQuantity < 0) {
            return 'Минимальный остаток должен быть неотрицательным числом.'
        }

        return null
    }

    const handleSubmitProduct = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault()

        const validationError = validateProduct()

        if (validationError) {
            setError(validationError)
            return
        }

        setIsCreating(true)
        setError('')

        const productData: CreateProductDto = {
            article: formData.article.trim().toUpperCase(),
            name: formData.name.trim().replace(/\s+/g, ' '),
            category_id: formData.category_id || null,
            unit: formData.unit.trim().toLowerCase(),
            price: Number(formData.price),
            min_quantity: Number(formData.min_quantity),
        }

        try {
            if (editingProductId) {
                await editProduct(editingProductId, productData)
                setEditingProductId(null)
            } else {
                await addProduct(productData)
            }

            setFormData(initialFormData)
        } catch (error: unknown) {
            console.error('Ошибка создания товара:', error)

            const errorCode = (
                error as { code?: string }
            ).code

            if (errorCode === '23505') {
                setError('Товар с таким артикулом уже существует.')
            } else {
                setError('Не удалось добавить товар. Попробуйте ещё раз.')
            }
        } finally {
            setIsCreating(false)
        }
    }

    if (isLoading) {
        return <p className="text-slate-400">Загрузка товаров...</p>
    }

    const filteredProducts = products.filter((product) => {
        const clearQuery = searchQuery.trim().toLowerCase()

        const matchesSearch =
            product.article.toLowerCase().includes(clearQuery) ||
            product.name.toLowerCase().includes(clearQuery) ||
            product.categories?.name.toLowerCase().includes(clearQuery)

        const matchesCategory =
            selectedCategory === '' ||
            product.category_id === selectedCategory

        return matchesSearch && matchesCategory
    })

    return (
        <div>
            <h1 className="mb-6 text-2xl font-semibold">
                Товары
            </h1>

            <ProductForm
                formData={formData}
                categories={categories}
                isSubmitting={isCreating}
                isEditing={editingProductId !== null}
                onChange={handleChange}
                onSubmit={handleSubmitProduct}
                onCancel={handleCancelEdit}
            />

            {categoriesError && (
                <p className="mb-4 text-sm text-red-400">
                    {categoriesError}
                </p>
            )}

            {isCategoriesLoading ? (
                <p className="text-slate-400">Загрузка категорий...</p>
            ) : (
                <p className="mb-2">Загружено категорий: {categories.length}</p>
            )}

            {error && (
                <p className="mb-4 text-sm text-red-400">
                    {error}
                </p>
            )}

            <ProductFilters
                searchQuery={searchQuery}
                selectedCategory={selectedCategory}
                categories={categories}
                onSearchChange={setSearchQuery}
                onCategoryChange={setSelectedCategory}
            />

            {products.length === 0 ? (
                <p className="text-slate-400">
                    Товаров пока нет
                </p>
            ) : (
                <ProductTable products={filteredProducts} onEdit={handleEditProduct} />
            )}
        </div>
    )
}

export default ProductsPage
