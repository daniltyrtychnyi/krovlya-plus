
import { Plus, Search } from 'lucide-react'
import Button from '@/shared/ui/button'
import Input from '@/shared/ui/input'

const ProductsPage = () => {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">
                        Товары
                    </h1>
                    <p className="mt-1 text-sm text-slate-400">
                        Управление номенклатурой строительных материалов
                    </p>
                </div>
                <Button>
                    <Plus size={18} />
                    Добавить товар
                </Button>
            </div>
            <div className="relative max-w-md">
                <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                />

                <Input
                    type="search"
                    placeholder="Поиск по названию или артикулу..."
                    className="pl-10"
                />
            </div>
        </div>
    )
}

export default ProductsPage
