import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> { }

const Input = ({
    className = '',
    ...rest
}: InputProps) => {
    return (
        <input
            className={`
                w-full rounded-lg border border-slate-700
                bg-slate-900 px-4 py-2.5
                text-sm text-white
                placeholder:text-slate-500
                outline-none transition-colors
                focus:border-blue-500
                disabled:cursor-not-allowed disabled:opacity-50
                ${className}
            `}
            {...rest}
        />
    )
}

export default Input