"use client"
import React from 'react'
import { motion } from 'framer-motion'

const ITEMS = [
  'Emotional connection',
  'Anonymous expression',
  'AI emotional insights',
  'Comforting community',
  'Safe emotional sharing',
  'Emotional understanding'
]

export const WhySoulSync: React.FC = ()=>{
  return (
    <section id="vision" className="py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-lg font-semibold text-coffee mb-4">Why SoulSync</h3>
        <p className="text-coffee/80 mb-6">A premium space designed to honor feelings with intelligence, anonymity and human warmth.</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {ITEMS.map((it,i)=> (
            <motion.div key={it} initial={{scale:0.98,opacity:0}} whileInView={{scale:1,opacity:1}} viewport={{once:true}} transition={{delay:i*0.08}} className="glass p-4 rounded-xl soft-glow">
              <div className="font-medium text-coffee">{it}</div>
              <div className="text-xs text-coffee/70 mt-2">{it === 'AI emotional insights' ? 'Subtle, non-invasive analysis for greater empathy.' : 'Designed to hold space and encourage honest expression.'}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhySoulSync
