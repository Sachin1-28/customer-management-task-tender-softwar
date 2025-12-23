"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import type { Customer } from "@/types/customer"
import { CustomerSearch } from "./customer-search"
import { EmptyState } from "./ui/empty-state"
import { Building2, Mail, MapPin, ChevronLeft, ChevronRight, Eye, ArrowRight } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface CustomerTableProps {
  customers: Customer[]
}

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useMemo(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

export function CustomerTable({ customers }: CustomerTableProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)

  const debouncedSearch = useDebounce(searchQuery, 300)

  const filteredCustomers = useMemo(() => {
    if (!debouncedSearch) return customers

    const query = debouncedSearch.toLowerCase()
    return customers.filter(
      (customer) => customer.name.toLowerCase().includes(query) || customer.email.toLowerCase().includes(query),
    )
  }, [customers, debouncedSearch])

  const totalPages = Math.ceil(filteredCustomers.length / pageSize)
  const startIndex = (currentPage - 1) * pageSize
  const endIndex = startIndex + pageSize
  const paginatedCustomers = filteredCustomers.slice(startIndex, endIndex)

  useMemo(() => {
    setCurrentPage(1)
  }, [debouncedSearch, pageSize])

  const handlePageSizeChange = (value: string) => {
    setPageSize(Number(value))
  }

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1))
  }

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
  }

  return (
    <div className="space-y-5">
      <Card className="border border-indigo-100 dark:border-indigo-900/50 shadow-sm bg-gradient-to-r from-white to-indigo-50/50 dark:from-slate-900 dark:to-indigo-950/20">
        <CardContent className="">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">

              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-foreground">Customers Table</h2>

                </div>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Manage your customers
                </p>
              </div>
            </div>
            <CustomerSearch value={searchQuery} onChange={setSearchQuery} />
          </div>
        </CardContent>
      </Card>

      {filteredCustomers.length === 0 ? (
        <EmptyState />
      ) : (
        <Card className="shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-indigo-100 dark:border-indigo-900 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
                  <th className="px-4 py-3 text-left text-xs font-bold text-foreground uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-foreground uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-foreground uppercase tracking-wider">
                    Company
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-foreground uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-bold text-foreground uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {paginatedCustomers.map((customer, index) => (
                  <tr
                    key={customer.id}
                    className="transition-all hover:bg-indigo-50/50 dark:hover:bg-indigo-950/20 group"
                  >
                    <td className="px-4 py-3">
                      <Link
                        href={`/customers/${customer.id}`}
                        className="flex items-center gap-3 cursor-pointer"
                      >
                        <div className="relative">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold text-sm shadow-md group-hover:scale-110 transition-transform">
                            {customer.name.charAt(0)}
                          </div>
                          <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-foreground group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors text-sm truncate">
                            {customer.name}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">@{customer.username}</p>
                        </div>
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      <a
                        href={`mailto:${customer.email}`}
                        className="flex items-center gap-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer group/email"
                      >
                        <div className="p-1.5 rounded-md bg-blue-100 dark:bg-blue-900/30 group-hover/email:bg-blue-200 dark:group-hover/email:bg-blue-800/40 transition-colors">
                          <Mail className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <span className="text-xs text-foreground truncate max-w-[200px]">{customer.email}</span>
                      </a>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-md bg-orange-100 dark:bg-orange-900/30">
                          <Building2 className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" />
                        </div>
                        <span className="text-xs text-foreground font-medium truncate max-w-[150px]">
                          {customer.company.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-md bg-rose-100 dark:bg-rose-900/30">
                          <MapPin className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />
                        </div>
                        <span className="text-xs text-foreground truncate max-w-[120px]">
                          {customer.address.city}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <Link href={`/customers/${customer.id}`}>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-8 gap-1.5 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all cursor-pointer group/btn"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span className="text-xs font-medium">View</span>
                            <ArrowRight className="h-3 w-3 opacity-0 -ml-2 group-hover/btn:opacity-100 group-hover/btn:ml-0 transition-all" />
                          </Button>
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Footer */}
          <div className="border-t border-border bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 px-4 py-3">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border shadow-sm">
                  <p className="text-xs text-muted-foreground whitespace-nowrap">
                    <span className="font-semibold text-foreground">{startIndex + 1}-{Math.min(endIndex, filteredCustomers.length)}</span>
                    {' '}of{' '}
                    <span className="font-semibold text-foreground">{filteredCustomers.length}</span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground whitespace-nowrap">Rows:</span>
                  <Select value={pageSize.toString()} onValueChange={handlePageSizeChange}>
                    <SelectTrigger className="w-[65px] h-8 text-xs cursor-pointer">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5" className="cursor-pointer">5</SelectItem>
                      <SelectItem value="10" className="cursor-pointer">10</SelectItem>
                      <SelectItem value="20" className="cursor-pointer">20</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePreviousPage}
                  disabled={currentPage === 1}
                  className="h-8 gap-1 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span className="text-xs">Previous</span>
                </Button>

                <div className="px-3 py-1.5 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-800">
                  <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                    {currentPage} / {totalPages}
                  </span>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  className="h-8 gap-1 cursor-pointer disabled:cursor-not-allowed"
                >
                  <span className="text-xs">Next</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}