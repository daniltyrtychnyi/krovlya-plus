import { useLocation } from 'react-router'

const pageTitles: Record<string, string> = {
  '/': 'Главная',
  '/products': 'Товары',
  '/categories': 'Категории',
  '/operations': 'Складские операции',
  '/stock': 'Складские остатки',
  '/analytics': 'Аналитика',
}

const Header = () => {
  const { pathname } = useLocation()
  const title = pageTitles[pathname] ?? 'Кровля Плюс'

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-800 bg-slate-900 px-8">
      <h2 className="text-lg font-semibold text-white">{title}</h2>

      <span className="text-sm text-slate-400">
        Система складского учёта
      </span>
    </header>
  )
}

export default Header