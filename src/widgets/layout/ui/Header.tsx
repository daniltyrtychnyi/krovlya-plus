import { useState } from 'react'
import { useLocation } from 'react-router'
import { LogOut, Menu } from 'lucide-react'

import { signOut } from '@/features/auth-by-email'
import { useAuth } from '@/app/providers/AuthProvider'
import Button from '@/shared/ui/button'

interface HeaderProps {
  onMenuClick: () => void
}

const pageTitles: Record<string, string> = {
  '/': 'Главная',
  '/products': 'Товары',
  '/categories': 'Категории',
  '/operations': 'Складские операции',
  '/stock': 'Складские остатки',
  '/analytics': 'Аналитика',
}

const Header = ({ onMenuClick }: HeaderProps) => {
  const { pathname } = useLocation()
  const { session } = useAuth()

  const [isLoading, setIsLoading] = useState(false)

  const title = pageTitles[pathname] ?? 'Кровля Плюс'

  const user = session?.user
  const fullName =
    typeof user?.user_metadata?.full_name === 'string'
      ? user.user_metadata.full_name
      : null

  const handleSignOut = async () => {
    setIsLoading(true)

    try {
      await signOut()
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-800 bg-slate-900 px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Открыть меню"
          className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 md:hidden"
        >
          <Menu size={22} />
        </button>

        <h2 className="truncate text-lg font-semibold text-white">
          {title}
        </h2>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-medium text-white">
            {fullName ?? user?.email}
          </p>
          {fullName && (
            <p className="text-xs text-slate-400">
              {user?.email}
            </p>
          )}
        </div>

        <span className="hidden text-sm text-slate-400 xl:block">
          Система складского учёта
        </span>

        <Button
          variant="secondary"
          onClick={handleSignOut}
          disabled={isLoading}
        >
          <LogOut size={16} />
          <span className="hidden sm:inline">
            {isLoading ? 'Выход...' : 'Выйти'}
          </span>
        </Button>
      </div>
    </header>
  )
}

export default Header