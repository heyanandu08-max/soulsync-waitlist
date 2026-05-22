"use client"
import React from 'react'
import { Logo } from './Logo'
import { Button } from './ui/Button'
import { motion } from 'framer-motion'

export const Navbar: React.FC = () => {
  const logoPath = '/soulsync-logo.png'
  const scrollTo = (id: string)=>{
    const el = document.getElementById(id)
    if(el) el.scrollIntoView({behavior:'smooth',block:'center'})
  }
  return (
    <motion.header initial={{y:-20,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:0.6}} className="fixed left-1/2 transform -translate-x-1/2 top-6 z-50 w-[92%] max-w-4xl glass soft-glow px-5 py-3 rounded-2xl backdrop-blur-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <img src={logoPath} alt="SoulSync" onError={(e)=>{ (e.currentTarget as HTMLImageElement).style.display='none' }} className="w-9 h-9 rounded-md object-cover" />
            <div className="hidden sm:block">
              <Logo />
            </div>
          </div>
          <nav className="hidden sm:flex gap-6 text-sm text-coffee/80">
            <button onClick={()=>scrollTo('vision')} className="hover:underline">Vision</button>
            <button onClick={()=>scrollTo('community')} className="hover:underline">Community</button>
            <button onClick={()=>scrollTo('insights')} className="hover:underline">AI Insights</button>
            <button onClick={()=>scrollTo('waitlist')} className="hover:underline">Waitlist</button>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" onClick={()=>scrollTo('vision')}>Explore SoulSync</Button>
          <Button onClick={()=>scrollTo('waitlist')}>Join Waitlist</Button>
        </div>
      </div>
    </motion.header>
  )
}

export default Navbar
