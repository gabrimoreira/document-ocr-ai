"use client"

import { useState, useRef } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation" 
import axios from "axios" 
import { Button } from "@/components/ui/button"
import { UploadCloud, FileText, X, ArrowLeft, Loader2 } from "lucide-react"

export default function UploadPage() {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false) 

  const handleTriggerUpload = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setSelectedFile(file)
    }
  }

  const handleRemoveFile = () => {
    setSelectedFile(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleUpload = async () => {
    if (!selectedFile) return

    setIsUploading(true)

    const formData = new FormData()
    formData.append("file", selectedFile) 

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"
      
      await axios.post(`${apiUrl}/documents/upload`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })

      router.push("/dashboard") 

    } catch (error) {
      console.error("Erro no upload:", error)
      alert("Falha ao enviar o arquivo. Verifique se o backend está rodando.")
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/dashboard" className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            <ArrowLeft size={20} />
        </Link>
        <div>
            <h1 className="text-2xl font-bold">Upload Documents</h1>
            <p className="text-gray-400 mt-1">
            Upload invoices to add them to your processing queue.
            </p>
        </div>
      </div>

      <input 
        type="file" 
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden" 
        accept=".pdf,.png,.jpg,.jpeg"
      />

      {!selectedFile ? (
        <div 
          onClick={handleTriggerUpload}
          className="border-2 border-dashed border-white/10 rounded-xl bg-white/5 p-12 text-center hover:bg-white/[0.07] hover:border-primary/50 transition-all cursor-pointer group"
        >
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
            <UploadCloud className="text-primary" size={32} />
          </div>
          <h3 className="text-lg font-medium text-white mb-2">
            Click here to select a file
          </h3>
          <p className="text-sm text-gray-400 max-w-sm mx-auto mb-6">
            SVG, PNG, JPG or PDF (max. 10MB).
          </p>
          <Button type="button" onClick={(e) => {
            e.stopPropagation() 
            handleTriggerUpload()
          }}>
            Select Files
          </Button>
        </div>
      ) : null}

      {selectedFile && (
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-gray-400">Ready to Process</h4>
          
          <div className="bg-card border border-white/10 rounded-lg p-4 flex items-center gap-4">
              <div className="p-2 bg-blue-500/20 text-blue-400 rounded-lg">
                  <FileText size={20} />
              </div>
              <div className="flex-1 min-w-0">
                  <div className="flex justify-between">
                      <span className="text-sm font-medium truncate">{selectedFile.name}</span>
                      <span className="text-xs text-gray-400">Ready</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
              </div>
               <button 
                onClick={handleRemoveFile} 
                disabled={isUploading}
                className="text-gray-400 hover:text-white cursor-pointer disabled:opacity-50"
               >
                  <X size={18} />
              </button>
          </div>

          <div className="flex justify-end pt-4 gap-3">
              <Button 
                variant="ghost" 
                onClick={handleRemoveFile}
                disabled={isUploading}
              >
                Cancel
              </Button>

              <Button 
                size="lg" 
                className="w-full md:w-auto"
                onClick={handleUpload}
                disabled={isUploading}
              >
                  {isUploading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    "Upload & Process"
                  )}
              </Button>
          </div>
        </div>
      )}
    </div>
  )
}