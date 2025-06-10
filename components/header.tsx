"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { useCredits } from "@/context/credit-context"
import { Menu, X, Bell, ChevronDown, User, LogOut, Coins, CreditCard } from "lucide-react"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const pathname = usePathname()
  const { isAuthenticated, user, logout } = useAuth()
  const { credits } = useCredits()

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }

    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileMenuOpen])

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Upload", href: "/upload" },
    { name: "Dashboard", href: "/dashboard" },
    { name: "Pricing", href: "/pricing" },
    { name: "Resources", href: "/resources" },
  ]

  return (
    <>
      <header className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-slate-200">
        <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8" aria-label="Global">
          {/* Logo */}
          <div className="flex lg:flex-1">
            <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-3 group">
              <div className="relative h-10 w-30 transform group-hover:scale-110 transition-transform duration-300">
                <Image
                  src="/images/rechk-logo.png"
                  alt="RECHK Logo"
                  width={120}
                  height={40}
                  className="object-contain"
                  priority
                />
              </div>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-slate-700 hover:text-blue-600 transition-colors duration-300"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Open main menu</span>
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          {/* Desktop navigation */}
          <div className="hidden lg:flex lg:gap-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-all duration-300 relative group px-3 py-2 rounded-lg ${
                  pathname === item.href
                    ? "text-blue-600 bg-blue-50"
                    : "text-slate-700 hover:text-blue-600 hover:bg-slate-50"
                }`}
              >
                {item.name}
                {item.name === "Pricing" && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-orange-400 to-red-500 text-white text-xs px-1.5 py-0.5 rounded-full font-bold">
                    NEW
                  </span>
                )}
              </Link>
            ))}
          </div>

          {/* Desktop user menu */}
          <div className="hidden lg:flex lg:flex-1 lg:justify-end items-center gap-4">
            {isAuthenticated ? (
              <>
                {/* Credits Display */}
                <div className="flex items-center gap-2 bg-gradient-to-r from-blue-50 to-indigo-50 px-3 py-2 rounded-lg border border-blue-200">
                  <Coins className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-semibold text-blue-700">{credits}</span>
                  <span className="text-xs text-blue-600">credits</span>
                </div>

                <Link
                  href="/pricing"
                  className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-2 rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 text-sm font-medium"
                >
                  <CreditCard className="h-4 w-4" />
                  Buy Credits
                </Link>

                <button className="rounded-full bg-slate-100 p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300">
                  <Bell className="h-5 w-5" />
                </button>

                <div className="relative">
                  <button
                    className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors duration-300 p-2 rounded-lg hover:bg-slate-50"
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                  >
                    <div className="relative h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 overflow-hidden">
                      {user?.photoURL ? (
                        <Image
                          src={user.photoURL || "/placeholder.svg"}
                          alt={user.displayName || "User"}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-white font-bold text-sm">
                          {user?.displayName?.charAt(0) || "U"}
                        </div>
                      )}
                    </div>
                    <span className="hidden md:block">{user?.displayName || "User"}</span>
                    <ChevronDown
                      className={`h-4 w-4 transform transition-transform duration-200 ${userMenuOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {/* User dropdown menu */}
                  {userMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-slate-200 py-1 z-50">
                        <div className="px-4 py-2 border-b border-slate-100">
                          <p className="text-sm font-medium text-slate-900">{user?.displayName || "User"}</p>
                          <p className="text-xs text-slate-500">{user?.email}</p>
                        </div>
                        <Link
                          href="/profile"
                          className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <User className="h-4 w-4" />
                          Profile
                        </Link>
                        <Link
                          href="/dashboard"
                          className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <Coins className="h-4 w-4" />
                          Dashboard
                        </Link>
                        <button
                          onClick={() => {
                            logout()
                            setUserMenuOpen(false)
                          }}
                          className="flex items-center gap-2 w-full px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                        >
                          <LogOut className="h-4 w-4" />
                          Sign out
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </>
            ) : (
              <div className="flex gap-4">
                <Link
                  href="/login"
                  className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-all duration-300 px-4 py-2 rounded-lg hover:bg-slate-50"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 px-6 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </nav>
      </header>

      {/* Mobile menu - moved outside the header to ensure it's on top of everything */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 flex z-[9999] lg:hidden">
          {/* Overlay */}
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" onClick={() => setMobileMenuOpen(false)} />

          {/* Menu panel */}
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white shadow-xl ml-auto">
            <div className="px-6 pt-6 pb-4 flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                <div className="relative h-8 w-24">
                  <Image
                    src="/images/rechk-logo.png"
                    alt="RECHK Logo"
                    width={96}
                    height={32}
                    className="object-contain"
                  />
                </div>
              </Link>
              <button
                type="button"
                className="rounded-md p-2.5 text-slate-700"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              <div className="space-y-2 mb-6">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`block rounded-lg px-3 py-2 text-base font-medium transition-colors ${
                      pathname === item.href
                        ? "bg-blue-50 text-blue-600"
                        : "text-slate-700 hover:bg-slate-50 hover:text-blue-600"
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              <div className="border-t border-slate-200 pt-6">
                {isAuthenticated ? (
                  <div className="space-y-4">
                    {/* Credits Display Mobile */}
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Coins className="h-5 w-5 text-blue-600" />
                        <span className="text-sm font-semibold text-blue-700">{credits} credits</span>
                      </div>
                      <Link
                        href="/pricing"
                        className="text-xs bg-green-500 text-white px-2 py-1 rounded"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Buy More
                      </Link>
                    </div>

                    <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg">
                      <div className="relative h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 overflow-hidden">
                        {user?.photoURL ? (
                          <Image
                            src={user.photoURL || "/placeholder.svg"}
                            alt={user.displayName || "User"}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-white font-bold">
                            {user?.displayName?.charAt(0) || "U"}
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">{user?.displayName || "User"}</p>
                        <p className="text-xs text-slate-500">{user?.email}</p>
                      </div>
                    </div>

                    <Link
                      href="/profile"
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <User className="h-5 w-5" />
                      Profile
                    </Link>

                    <button
                      onClick={() => {
                        logout()
                        setMobileMenuOpen(false)
                      }}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 w-full text-left"
                    >
                      <LogOut className="h-5 w-5" />
                      Sign out
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Link
                      href="/login"
                      className="block rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-slate-50"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Log in
                    </Link>
                    <Link
                      href="/signup"
                      className="block rounded-lg px-3 py-2.5 text-base font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-center"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Sign up
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
