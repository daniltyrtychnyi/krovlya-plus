import { NavLink } from 'react-router'

const navigation = [
  { title: 'Главная', path: '/' },
  { title: 'Товары', path: '/products' },
  { title: 'Категории', path: '/categories' },
  { title: 'Операции', path: '/operations' },
  { title: 'Остатки', path: '/stock' },
  { title: 'Аналитика', path: '/analytics' },
]

const Sidebar = () => {
  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col border-r border-slate-800 bg-slate-900 p-5">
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