import { Route, Routes } from 'react-router'
import ProtectedRoute from './ProtectedRoute'
import { MainLayout } from '@/widgets/layout'
import LoginPage from '@/pages/login'
import DashboardPage from '@/pages/dashboard'
import ProductsPage from '@/pages/products'
import CategoriesPage from '@/pages/categories'
import OperationsPage from '@/pages/operations'
import StockPage from '@/pages/stock'
import AnalyticsPage from '@/pages/analytics'

const AppRouter = () => {
    return (
        <>
            <Routes>
                <Route path="/login" element={<LoginPage />} />

                <Route element={<ProtectedRoute />}>
                    <Route path="/" element={<MainLayout />}>
                        <Route index element={<DashboardPage />} />
                        <Route path="/products" element={<ProductsPage />} />
                        <Route path="/categories" element={<CategoriesPage />} />
                        <Route path="/operations" element={<OperationsPage />} />
                        <Route path="/stock" element={<StockPage />} />
                        <Route path="/analytics" element={<AnalyticsPage />} />
                    </Route>
                </Route>
            </Routes>
        </>
    )
}

export default AppRouter