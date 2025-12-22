import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Download, FileText, Sparkles, Printer, Share2 } from "lucide-react"

export default async function DocumentDetailsPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params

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
              <h1 className="text-xl font-bold">Invoice_OCT_2024.pdf</h1>
              <span className="bg-green-500/10 text-green-400 border border-green-500/20 text-xs px-2 py-0.5 rounded-full font-medium">
                Completed
              </span>
            </div>
            <p className="text-sm text-gray-400 mt-1">ID: {id} • Processed on Oct 24, 2024</p>
          </div>
        </div>

        <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
                <Printer size={16} /> Print
            </Button>
            <Button variant="default" className="gap-2">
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
            <Button variant="ghost" size="sm" className="h-6 text-xs text-gray-400">
                Open in new tab
            </Button>
          </div>
          
          <div className="flex-1 bg-neutral-900 relative flex items-center justify-center">
             <div className="text-center space-y-3 opacity-50">
                <FileText size={48} className="mx-auto text-gray-600" />
                <p className="text-gray-500">PDF Viewer Component</p>
             </div>
             <div className="absolute inset-4 border border-white/5 bg-white/5 pointer-events-none" />
          </div>
        </div>

        <div className="bg-card border border-white/10 rounded-xl flex flex-col h-full overflow-hidden shadow-lg">
            <div className="px-6 py-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
                <h2 className="font-semibold flex items-center gap-2 text-lg">
                    <Sparkles size={18} className="text-primary animate-pulse" />
                    AI Analysis Result
                </h2>
                <span className="text-xs font-mono bg-primary/20 text-primary px-2 py-1 rounded border border-primary/20">
                    Confidence: 98.5%
                </span>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
                
                <div className="space-y-3">
                    <Label className="text-primary font-bold">Executive Summary</Label>
                    <div className="bg-white/5 border border-white/10 rounded-lg p-4 text-sm leading-relaxed text-gray-300">
                        <p>
                            This document is a standard service invoice from <strong>Amazon Web Services (AWS)</strong>. 
                            The billing cycle covers <strong>October 1 - October 31, 2024</strong>. 
                            The total amount due shows a <strong>15% increase</strong> compared to the historical average found in previous uploads. 
                            The primary cost driver is "EC2 Compute Instances".
                        </p>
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
                            <Input value="Amazon Web Services" readOnly className="bg-black/20 border-white/10 focus:ring-0" />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-xs text-gray-500 uppercase">Invoice Number</Label>
                            <Input value="INV-2024-998877" readOnly className="bg-black/20 border-white/10 focus:ring-0" />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-xs text-gray-500 uppercase">Issue Date</Label>
                            <Input value="Oct 24, 2024" readOnly className="bg-black/20 border-white/10 focus:ring-0" />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-xs text-gray-500 uppercase">Due Date</Label>
                            <Input value="Nov 24, 2024" readOnly className="bg-black/20 border-white/10 focus:ring-0" />
                        </div>
                        <div className="col-span-2 space-y-2">
                            <Label className="text-xs text-gray-500 uppercase">Total Amount</Label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                                <Input value="1,250.00" readOnly className="bg-primary/10 border-primary/30 pl-7 font-bold text-lg text-white focus:ring-0" />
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
                                <tr className="hover:bg-white/5">
                                    <td className="p-3">Amazon EC2 Instance (t3.medium)</td>
                                    <td className="p-3 text-right">744</td>
                                    <td className="p-3 text-right">$1.14</td>
                                    <td className="p-3 text-right">$850.00</td>
                                </tr>
                                <tr className="hover:bg-white/5">
                                    <td className="p-3">Amazon S3 Storage (Standard)</td>
                                    <td className="p-3 text-right">500</td>
                                    <td className="p-3 text-right">$0.80</td>
                                    <td className="p-3 text-right">$400.00</td>
                                </tr>
                            </tbody>
                            <tfoot className="bg-white/5 border-t border-white/10 font-medium">
                                <tr>
                                    <td colSpan={3} className="p-3 text-right text-gray-400">Subtotal</td>
                                    <td className="p-3 text-right">$1,250.00</td>
                                </tr>
                            </tfoot>
                        </table>
                     </div>
                </div>

            </div>
        </div>
      </div>
    </div>
  )
}