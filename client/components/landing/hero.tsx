import Link from "next/link"
import { Button } from "../ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="container mx-auto text-center max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 text-foreground">
          Extract data from invoices with{" "}
          <span className="text-primary">AI Power</span>
        </h1>
        
        <p className="text-lg text-gray-400 mb-10 leading-relaxed">
          Stop manual data entry. Upload your receipts and invoices, 
          and let our AI extract, categorize, and organize your expenses in seconds.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/login" className="w-full sm:w-auto">
            <Button className="w-full text-lg h-12 gap-2">
              Start for Free <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          
          <a 
            href="/signup" 
            className="text-gray-400 hover:text-white font-medium px-6 py-3 transition-colors"
          >
            View Demo
          </a>
        </div>
      </div>
    </section>
  )
}