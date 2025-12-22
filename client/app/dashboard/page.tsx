"use client" 
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Plus, FileText, Download, Play, ChevronLeft, ChevronRight, CheckCircle, Loader2 } from "lucide-react"

const initialDocuments = Array.from({ length: 20 }).map((_, i) => ({
  id: i + 1,
  name: i === 0 ? "New_Upload_Receipt.pdf" : `Invoice_00${i + 1}_2024.pdf`,
  date: "Oct 24, 2024",
  status: i === 0 ? "Pending" : "Completed", 
  amount: i === 0 ? "-" : `$${(Math.random() * 1000).toFixed(2)}`,
}))

const ITEMS_PER_PAGE = 8

export default function DashboardPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const [documents, setDocuments] = useState(initialDocuments)
  const [analyzingId, setAnalyzingId] = useState<number | null>(null)

  const totalPages = Math.ceil(documents.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const currentDocuments = documents.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  const handleAnalyze = (id: number) => {
    setAnalyzingId(id)
    setTimeout(() => {
      setDocuments(docs => docs.map(d => 
        d.id === id ? { ...d, status: "Completed", amount: "$850.00" } : d
      ))
      setAnalyzingId(null)
    }, 2000)
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-gray-400 mt-1">Manage, analyze and export your documents.</p>
        </div>
        <Link href="/dashboard/upload">
          <Button className="gap-2">
            <Plus size={16} /> Upload New
          </Button>
        </Link>
      </div>

      <div className="border border-white/10 rounded-xl bg-card overflow-hidden flex flex-col min-h-[500px]">
        <div className="flex-1">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 border-b border-white/10 text-gray-400">
              <tr>
                <th className="px-6 py-4 font-medium">Document Name</th>
                <th className="px-6 py-4 font-medium">Date Uploaded</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Extracted Value</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {currentDocuments.map((doc) => (
                <tr key={doc.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${doc.status === 'Completed' ? 'bg-primary/10 text-primary' : 'bg-gray-700/50 text-gray-400'}`}>
                        <FileText size={18} />
                      </div>
                      <span className="font-medium text-gray-200">{doc.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-400">{doc.date}</td>
                  <td className="px-6 py-4">
                     <StatusBadge status={doc.status} />
                  </td>
                  <td className="px-6 py-4 text-gray-300">{doc.amount}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      
                      {doc.status === "Pending" ? (
                        <Button 
                          size="sm" 
                          onClick={() => handleAnalyze(doc.id)}
                          disabled={analyzingId === doc.id}
                          className="h-8 text-xs gap-2"
                        >
                          {analyzingId === doc.id ? (
                            <>
                              <Loader2 size={14} className="animate-spin" /> Analyzing...
                            </>
                          ) : (
                            <>
                              <Play size={14} /> Analyze
                            </>
                          )}
                        </Button>
                      ) : (
                        <>
                          <button className="p-2 hover:bg-white/10 rounded-md text-gray-400 hover:text-white transition-colors" title="Download Original">
                            <Download size={16} />
                          </button>
                          <Link href={`/dashboard/documents/${doc.id}`}>
                            <Button variant="outline" size="sm" className="h-8 text-xs border-white/10 bg-white/5 hover:bg-white/10 text-white gap-2">
                              View Details
                            </Button>
                          </Link>
                        </>
                      )}

                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-t border-white/10 bg-white/5 p-4 flex items-center justify-between">
          <span className="text-xs text-gray-400">
            Showing {startIndex + 1} to {Math.min(startIndex + ITEMS_PER_PAGE, documents.length)} of {documents.length} entries
          </span>
          
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="h-8 w-8 p-0 bg-transparent border-white/10"
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft size={16} />
            </Button>
            <span className="text-sm font-medium px-2">Page {currentPage} of {totalPages}</span>
            <Button 
              variant="outline" 
              size="sm" 
              className="h-8 w-8 p-0 bg-transparent border-white/10"
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              <ChevronRight size={16} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  if (status === "Completed") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
        <CheckCircle size={12} /> Completed
      </span>
    )
  }
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
      Pending Analysis
    </span>
  )
}