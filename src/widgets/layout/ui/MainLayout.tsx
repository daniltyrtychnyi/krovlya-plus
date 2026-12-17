import { useState } from 'react'
import { Outlet } from 'react-router'

import Sidebar from './Sidebar'
import Header from './Header'

const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const closeSidebar = () => {
    setIsSidebarOpen(false)
  }

  return (
    <div className="flex min-h-screen bg-slate-950">
      <Sidebar
        isOpen={isSidebarOpen}
        onNavigate={closeSidebar}
      />

      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Закрыть меню"
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <Header onMenuClick={() => setIsSidebarOpen(true)} />

        <main className="min-w-0 flex-1 p-4 text-white sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default MainLayout