import { useState } from 'react'
import { useNavigate } from 'react-router'
import type { FormEvent } from 'react'
import { signIn } from '../api/auth'
import Button from '@/shared/ui/button'
import Input from '@/shared/ui/input'

const LoginForm = () => {
    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        setError('')
        setIsLoading(true)

        try {
            await signIn({ email, password })

            navigate('/')
        } catch {
            setError('Не удалось войти. Проверьте email и пароль.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <form
            onSubmit={onSubmit}
            className="flex flex-col gap-5"
        >
            <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm text-slate-300">
                    Email
                </label>
                <Input
                    id="email"
                    type="email"
                    placeholder="Введите Email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="password" className="text-sm text-slate-300">
                    Пароль
                </label>
                <Input
                    id="password"
                    type="password"
                    placeholder="Введите пароль"
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                />
            </div>

            {error && (
                <p className="text-sm text-red-400">
                    {error}
                </p>
            )}

            <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Выполняется вход...' : 'Войти'}
            </Button>
        </form>
    )
}

export default LoginForm
