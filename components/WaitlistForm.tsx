"use client"
import React, {useState} from 'react'
import { motion } from 'framer-motion'
import { Button } from './ui/Button'

const OPTIONS = ['Overthinking','Lonely','Burned Out','Healing','Hopeful','Lost','Peaceful','Anxious']

export const WaitlistForm: React.FC<{onSuccess?:()=>void}> = ({onSuccess})=>{
  const [email,setEmail] = useState('')
  const [username,setUsername] = useState('')
  const [emotion,setEmotion] = useState(OPTIONS[0])
  const [loading,setLoading] = useState(false)

  const submit = async(e:React.FormEvent)=>{
    e.preventDefault();
    if(!email) return
    setLoading(true)
    await new Promise(r=>setTimeout(r,700))
    const entry = {email,username,emotion,createdAt: new Date().toISOString()}
    try{
      // persist to localStorage
      const mod = await import('../lib/storage')
      mod.addEntry(entry as any)
    }catch(err){
      console.warn('storage not available',err)
    }
    setLoading(false)
    // dispatch global event so other components update
    window.dispatchEvent(new CustomEvent('soulsync:joined',{detail:entry}))
    onSuccess && onSuccess()
  }

  return (
    <motion.form id="waitlist" onSubmit={submit} className="glass p-6 rounded-2xl max-w-2xl mx-auto soft-glow">
      <div className="mb-3 text-sm text-coffee/80">Join the SoulSync first generation</div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
        <input required placeholder="Email Address" value={email} onChange={e=>setEmail(e.target.value)} className="p-3 rounded-lg ring-1 ring-white/30 bg-transparent focus:ring-2 focus:ring-amber-200 outline-none" />
        <input placeholder="Username (optional)" value={username} onChange={e=>setUsername(e.target.value)} className="p-3 rounded-lg ring-1 ring-white/30 bg-transparent focus:ring-2 focus:ring-amber-200 outline-none" />
        <select value={emotion} onChange={e=>setEmotion(e.target.value)} className="p-3 rounded-lg ring-1 ring-white/30 bg-transparent focus:ring-2 focus:ring-amber-200 outline-none">
          {OPTIONS.map(o=> <option key={o} value={o}>{o}</option>)}
        </select>
      </div>
      <div className="flex gap-3 justify-end">
        <Button type="submit">{loading? 'Reserving...' : 'Reserve My Spot'}</Button>
        <Button variant="ghost">Join SoulSync</Button>
      </div>
    </motion.form>
  )
}

export default WaitlistForm
