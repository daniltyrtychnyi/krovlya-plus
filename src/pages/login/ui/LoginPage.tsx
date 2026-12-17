import { LoginForm } from '@/features/auth-by-email'

const LoginPage = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold text-white">
            Кровля Плюс
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Войдите в систему складского учёта
          </p>
        </div>

        <LoginForm />
      </div>
    </main>
  )
}

export default LoginPage
