"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import axios from "axios"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Download, FileText, Sparkles, Printer, Loader2, AlertCircle } from "lucide-react"

interface LineItem {
  description: string
  qty: string | number
  price: string | number
  total: string | number
}

interface ExtractedData {
  summary: string
  vendor: string
  invoiceNumber: string
  date: string
  dueDate: string
  totalAmount: string
  taxAmount: string
  lineItems: LineItem[]
}

interface Document {
  id: string
  name: string
  url: string
  status: string
  createdAt: string
  extractedData: ExtractedData | null 
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001"

export default function DocumentDetailsPage() {
  const params = useParams()
  const id = params.id as string

  const [document, setDocument] = useState<Document | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) {
      fetchDocument()
    }
  }, [id])

  const fetchDocument = async () => {
    try {
      const response = await axios.get(`${API_URL}/documents/${id}`)
      setDocument(response.data)
    } catch (error) {
      console.error("Erro ao buscar documento:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDownloadJSON = () => {
    if (!document?.extractedData) return
    const jsonString = `data:text/json;chatset=utf-8,${encodeURIComponent(
      JSON.stringify(document.extractedData, null, 2)
    )}`
    const link = window.document.createElement("a")
    link.href = jsonString
    link.download = `${document.name.split('.')[0]}_analysis.json`
    link.click()
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A"
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit', month: 'short', year: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-400 gap-2">
        <Loader2 className="animate-spin" /> Loading document details...
      </div>
    )
  }

  if (!document) {
    return (
      <div className="h-screen flex flex-col items-center justify-center text-gray-400 gap-4">
        <AlertCircle size={48} />
        <h2 className="text-xl">Document not found</h2>
        <Link href="/dashboard">
            <Button>Back to Dashboard</Button>
        </Link>
      </div>
    )
  }

  const data = document.extractedData || {} as ExtractedData

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
              <ArrowLeft size={24} />
            </Button>
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold truncate max-w-75" title={document.name}>
                {document.name}
              </h1>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium border ${
                  document.status === 'Completed' 
                    ? 'bg-green-500/10 text-green-400 border-green-500/20' 
                    : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
              }`}>
                {document.status}
              </span>
            </div>
            <p className="text-sm text-gray-400 mt-1">
                ID: {document.id.slice(0, 8)}... • Uploaded on {formatDate(document.createdAt)}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
            <Button variant="outline" className="gap-2" onClick={() => window.print()}>
                <Printer size={16} /> Print
            </Button>
            <Button 
                variant="default" 
                className="gap-2" 
                onClick={handleDownloadJSON}
                disabled={!document.extractedData}
            >
                <Download size={16} /> Download JSON
            </Button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-0">
        
        <div className="bg-card border border-white/10 rounded-xl p-1 flex flex-col h-full overflow-hidden shadow-lg">
          <div className="bg-white/5 border-b border-white/10 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-medium text-gray-300">
                <FileText size={16} /> Original Document
            </div>
            <a href={document.url} target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" size="sm" className="h-6 text-xs text-gray-400">
                    Open in new tab
                </Button>
            </a>
          </div>
          
          <div className="flex-1 bg-neutral-900 relative flex items-center justify-center overflow-hidden">
             <iframe 
                src={document.url} 
                className="w-full h-full border-none"
                title="PDF Viewer"
             />
          </div>
        </div>

        <div className="bg-card border border-white/10 rounded-xl flex flex-col h-full overflow-hidden shadow-lg">
            <div className="px-6 py-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
                <h2 className="font-semibold flex items-center gap-2 text-lg">
                    <Sparkles size={18} className="text-primary animate-pulse" />
                    AI Analysis Result
                </h2>

            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
                
                {!document.extractedData && (
                    <div className="text-center py-10 text-gray-500">
                        <p>This document has not been analyzed yet.</p>
                        <p className="text-sm">Go back to dashboard and click "Analyze".</p>
                    </div>
                )}

                {document.extractedData && (
                <>
                    <div className="space-y-3">
                        <Label className="text-primary font-bold">Executive Summary</Label>
                        <div className="bg-white/5 border border-white/10 rounded-lg p-4 text-sm leading-relaxed text-gray-300">
                            <p>{data.summary || "No summary available."}</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <Label className="text-primary font-bold">Extracted Fields</Label>
                            <span className="text-xs text-gray-500">Auto-filled by AI</span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label className="text-xs text-gray-500 uppercase">Vendor Name</Label>
                                <Input value={data.vendor || ""} readOnly className="bg-black/20 border-white/10 focus:ring-0" />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs text-gray-500 uppercase">Invoice Number</Label>
                                <Input value={data.invoiceNumber || ""} readOnly className="bg-black/20 border-white/10 focus:ring-0" />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs text-gray-500 uppercase">Issue Date</Label>
                                <Input value={data.date || ""} readOnly className="bg-black/20 border-white/10 focus:ring-0" />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs text-gray-500 uppercase">Due Date</Label>
                                <Input value={data.dueDate || ""} readOnly className="bg-black/20 border-white/10 focus:ring-0" />
                            </div>
                            <div className="col-span-2 space-y-2">
                                <Label className="text-xs text-gray-500 uppercase">Total Amount</Label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                                    <Input value={data.totalAmount || "0.00"} readOnly className="bg-primary/10 border-primary/30 pl-7 font-bold text-lg text-white focus:ring-0" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <Label className="text-primary font-bold">Line Items</Label>
                        <div className="border border-white/10 rounded-lg overflow-hidden">
                            <table className="w-full text-xs text-left">
                                <thead className="bg-white/5 text-gray-400 border-b border-white/10">
                                    <tr>
                                        <th className="p-3 font-medium">Description</th>
                                        <th className="p-3 text-right font-medium">Qty</th>
                                        <th className="p-3 text-right font-medium">Price</th>
                                        <th className="p-3 text-right font-medium">Total</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5 text-gray-300">
                                    {data.lineItems?.length > 0 ? (
                                        data.lineItems.map((item, index) => (
                                            <tr key={index} className="hover:bg-white/5">
                                                <td className="p-3">{item.description}</td>
                                                <td className="p-3 text-right">{item.qty}</td>
                                                <td className="p-3 text-right">{item.price}</td>
                                                <td className="p-3 text-right">{item.total}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={4} className="p-4 text-center text-gray-500">
                                                No items extracted.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                                <tfoot className="bg-white/5 border-t border-white/10 font-medium">
                                    <tr>
                                        <td colSpan={3} className="p-3 text-right text-gray-400">Total Extracted</td>
                                        <td className="p-3 text-right text-white">{data.totalAmount}</td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>
                    </div>
                </>
                )}

            </div>
        </div>
      </div>
    </div>
  )
}