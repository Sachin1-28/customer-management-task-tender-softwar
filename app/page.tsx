import { Suspense } from "react"
import { fetchCustomers } from "@/lib/api"
import { CustomerTable } from "@/components/customer-table"
import { Loader } from "@/components/ui/loader"
import { ErrorMessage } from "@/components/ui/error-message"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Building2, MapPin, TrendingUp } from "lucide-react"

export const metadata = {
  title: "Customer Dashboard | Customer Management",
  description: "View and manage all your customers in one place",
}

async function CustomerData() {
  try {
    const customers = await fetchCustomers()

    const totalCustomers = customers.length
    const uniqueCompanies = new Set(customers.map(c => c.company.name)).size
    const uniqueCities = new Set(customers.map(c => c.address.city)).size

    return (
      <div className="space-y-4">
        {/* Compact Statistics Cards */}
        <div className="grid gap-3 grid-cols-2 lg:grid-cols-3">
          <Card className="border-l-4 border-l-blue-500 hover:shadow-md transition-all duration-200">
            <CardContent className="">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                    Customers
                  </p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                    {totalCustomers}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-blue-500">
                  <Users className="h-4 w-4 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-violet-500 hover:shadow-md transition-all duration-200">
            <CardContent className="">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                    Companies
                  </p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                    {uniqueCompanies}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-violet-500">
                  <Building2 className="h-4 w-4 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-amber-500 hover:shadow-md transition-all duration-200">
            <CardContent className="">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                    Locations
                  </p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                    {uniqueCities}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-amber-500">
                  <MapPin className="h-4 w-4 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

         
        </div>

        {/* Customer Table - Full Width */}

        <div className="overflow-x-auto">
          <CustomerTable customers={customers} />
        </div>

      </div>
    )
  } catch (error) {
    return (
      <Card className="border-red-200 dark:border-red-900 bg-red-50/50 dark:bg-red-950/20">
        <CardContent className="p-6">
          <ErrorMessage
            title="Failed to load customers"
            message="There was an error fetching the customer data. Please try again later."
          />
        </CardContent>
      </Card>
    )
  }
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6 max-w-7xl">
        {/* Compact Header */}
        <div className="mb-4">
          <Card className="border-none shadow-md overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-violet-600 to-purple-600"></div>

            <CardContent className="p-4 relative">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white/20 backdrop-blur-sm">
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h1 className="text-2xl sm:text-xl md:text-2xl font-bold text-white">
                      Customer Management
                    </h1>
                    <p className="text-blue-100 text-xs">
                      Overview of customer data and interactions
                    </p>
                  </div>
                </div>
                <div className="hidden sm:flex gap-2">
                  <div className="px-2.5 py-1 rounded-md bg-white/20 backdrop-blur-sm border border-white/30">
                    <p className="text-[10px] font-medium text-white">Real-time</p>
                  </div>
                  <div className="px-2.5 py-1 rounded-md bg-white/20 backdrop-blur-sm border border-white/30">
                    <p className="text-[10px] font-medium text-white">Synced</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Content Section with Loading States */}
        <Suspense fallback={
          <div className="space-y-4">
            <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
              {[...Array(4)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-3">
                    <div className="flex items-center justify-between">
                      <div className="space-y-2 flex-1">
                        <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded w-16"></div>
                        <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-12"></div>
                      </div>
                      <div className="h-8 w-8 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Card>
              <CardContent className="p-8 flex items-center justify-center">
                <Loader text="Loading customer data..." />
              </CardContent>
            </Card>
          </div>
        }>
          <CustomerData />
        </Suspense>
      </div>
    </main>
  )
}