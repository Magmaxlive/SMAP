"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"

const BackButton = ({ className }: { className?: string }) => {
  const router = useRouter()

  const handleClick = () => {
    // If the 404 was opened directly (no history), fall back to home
    if (window.history.length > 1) router.back()
    else router.push("/")
  }

  return (
    <button type="button" onClick={handleClick} className={className}>
      <ArrowLeft strokeWidth={2} size={18} /> Go back
    </button>
  )
}

export default BackButton
