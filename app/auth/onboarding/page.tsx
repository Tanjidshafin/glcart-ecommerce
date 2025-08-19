"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/useAuth"
import { OnboardingForm } from "@/components/auth/OnboardingForm"

export default function OnboardingPage() {
  const { user, userProfile, loading } = useAuth()
  const router = useRouter()
  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/auth/login")
      } else if (userProfile?.goal) {
        router.push("/")
      }
    }
  }, [user, userProfile, loading, router])
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    )
  }

  if (!user || userProfile?.goal) {
    return null
  }

  return <OnboardingForm />
}
