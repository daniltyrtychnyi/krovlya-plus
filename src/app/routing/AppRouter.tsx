import { Route, Routes } from 'react-router'
import { MainLayout } from '@/widgets/layout'
import DashboardPage from '@/pages/dashboard'
import ProductsPage from '@/pages/products'
import CategoriesPage from '@/pages/categories'
import OperationsPage  from '@/pages/operations'
import StockPage from '@/pages/stock'
import AnalyticsPage from '@/pages/analytics'

const AppRouter = () => {
    return (
        <>
            <Routes>
                <Route path="/" element={<MainLayout />}>
                <Route index element={<DashboardPage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/categories" element={<CategoriesPage />} />
                <Route path="/operations" element={<OperationsPage />} />
                <Route path="/stock" element={<StockPage />} />
                <Route path="/analytics" element={<AnalyticsPage />} />
                </Route>
            </Routes>
        </>
    )
}

export default AppRouter