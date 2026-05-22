"use client"
import React from 'react'
import { motion } from 'framer-motion'

export const SuccessModal: React.FC<{onClose?:()=>void}> = ({onClose})=>{
  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 grid place-items-center bg-black/25">
      <motion.div initial={{scale:0.98,opacity:0}} animate={{scale:1,opacity:1}} transition={{duration:0.4}} className="glass p-8 rounded-3xl max-w-md mx-4 text-center soft-glow">
        <div className="text-2xl font-semibold text-coffee mb-2">You’re now part of the first SoulSync generation.</div>
        <div className="text-coffee/80 mb-4">We’ll notify you before launch.</div>
        <div className="flex justify-center"><button onClick={onClose} className="px-4 py-2 rounded-lg bg-amber-100">Close</button></div>
      </motion.div>
    </motion.div>
  )
}

export default SuccessModal
