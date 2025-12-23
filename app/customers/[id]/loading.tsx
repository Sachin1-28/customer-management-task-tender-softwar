import { Loader } from "@/components/ui/loader"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function CustomerLoading() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="mb-6">
          <Button variant="ghost" className="gap-2" disabled>
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
        </div>
        <Loader text="Loading customer details..." />
      </div>
    </main>
  )
}
