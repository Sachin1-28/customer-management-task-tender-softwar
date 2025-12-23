import type { Customer } from "@/types/customer"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export async function fetchCustomers(): Promise<Customer[]> {
  const response = await fetch(`${API_BASE_URL}/users`, {
    cache: "no-store",
  })

  if (!response.ok) {
    throw new Error("Failed to fetch customers")
  }

  return response.json()
}

export async function fetchCustomerById(id: string): Promise<Customer> {
  const response = await fetch(`${API_BASE_URL}/users/${id}`, {
    cache: "no-store",
  })

  if (!response.ok) {
    throw new Error("Failed to fetch customer")
  }

  return response.json()
}
