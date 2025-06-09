"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface User {
  uid: string
  displayName: string | null
  email: string | null
  photoURL: string | null
}

interface AuthContextType {
  isAuthenticated: boolean
  user: User | null
  login: (email?: string, password?: string) => Promise<void>
  signup: (name: string, email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  user: null,
  login: async () => {},
  signup: async () => {},
  logout: async () => {},
})

export function useAuth() {
  return useContext(AuthContext)
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is already logged in (e.g., from localStorage)
    const storedUser = localStorage.getItem("rechk_user")
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser)
        setUser(parsedUser)
        setIsAuthenticated(true)
      } catch (error) {
        console.error("Error parsing stored user:", error)
        localStorage.removeItem("rechk_user")
      }
    }
    setLoading(false)
  }, [])

  const login = async (email?: string, password?: string) => {
    // In a real app, this would use Firebase or another auth provider
    // For demo purposes, we'll simulate a successful login
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const mockUser = {
        uid: "user_" + Math.random().toString(36).substring(2, 15),
        displayName: "John Doe",
        email: email || "john.doe@example.com",
        photoURL: "https://ui-avatars.com/api/?name=John+Doe&background=0D8ABC&color=fff",
      }

      setUser(mockUser)
      setIsAuthenticated(true)
      localStorage.setItem("rechk_user", JSON.stringify(mockUser))
    } catch (error) {
      console.error("Login error:", error)
      throw error
    }
  }

  const signup = async (name: string, email: string, password: string) => {
    // In a real app, this would use Firebase or another auth provider
    // For demo purposes, we'll simulate a successful signup
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const mockUser = {
        uid: "user_" + Math.random().toString(36).substring(2, 15),
        displayName: name,
        email: email,
        photoURL: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0D8ABC&color=fff`,
      }

      setUser(mockUser)
      setIsAuthenticated(true)
      localStorage.setItem("rechk_user", JSON.stringify(mockUser))
    } catch (error) {
      console.error("Signup error:", error)
      throw error
    }
  }

  const logout = async () => {
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 500))

      setUser(null)
      setIsAuthenticated(false)
      localStorage.removeItem("rechk_user")
    } catch (error) {
      console.error("Logout error:", error)
      throw error
    }
  }

  const value = {
    isAuthenticated,
    user,
    login,
    signup,
    logout,
  }

  return <AuthContext.Provider value={value}>{!loading && children}</AuthContext.Provider>
}
