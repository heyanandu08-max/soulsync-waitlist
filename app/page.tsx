"use client"
import React, {useState} from 'react'
import Hero from '../components/Hero'
import FloatingThoughts from '../components/FloatingThoughts'
import LiveStats from '../components/LiveStats'
import WhySoulSync from '../components/WhySoulSync'
import WaitlistForm from '../components/WaitlistForm'
import SuccessModal from '../components/SuccessModal'
import CommunityPreview from '../components/CommunityPreview'
import FinalCTA from '../components/FinalCTA'

export default function Page(){
  const [success,setSuccess] = useState(false)
  return (
    <main className="pb-24">
      <Hero />
      <FloatingThoughts />
      <LiveStats />
      <WhySoulSync />
      <WaitlistForm onSuccess={()=>setSuccess(true)} />
      <CommunityPreview />
      <FinalCTA />
      {success && <SuccessModal onClose={()=>setSuccess(false)} />}
    </main>
  )
}
