import React from 'react'

export const Logo: React.FC<{className?:string}> = ({className}) => {
  return (
    <div className={className} aria-hidden>
      <svg width="36" height="36" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="g" x1="0" x2="1">
            <stop offset="0" stopColor="#FFDCC2" />
            <stop offset="1" stopColor="#C7A79A" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="64" height="64" rx="12" fill="url(#g)" opacity="0.12" />
        <circle cx="32" cy="24" r="10" fill="#EDE2D2" />
        <path d="M20 44 C28 36, 36 36, 44 44" stroke="#9C7C67" strokeWidth="3" strokeLinecap="round" fill="none"/>
      </svg>
    </div>
  )
}

export default Logo
