'use client'
import { useEffect } from 'react'
import { useStore } from '@/lib/store'
import { useRouter } from 'next/navigation'

export default function DemoUser() {
  const { dispatch } = useStore()
  const router = useRouter()
  useEffect(() => {
    dispatch({ type: 'SET_USER', payload: { name: 'Rahela', role: 'manager' } })
    router.push('/app')
  }, [dispatch, router])
  return (
    <div className="min-h-screen bg-indigo-600 flex items-center justify-center">
      <div className="text-white text-center">
        <div className="text-2xl font-bold mb-2">Loading demo...</div>
        <div className="text-indigo-200">Signing in as Rahela (Senior Writer)</div>
      </div>
    </div>
  )
}
