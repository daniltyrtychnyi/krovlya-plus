import { Route, Routes } from 'react-router'
import { MainLayout } from '@/widgets/layout'


const AppRouter = () => {
    return (
        <>
            <Routes>
                <Route path="/" element={<MainLayout />}></Route>
                <Route path="/products" element={<h1>Товары</h1>} />
                <Route path="/categories" element={<h1>Категории</h1>} />
                <Route path="/operations" element={<h1>Операции</h1>} />
                <Route path="/stock" element={<h1>Остатки</h1>} />
                <Route path="/analytics" element={<h1>Аналитика</h1>} />
            </Routes>
        </>
    )
}

export default AppRouter