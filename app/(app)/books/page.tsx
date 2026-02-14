import { Suspense } from "react"
import { BooksContent } from "./books-content"

export default function BooksPage() {
  return (
    <Suspense fallback={null}>
      <BooksContent />
    </Suspense>
  )
}
