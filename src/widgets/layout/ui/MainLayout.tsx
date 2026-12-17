import { Outlet } from 'react-router'
import Sidebar from './Sidebar'
import Header from './Header'

const MainLayout = () => {
  return (
    <div className="flex min-h-screen bg-slate-950">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header />

        <main className="flex-1 p-8 text-white">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default MainLayout