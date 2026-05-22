"use client"
import React from 'react'
import { motion } from 'framer-motion'

const THOUGHTS = [
  'I feel lost tonight.',
  'Someone finally understood me.',
  'Overthinking again at 2AM.',
  'Today finally felt peaceful.',
  'I miss talking honestly.'
]

export const FloatingThoughts: React.FC = ()=>{
  return (
    <section className="py-12 px-6">
      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-5 gap-4">
        {THOUGHTS.map((t,i)=> (
          <motion.div initial={{y:10,opacity:0}} whileInView={{y:0,opacity:1}} viewport={{once:true}} transition={{delay:i*0.12}} key={t} className="glass soft-glow p-4 rounded-2xl text-sm text-coffee/90">
            <div className="text-xs text-coffee/60 mb-1">Anonymous</div>
            <div className="font-medium">{t}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default FloatingThoughts
