import React from 'react'
import { Button } from './ui/Button'

export const FinalCTA: React.FC = ()=>{
  const share = async ()=>{
    const url = window.location.href
    try{
      if((navigator as any).share){
        await (navigator as any).share({title:'SoulSync',text:'SoulSync — a safe digital sanctuary for emotions.',url})
      } else {
        await navigator.clipboard.writeText(url)
        alert('Link copied to clipboard')
      }
    }catch(e){
      console.warn(e)
      alert('Unable to share. Link copied.')
    }
  }
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-cream to-sands rounded-t-3xl mt-8" id="final">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl font-semibold text-coffee mb-3">You were never meant to feel alone online.</h2>
        <p className="text-coffee/80 mb-6">SoulSync is reimagining emotional connection.</p>
        <div className="flex gap-3 justify-center">
          <Button onClick={()=>{ const el=document.getElementById('waitlist'); if(el) el.scrollIntoView({behavior:'smooth',block:'center'}) }}>Join Waitlist</Button>
          <Button variant="ghost" onClick={share}>Share SoulSync</Button>
        </div>
      </div>
    </section>
  )
}

export default FinalCTA
