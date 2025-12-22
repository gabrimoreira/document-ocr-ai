import Link from "next/link"
import { Button } from "@/components/ui/button"
import {  Plus, FileText, MoreVertical, Download } from "lucide-react"

const documents = [
  { id: 1, name: "Invoice_OCT_2024.pdf", date: "Oct 24, 2024", status: "Completed", amount: "$1,250.00" },
  { id: 2, name: "Uber_Receipt_342.png", date: "Oct 22, 2024", status: "Processing", amount: "-" },
  { id: 3, name: "Server_Cost_AWS.pdf", date: "Sep 15, 2024", status: "Completed", amount: "$45.90" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Documents</h1>
          <p className="text-gray-400 mt-1">Manage and analyze your uploaded files.</p>
        </div>
        <Link href="/dashboard/upload">
          <Button className="gap-2">
            <Plus size={16} /> Upload Document
          </Button>
        </Link>
      </div>

      <div className="border border-white/10 rounded-xl bg-card overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/5 border-b border-white/10 text-gray-400">
            <tr>
              <th className="px-6 py-4 font-medium">Name</th>
              <th className="px-6 py-4 font-medium">Date Uploaded</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Extracted Value</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {documents.map((doc) => (
              <tr key={doc.id} className="hover:bg-white/5 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      <FileText size={18} />
                    </div>
                    <span className="font-medium text-gray-200">{doc.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-400">{doc.date}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                    doc.status === 'Completed' 
                      ? 'bg-green-500/10 text-green-400 border-green-500/20' 
                      : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                  }`}>
                    {doc.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-300">{doc.amount}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 hover:bg-white/10 rounded-md text-gray-400 hover:text-white transition-colors" title="Download Original + Data">
                      <Download size={16} />
                    </button>
                    <Link href={`/dashboard/documents/${doc.id}`}>
                        <Button className="h-8 px-3 text-xs bg-white/10 hover:bg-white/20 text-white">
                            Analyze
                        </Button>
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}