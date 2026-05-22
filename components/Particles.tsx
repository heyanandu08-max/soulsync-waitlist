"use client"
import React, {useEffect, useRef} from 'react'

export const Particles: React.FC<{count?:number}> = ({count=18}) => {
  const ref = useRef<HTMLDivElement|null>(null)
  useEffect(()=>{
    const el = ref.current
    if(!el) return
    el.innerHTML = ''
    for(let i=0;i<count;i++){
      const s = document.createElement('div')
      s.className = 'particle'
      s.style.left = Math.random()*100 + '%'
      s.style.top = Math.random()*100 + '%'
      s.style.animationDelay = (Math.random()*8)+'s'
      s.style.opacity = String(0.2 + Math.random()*0.8)
      s.style.transform = `scale(${0.6+Math.random()*1.2})`
      el.appendChild(s)
    }
  },[count])
  return <div ref={ref} className="pointer-events-none absolute inset-0 -z-10" aria-hidden />
}

export default Particles
