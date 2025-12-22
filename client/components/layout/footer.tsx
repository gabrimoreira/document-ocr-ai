export function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 mt-auto">
      <div className="container mx-auto px-6 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} OCR AI. Built for technical assessment.</p>
      </div>
    </footer>
  )
}