"use client"

import { useState } from "react"
import { LoginForm } from "@/components/auth/login-form"
import { SignupForm } from "@/components/auth/signup-form"
import { Dashboard } from "@/components/dashboard"

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isSigningUp, setIsSigningUp] = useState(false)
  const [currentUser, setCurrentUser] = useState<{ id: string; email: string } | null>(null)

  const handleLogin = (email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem("users") || "{}")
    const user = users[email]

    if (user && user.password === password) {
      setCurrentUser({ id: user.id, email })
      setIsLoggedIn(true)
      localStorage.setItem("currentUser", JSON.stringify({ id: user.id, email }))
    } else {
      alert("Invalid email or password")
    }
  }

  const handleSignup = (email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem("users") || "{}")

    if (users[email]) {
      alert("Email already registered")
      return
    }

    const userId = Date.now().toString()
    users[email] = { id: userId, password }
    localStorage.setItem("users", JSON.stringify(users))

    setCurrentUser({ id: userId, email })
    setIsLoggedIn(true)
    setIsSigningUp(false)
    localStorage.setItem("currentUser", JSON.stringify({ id: userId, email }))
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setCurrentUser(null)
    localStorage.removeItem("currentUser")
  }

  // Check if user is already logged in on mount
  if (!isLoggedIn && typeof window !== "undefined") {
    const savedUser = localStorage.getItem("currentUser")
    if (savedUser && !currentUser) {
      setCurrentUser(JSON.parse(savedUser))
      setIsLoggedIn(true)
    }
  }

  if (isLoggedIn && currentUser) {
    return <Dashboard user={currentUser} onLogout={handleLogout} />
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {isSigningUp ? (
          <SignupForm onSignup={handleSignup} onToggle={() => setIsSigningUp(false)} />
        ) : (
          <LoginForm onLogin={handleLogin} onToggle={() => setIsSigningUp(true)} />
        )}
      </div>
    </main>
  )
}
