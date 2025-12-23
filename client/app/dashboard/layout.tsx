"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { LayoutDashboard, Upload, LogOut, Settings, Loader2 } from "lucide-react"
import { useState } from "react"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const supabase = createClient()
  const [isSigningOut, setIsSigningOut] = useState(false)

  const handleSignOut = async () => {
    setIsSigningOut(true)
    try {
      await supabase.auth.signOut()
      
      router.refresh()
      router.push("/login")
    } catch (error) {
      console.error("Erro ao sair:", error)
      setIsSigningOut(false)
    }
  }

  const isActive = (path: string) => pathname === path

  return (
    <div className="flex h-screen bg-background">
      <aside className="w-64 border-r border-white/10 bg-card hidden md:flex flex-col">
        <div className="p-6">
          <Link href="/dashboard" className="text-xl font-bold tracking-tight">
            Paggo<span className="text-primary">OCR</span>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <Link 
            href="/dashboard" 
            className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
              isActive("/dashboard") 
                ? "text-primary bg-primary/10" 
                : "text-gray-200 hover:bg-white/5"
            }`}
          >
            <LayoutDashboard size={18} />
            Dashboard
          </Link>
          <Link 
            href="/dashboard/upload" 
            className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
              isActive("/dashboard/upload") 
                ? "text-primary bg-primary/10" 
                : "text-gray-200 hover:bg-white/5"
            }`}
          >
            <Upload size={18} />
            Upload New
          </Link>
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer">
            <Settings size={18} />
            Settings
          </button>
          
          <button 
            onClick={handleSignOut}
            disabled={isSigningOut}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-400 hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
          >
            {isSigningOut ? (
                <Loader2 size={18} className="animate-spin" />
            ) : (
                <LogOut size={18} />
            )}
            Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto bg-neutral-950">
        <div className="p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}