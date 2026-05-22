"use client"
import React, {useEffect,useState} from 'react'
import { motion } from 'framer-motion'

const INITIAL = {
  emotions: 12847,
  people: 4281,
  countries: 28,
  understoodPercent: 92
}

function useAnimatedNumber(value:number){
  const [n,setN] = useState(0)
  useEffect(()=>{
    let raf:number
    const start = Date.now()
    const from = n
    const duration = 700
    const tick = ()=>{
      const t = Math.min(1,(Date.now()-start)/duration)
      const v = Math.round(from + (value-from)*t)
      setN(v)
      if(t<1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return ()=> cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[value])
  return n
}

export const LiveStats: React.FC = ()=>{
  const [stats,setStats] = useState(INITIAL)
  const emotions = useAnimatedNumber(stats.emotions)
  const people = useAnimatedNumber(stats.people)
  const countries = useAnimatedNumber(stats.countries)

  useEffect(()=>{
    const h = (e: Event)=>{
      const detail = (e as CustomEvent).detail
      setStats(s => ({...s, emotions: s.emotions + 1, people: s.people + 1}))
    }
    window.addEventListener('soulsync:joined', h as any)
    return ()=> window.removeEventListener('soulsync:joined', h as any)
  },[])

  const STATS = [
    {label: 'emotions shared', value: emotions},
    {label: 'people waiting', value: people},
    {label: 'countries connected', value: countries},
    {label: 'felt understood', value: stats.understoodPercent + '%'}
  ]

  return (
    <section className="py-12 px-6">
      <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6">
        {STATS.map((s,i)=> (
          <motion.div initial={{y:10,opacity:0}} whileInView={{y:0,opacity:1}} viewport={{once:true}} transition={{delay:i*0.12}} key={s.label} className="glass p-6 rounded-2xl text-center soft-glow">
            <div className="text-2xl font-semibold text-coffee">{s.value}</div>
            <div className="text-xs text-coffee/70 mt-1">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default LiveStats
