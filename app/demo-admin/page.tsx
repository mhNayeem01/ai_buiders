'use client'
import { useEffect } from 'react'
import { useStore } from '@/lib/store'
import { useRouter } from 'next/navigation'

export default function DemoAdmin() {
  const { dispatch } = useStore()
  const router = useRouter()
  useEffect(() => {
    dispatch({ type: 'SET_USER', payload: { name: 'Dina', role: 'admin' } })
    router.push('/admin')
  }, [dispatch, router])
  return (
    <div className="min-h-screen bg-purple-600 flex items-center justify-center">
      <div className="text-white text-center">
        <div className="text-2xl font-bold mb-2">Loading admin demo...</div>
        <div className="text-purple-200">Signing in as Dina (Director)</div>
      </div>
    </div>
  )
}
