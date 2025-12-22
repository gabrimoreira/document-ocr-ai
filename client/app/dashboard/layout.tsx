import Link from "next/link"
import { LayoutDashboard, FileText, Upload, LogOut, Settings } from "lucide-react"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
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
            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-200 hover:bg-white/5 rounded-lg transition-colors"
          >
            <LayoutDashboard size={18} />
            Overview
          </Link>
          <Link 
            href="/dashboard/documents" 
            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-200 hover:bg-white/5 rounded-lg transition-colors"
          >
            <FileText size={18} />
            My Documents
          </Link>
          <Link 
            href="/dashboard/upload" 
            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-primary bg-primary/10 rounded-lg transition-colors"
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
          <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-400 hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer">
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto">
        <div className="p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}