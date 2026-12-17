import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../providers/AuthProvider'

const ProtectedRoute = () => {
    const { session, isLoading } = useAuth()

    if (isLoading) {
        return <div>Проверка авторизации...</div>
    }

    if (!session) {
        return <Navigate to="/login" replace />
    }

    return <Outlet />
}

export default ProtectedRoute
