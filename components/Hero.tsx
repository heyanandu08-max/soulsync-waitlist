"use client"
import React, {useState} from 'react'
import { motion } from 'framer-motion'
import { Button } from './ui/Button'

export const Hero: React.FC = ()=>{
  const [pos,setPos] = useState({x:0,y:0})
  return (
    <section id="hero" className="min-h-[80vh] flex items-center justify-center relative px-6 py-24">
      <div onMouseMove={(e)=>{
        const {left,top,width,height} = (e.currentTarget as HTMLElement).getBoundingClientRect()
        setPos({x: (e.clientX - left - width/2)/20, y: (e.clientY - top - height/2)/20})
      }} className="max-w-4xl w-full relative text-center">
        <div className="absolute inset-0 rounded-3xl pointer-events-none"/>
        <motion.div style={{translateX:pos.x, translateY:pos.y}} className="mx-auto orb mb-8 grid place-items-center">
          <motion.div initial={{scale:0.98}} animate={{scale:[0.98,1.02,0.99]}} transition={{duration:6,repeat:Infinity}} className="w-full h-full rounded-full"/>
        </motion.div>

        <h1 className="text-3xl sm:text-5xl font-semibold text-coffee leading-tight mb-4">Some feelings are easier to type than say.</h1>
        <p className="text-coffee/80 max-w-2xl mx-auto mb-6">SoulSync is building a digital sanctuary where emotions become connection.</p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <Button className="w-full sm:w-auto">Join the Waitlist</Button>
          <Button variant="ghost" className="w-full sm:w-auto">Explore the Vision</Button>
        </div>
      </div>
    </section>
  )
}

export default Hero
