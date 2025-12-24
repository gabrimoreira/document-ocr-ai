"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import {
  Plus,
  FileText,
  Download,
  Play,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Loader2,
  AlertCircle,
} from "lucide-react";

interface Document {
  id: string;
  name: string;
  createdAt: string;
  status: string;
  amount: number | null;
  type: string;
  url: string;
}

const ITEMS_PER_PAGE = 8;

export default function DashboardPage() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const response = await api.get("/documents");
      setDocuments(response.data);
    } catch (error) {
      console.error("Erro ao buscar documentos:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const totalPages = Math.ceil(documents.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentDocuments = documents.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handleAnalyze = async (id: string) => {
    setAnalyzingId(id);
    try {
      const response = await api.post(`/documents/${id}/analyze`);
      const updatedDoc = response.data;

      setDocuments((prevDocs) =>
        prevDocs.map((doc) => (doc.id === id ? updatedDoc : doc))
      );
    } catch (error) {
      console.error("Erro ao analisar:", error);
      alert("Erro ao processar documento. Tente novamente.");
    } finally {
      setAnalyzingId(null);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatCurrency = (amount: number | null) => {
    if (amount === null || amount === undefined) {
      if (typeof amount === "string") amount = parseFloat(amount);
      if (!amount) return "-";
    }
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-gray-400 mt-1">
            Manage, analyze and export your documents.
          </p>
        </div>
        <Link href="/dashboard/upload">
          <Button className="gap-2 w-full sm:w-auto">
            <Plus size={16} /> Upload New
          </Button>
        </Link>
      </div>

      <div className="border border-white/10 rounded-xl bg-card overflow-hidden flex flex-col min-h-125">
        <div className="flex-1 flex flex-col"> 
          
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-64 text-gray-400 gap-2 flex-1">
              <Loader2 className="animate-spin" size={32} />
              <p>Loading documents...</p>
            </div>
          ) : documents.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-gray-400 gap-2 flex-1">
              <FileText size={48} className="opacity-20" />
              <p>No documents found. Upload your first invoice!</p>
            </div>
          ) : (
            <div className="overflow-x-auto w-full"> 
              <table className="w-full text-left text-sm min-w-200">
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
                    <tr
                      key={doc.id}
                      className="hover:bg-white/5 transition-colors group"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-2 rounded-lg ${
                              doc.status === "Completed"
                                ? "bg-primary/10 text-primary"
                                : "bg-gray-700/50 text-gray-400"
                            }`}
                          >
                            <FileText size={18} />
                          </div>
                          <span
                            className="font-medium text-gray-200 truncate max-w-[200px]"
                            title={doc.name}
                          >
                            {doc.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-400 whitespace-nowrap">
                        {formatDate(doc.createdAt)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <StatusBadge status={doc.status} />
                      </td>
                      <td className="px-6 py-4 text-gray-300 font-mono whitespace-nowrap">
                        {formatCurrency(doc.amount)}
                      </td>
                      <td className="px-6 py-4 text-right whitespace-nowrap">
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
                                  <Loader2 size={14} className="animate-spin" />{" "}
                                  Analyzing...
                                </>
                              ) : (
                                <>
                                  <Play size={14} /> Analyze
                                </>
                              )}
                            </Button>
                          ) : (
                            <>
                              <a
                                href={doc.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 hover:bg-white/10 rounded-md text-gray-400 hover:text-white transition-colors"
                                title="Download Original"
                              >
                                <Download size={16} />
                              </a>
                              <Link href={`/dashboard/documents/${doc.id}`}>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="h-8 text-xs border-white/10 bg-white/5 hover:bg-white/10 text-white gap-2"
                                >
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
          )}
        </div>

        {!isLoading && documents.length > 0 && (
          <div className="border-t border-white/10 bg-white/5 p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-gray-400 text-center sm:text-left">
              Showing {startIndex + 1} to{" "}
              {Math.min(startIndex + ITEMS_PER_PAGE, documents.length)} of{" "}
              {documents.length} entries
            </span>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="h-8 w-8 p-0 bg-transparent border-white/10"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft size={16} />
              </Button>
              <span className="text-sm font-medium px-2">
                Page {currentPage} of {totalPages || 1}
              </span>
              <Button
                variant="outline"
                size="sm"
                className="h-8 w-8 p-0 bg-transparent border-white/10"
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                disabled={currentPage === totalPages}
              >
                <ChevronRight size={16} />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (status === "Completed") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
        <CheckCircle size={12} /> Completed
      </span>
    );
  }
  if (status === "Failed") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20">
        <AlertCircle size={12} /> Failed
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
      Pending Analysis
    </span>
  );
}