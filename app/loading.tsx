import { Loader } from "@/components/ui/loader"

export default function Loading() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Loader text="Loading page..." />
      </div>
    </div>
  )
}
