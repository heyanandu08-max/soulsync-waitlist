"use client"
import React from 'react'
import { motion } from 'framer-motion'

const POSTS = [
  {id:1, text:'Tonight felt like a small victory.'},
  {id:2, text:'I cried and then felt lighter.'},
  {id:3, text:'Someone replied: "Same." and it mattered.'}
]

export const CommunityPreview: React.FC = ()=>{
  return (
    <section id="community" className="py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <h4 className="text-lg font-semibold text-coffee mb-4">Community Preview</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {POSTS.map(p=> (
            <motion.div key={p.id} className="glass p-4 rounded-2xl soft-glow" initial={{y:8,opacity:0}} whileInView={{y:0,opacity:1}} viewport={{once:true}}>
              <div className="text-sm text-coffee/80 mb-2">Anonymous</div>
              <div className="font-medium">{p.text}</div>
              <div className="text-xs text-coffee/60 mt-3">2 replies · 5 same feeling</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CommunityPreview
