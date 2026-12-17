import type { ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'danger'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant,
}

const variants: Record<ButtonVariant, string> = {
    'primary': 'bg-blue-600 text-white hover:bg-blue-700',
    'secondary': 'bg-slate-700 text-white hover:bg-slate-600',
    'danger': 'bg-red-600 text-white hover:bg-red-700',
}

const Button = ({
    variant = 'primary',
    className = '',
    children,
    ...rest
}: ButtonProps) => {
    return (
        <button
            className={`
                inline-flex items-center justify-center gap-2
                rounded-lg px-4 py-2
                text-sm font-medium
                transition-colors
                disabled:cursor-not-allowed disabled:opacity-50
                ${variants[variant]}
                ${className}
            `}
            {...rest}
        >
            {children}
        </button>
    )
}

export default Button
