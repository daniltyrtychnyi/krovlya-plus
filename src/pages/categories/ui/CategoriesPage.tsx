import { useState, useEffect } from 'react'
import type { FormEvent } from 'react'
import { getCategories, createCategory, updateCategory, deleteCategory } from '@/entities/category'
import Input from '@/shared/ui/input'
import Button from '@/shared/ui/button'

interface Category {
    id: string
    name: string
    created_at: string
}

const CategoriesPage = () => {
    const [categories, setCategories] = useState<Category[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')

    const [name, setName] = useState('')
    const [isCreating, setIsCreating] = useState(false)

    const [editingId, setEditingId] = useState<string | null>(null)
    const [editingName, setEditingName] = useState('')

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const data = await getCategories()
                setCategories(data)
            } catch {
                setError('Не удалось загрузить категории.')
            } finally {
                setIsLoading(false)
            }
        }

        fetchCategories()
    }, [])

    const handleCreateCategory = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault()

        const clearName = name.trim()

        if (!clearName) return

        setIsCreating(true)
        setError('')

        try {
            const newCategory = await createCategory(clearName)

            setCategories((prevCategories) => [
                ...prevCategories,
                newCategory,
            ])

            setName('')
        } catch {
            setError('Не удалось добавить категорию. Возможно, такое название уже существует.')
        } finally {
            setIsCreating(false)
        }
    }

    const handleEdit = (category: Category) => {
        setEditingId(category.id)
        setEditingName(category.name)
        setError('')
    }

    const handleUpdate = async (id: string) => {
        const clearName = editingName.trim()

        if (!clearName) return

        setError('')

        try {
            const updatedCategory = await updateCategory(id, clearName)

            setCategories((prevCategories) => {
                return prevCategories.map((category) =>
                    category.id === id ? updatedCategory : category
                )
            })

            setEditingId(null)
            setEditingName('')
        } catch {
            setError('Не удалось обновить категорию. Возможно, такое название уже существует.')
        }
    }

    const handleCancelEdit = () => {
        setEditingId(null)
        setEditingName('')
    }

    const handleDelete = async (id: string) => {
        const isConfirm = confirm('Вы действительно хотите удалить эту категорию?')

        if (!isConfirm) {
            return
        }

        setError('')

        try {
            await deleteCategory(id)

            setCategories((prevCategories) => prevCategories.filter((category) => category.id !== id))
        } catch {
            setError('Не удалось удалить категорию.')
        }
    }

    if (isLoading) {
        return <p className="text-slate-400">Загрузка категорий...</p>
    }

    return (
        <div>
            <h1 className="mb-6 text-2xl font-semibold">
                Категории товаров
            </h1>

            {error && (
                <p className="mb-4 text-sm text-red-400">
                    {error}
                </p>
            )}

            <form
                onSubmit={handleCreateCategory}
                className="mb-6 flex flex-col gap-3 sm:flex-row"
            >
                <Input
                    type="text"
                    placeholder="Название категории"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                />

                <Button
                    type="submit"
                    disabled={isCreating || !name.trim()}
                >
                    {isCreating ? 'Добавление...' : 'Добавить'}
                </Button>
            </form>

            {categories.length === 0 ? (
                <p className="text-slate-400">
                    Категорий пока нет
                </p>
            ) : (
                <div className="overflow-x-auto rounded-xl border border-slate-800">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-900 text-slate-400">
                            <tr>
                                <th className="px-5 py-3">
                                    Название
                                </th>
                                <th className="px-5 py-3">
                                    Дата создания
                                </th>
                                <th className="px-5 py-3">
                                    Действия
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {categories.map(({ id, name, created_at }) => (
                                <tr
                                    key={id}
                                    className="border-t border-slate-800"
                                >
                                    <td className="px-5 py-4">
                                        {editingId === id ? (
                                            <Input
                                                value={editingName}
                                                onChange={(event) =>
                                                    setEditingName(event.target.value)
                                                }
                                            />
                                        ) : (
                                            name
                                        )}
                                    </td>

                                    <td className="px-5 py-4 text-slate-400">
                                        {new Date(created_at).toLocaleDateString('ru-RU')}
                                    </td>

                                    <td className="px-5 py-4">
                                        {editingId === id ? (
                                            <div className="flex gap-2">
                                                <Button
                                                    type="button"
                                                    onClick={() => handleUpdate(id)}
                                                    disabled={!editingName.trim()}
                                                >
                                                    Сохранить
                                                </Button>

                                                <Button
                                                    type="button"
                                                    onClick={handleCancelEdit}
                                                >
                                                    Отмена
                                                </Button>
                                            </div>
                                        ) : (
                                            <div className="flex gap-2">
                                                <Button
                                                    type="button"
                                                    onClick={() => handleEdit({ id, name, created_at })}
                                                >
                                                    Редактировать
                                                </Button>

                                                <Button
                                                    type="button"
                                                    onClick={() => handleDelete(id)}
                                                >
                                                    Удалить
                                                </Button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}

export default CategoriesPage
