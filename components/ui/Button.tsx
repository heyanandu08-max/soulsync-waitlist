import React from 'react'

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & {variant?: 'primary'|'ghost'}> = ({children,variant='primary',...props}) => {
  const base = "rounded-xl px-4 py-2 text-sm font-medium shadow-sm transition-all duration-300"
  const primary = "bg-gradient-to-r from-[#FFDCC2] to-[#C7A79A] text-coffee hover:brightness-105"
  const ghost = "bg-transparent text-coffee/85 ring-1 ring-white/30 glass hover:backdrop-brightness-105"
  return (
    <button {...props} className={`${base} ${variant==='primary'?primary:ghost} ${props.className||''}`}>
      {children}
    </button>
  )
}

export default Button
