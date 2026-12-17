import { NavLink } from 'react-router'

interface SidebarProps {
  isOpen: boolean
  onNavigate: () => void
}

const navigation = [
  { title: 'Главная', path: '/' },
  { title: 'Товары', path: '/products' },
  { title: 'Категории', path: '/categories' },
  { title: 'Операции', path: '/operations' },
  { title: 'Остатки', path: '/stock' },
  { title: 'Аналитика', path: '/analytics' },
]

const Sidebar = ({ isOpen, onNavigate }: SidebarProps) => {
  return (
    <aside
      className={`
        fixed inset-y-0 left-0 z-50 flex min-h-screen w-64
        flex-col border-r border-slate-800 bg-slate-900 p-5
        transition-transform duration-200
        md:static md:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}
    >
      <div className="mb-10">
        <h1 className="text-xl font-bold text-white">Кровля Плюс</h1>
        <p className="mt-1 text-sm text-slate-400">
          Управление складом
        </p>
      </div>

      <nav className="flex flex-col gap-2">
        {navigation.map(({ title, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            onClick={onNavigate}
            className={({ isActive }) =>
              `rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            {title}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar