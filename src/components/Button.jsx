import { Link } from 'react-router-dom'

const VARIANTES = {
  primary: 'bg-indigo-600 text-white hover:bg-indigo-700 focus-visible:outline-indigo-600',
  dark: 'bg-[#1e2d50] text-white hover:bg-[#16223f] focus-visible:outline-[#1e2d50]',
  outline: 'border border-neutral-300 bg-white text-neutral-900 hover:bg-neutral-100 focus-visible:outline-neutral-500',
  link: 'text-indigo-700 hover:text-indigo-900 hover:underline px-0 py-0',
}

// Com a prop "to", o botão vira um Link do react-router (navegação sem recarregar)
export function Button({
  children,
  variant = 'primary',
  type = 'button',
  to,
  className = '',
  ...props
}) {
  const classes = `inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTES[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
