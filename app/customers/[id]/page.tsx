import { Suspense } from "react"
import Link from "next/link"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { fetchCustomerById, fetchCustomers } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader } from "@/components/ui/loader"
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  Globe, 
  Building2, 
  MapPin, 
  User, 
  Briefcase, 
  ExternalLink,
  Navigation
} from "lucide-react"

interface PageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  try {
    const customers = await fetchCustomers()
    return customers.map((customer) => ({
      id: customer.id.toString(),
    }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const { id } = await params
    const customer = await fetchCustomerById(id)
    return {
      title: `${customer.name} | Customer Details`,
      description: `View details for ${customer.name} from ${customer.company.name}`,
    }
  } catch {
    return {
      title: "Customer Not Found",
      description: "The requested customer could not be found",
    }
  }
}

async function CustomerDetails({ id }: { id: string }) {
  try {
    const customer = await fetchCustomerById(id)

    return (
      <div className="space-y-4 animate-in fade-in duration-500">
        {/* Modern Elegant Header */}
        <Card className="relative overflow-hidden border-0 shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 opacity-90" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-400/20 via-transparent to-transparent" />
          
          <CardContent className="relative p-5 sm:p-6 z-10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition duration-300"></div>
                <div className="relative flex h-16 w-16 sm:h-18 sm:w-18 shrink-0 items-center justify-center rounded-xl bg-white shadow-2xl">
                  <span className="text-3xl font-black bg-gradient-to-br from-cyan-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    {customer.name.charAt(0)}
                  </span>
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1 tracking-tight">
                  {customer.name}
                </h1>
                <p className="text-sm text-cyan-100 font-medium">
                  @{customer.username}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
          {/* Contact Information Card */}
          <Card className="hover:shadow-xl transition-all duration-300 border-2 border-slate-200 dark:border-slate-800 hover:border-cyan-400 dark:hover:border-cyan-600 bg-white dark:bg-slate-900">
            <CardHeader className="pb-3 border-b-2 border-slate-100 dark:border-slate-800">
              <CardTitle className="text-base flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg">
                  <User className="h-4 w-4 text-white" />
                </div>
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  Contact Information
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5 pt-4">
              <a 
                href={`mailto:${customer.email}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-cyan-50 dark:hover:bg-cyan-950/30 border border-slate-200 dark:border-slate-700 hover:border-cyan-300 dark:hover:border-cyan-700 transition-all duration-300 cursor-pointer group"
              >
                <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 shadow-md">
                  <Mail className="h-3.5 w-3.5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-0.5">
                    Email Address
                  </p>
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-300 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors truncate">
                    {customer.email}
                  </p>
                </div>
              </a>
              
              <a 
                href={`tel:${customer.phone}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 border border-slate-200 dark:border-slate-700 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all duration-300 cursor-pointer group"
              >
                <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 shadow-md">
                  <Phone className="h-3.5 w-3.5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-0.5">
                    Phone Number
                  </p>
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {customer.phone}
                  </p>
                </div>
              </a>
              
              <a
                href={`https://${customer.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-300 cursor-pointer group"
              >
                <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 shadow-md">
                  <Globe className="h-3.5 w-3.5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-0.5">
                    Website
                  </p>
                  <div className="flex items-center gap-1">
                    <p className="text-xs font-medium text-slate-700 dark:text-slate-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate">
                      {customer.website}
                    </p>
                    <ExternalLink className="h-3 w-3 text-indigo-500 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </a>
            </CardContent>
          </Card>

          {/* Company Details Card */}
          <Card className="hover:shadow-xl transition-all duration-300 border-2 border-slate-200 dark:border-slate-800 hover:border-orange-400 dark:hover:border-orange-600 bg-white dark:bg-slate-900">
            <CardHeader className="pb-3 border-b-2 border-slate-100 dark:border-slate-800">
              <CardTitle className="text-base flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-gradient-to-br from-orange-500 to-amber-600 shadow-lg">
                  <Building2 className="h-4 w-4 text-white" />
                </div>
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  Company Details
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-4">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 shadow-md">
                    <Briefcase className="h-3.5 w-3.5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-0.5">
                      Company Name
                    </p>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {customer.company.name}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="p-3 rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/20 border border-amber-200/70 dark:border-amber-800/50">
                <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 mb-1.5">
                  Company Tagline
                </p>
                <p className="text-xs italic font-medium text-slate-700 dark:text-slate-300 leading-relaxed">
                  "{customer.company.catchPhrase}"
                </p>
              </div>
              
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                  Business Focus
                </p>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {customer.company.bs}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Location Card */}
          <Card className="hover:shadow-xl transition-all duration-300 border-2 border-slate-200 dark:border-slate-800 hover:border-rose-400 dark:hover:border-rose-600 bg-white dark:bg-slate-900 lg:col-span-2 xl:col-span-1">
            <CardHeader className="pb-3 border-b-2 border-slate-100 dark:border-slate-800">
              <CardTitle className="text-base flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-gradient-to-br from-rose-500 to-pink-600 shadow-lg">
                  <MapPin className="h-4 w-4 text-white" />
                </div>
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  Location Details
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-4">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                  <MapPin className="h-3 w-3 text-rose-500" />
                  Physical Address
                </p>
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {customer.address.suite}, {customer.address.street}
                  </p>
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    {customer.address.city}, {customer.address.zipcode}
                  </p>
                </div>
              </div>
              
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                  <Navigation className="h-3 w-3 text-indigo-500" />
                  GPS Coordinates
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-lg bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/30 dark:to-blue-950/20 border border-cyan-200 dark:border-cyan-800">
                    <p className="text-xs text-cyan-700 dark:text-cyan-400 font-semibold mb-0.5">
                      Latitude
                    </p>
                    <p className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                      {customer.address.geo.lat}
                    </p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/20 border border-indigo-200 dark:border-indigo-800">
                    <p className="text-xs text-indigo-700 dark:text-indigo-400 font-semibold mb-0.5">
                      Longitude
                    </p>
                    <p className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                      {customer.address.geo.lng}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  } catch (error) {
    notFound()
  }
}

export default async function CustomerPage({ params }: PageProps) {
  const { id } = await params

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100/50 to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6 max-w-7xl">
        <div className="mb-4">
          <Link href="/" className="inline-block">
            <Button 
              variant="outline" 
              size="sm"
              className="gap-2 cursor-pointer hover:gap-3 transition-all duration-300 font-medium border-2 border-slate-300 dark:border-slate-700 hover:border-cyan-500 dark:hover:border-cyan-500 hover:bg-cyan-50 dark:hover:bg-cyan-950/30 hover:text-cyan-600 dark:hover:text-cyan-400 shadow-sm hover:shadow-md group"
            >
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              Back to Dashboard
            </Button>
          </Link>
        </div>
        
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-[60vh]">
            <Loader text="Loading customer details..." />
          </div>
        }>
          <CustomerDetails id={id} />
        </Suspense>
      </div>
    </main>
  )
}