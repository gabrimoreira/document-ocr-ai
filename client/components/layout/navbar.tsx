import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link href={"/"}>
          <div className="text-xl font-bold tracking-tight">
            OCR<span className="text-primary">AI</span>
          </div>
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
          >
            Log in
          </Link>
          <Link href="/signup">
            <Button className="py-2 px-4 text-sm">Get Started</Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
