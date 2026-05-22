import '../styles/globals.css'
import React from 'react'
import { Navbar } from '../components/Navbar'
import Particles from '../components/Particles'

export const metadata = {
  title: 'SoulSync',
  description: 'A safe digital sanctuary for emotions.'
}

export default function RootLayout({ children }: { children: React.ReactNode }){
  return (
    <html lang="en">
      <body className="min-h-screen">
        <Navbar />
        <div className="relative min-h-screen overflow-hidden">
          <Particles />
          {children}
        </div>
      </body>
    </html>
  )
}
