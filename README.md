# Customer Management Module

A modern, full-featured customer management dashboard built with Next.js 16, TypeScript, and Tailwind CSS.

## Features

- **Dashboard Page** - View all customers in a responsive table layout with search and filtering
- **Customer Details** - Detailed view of individual customer information with dynamic routing
- **Search & Filter** - Real-time, debounced search by name or email (client-side)
- **Server-Side Rendering** - Fast page loads with SSR and static generation
- **Loading States** - Smooth loading indicators throughout the application
- **Error Handling** - Comprehensive error boundaries and graceful error states
- **Custom 404 Page** - User-friendly page not found experience
- **SEO Optimized** - Proper metadata and semantic HTML for search engines
- **Fully Responsive** - Mobile-first design that works on all devices
- **TypeScript** - Full type safety with proper interfaces
- **Professional UI** - Clean, modern design with a blue accent color palette

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **State Management**: React Hooks
- **API**: JSONPlaceholder (https://jsonplaceholder.typicode.com)
- **Icons**: Lucide React
- **Font**: Geist Sans & Geist Mono

## Project Structure

```
├── app/
│   ├── customers/
│   │   └── [id]/
│   │       ├── page.tsx          # Customer details page (dynamic routing)
│   │       └── loading.tsx       # Loading state for customer details
│   ├── error.tsx                 # Global error boundary
│   ├── loading.tsx               # Global loading state
│   ├── not-found.tsx             # Custom 404 page
│   ├── page.tsx                  # Dashboard homepage
│   ├── layout.tsx                # Root layout with metadata
│   └── globals.css               # Global styles with Tailwind config
├── components/
│   ├── ui/
│   │   ├── badge.tsx             # Badge component
│   │   ├── button.tsx            # Button component
│   │   ├── card.tsx              # Card component
│   │   ├── empty-state.tsx       # Empty state component
│   │   ├── error-message.tsx     # Error message component
│   │   ├── input.tsx             # Input component
│   │   └── loader.tsx            # Loading spinner component
│   ├── customer-search.tsx       # Search input with icon
│   └── customer-table.tsx        # Customer table with filtering
├── lib/
│   ├── api.ts                    # API functions for data fetching
│   └── utils.ts                  # Utility functions (cn helper)
├── types/
│   └── customer.ts               # TypeScript interfaces
└── README.md                     # This file
```

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd customer-management
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## Technical Decisions

### Data Fetching Strategy
- Used **Server-Side Rendering (SSR)** for the dashboard to ensure fresh data on every request
- Implemented **Static Site Generation (SSG)** with `generateStaticParams` for customer detail pages
- No unnecessary re-fetching - server components handle data fetching efficiently

### Search Implementation
- **Client-side filtering** for instant results without API calls
- **300ms debounce** to optimize performance during typing
- Search by name or email with case-insensitive matching

### Component Architecture
- **Reusable UI components** (Loader, ErrorMessage, EmptyState, etc.)
- **Separation of concerns** - presentation vs. data fetching logic
- **Type-safe** with TypeScript interfaces for all data structures

### Styling Approach
- **Tailwind CSS v4** with custom design tokens for consistent theming
- **Semantic color system** (primary, secondary, muted, etc.)
- **Mobile-first responsive design** using Tailwind breakpoints
- **Blue accent palette** for a professional, trustworthy appearance

### Error Handling
- Global error boundary for unexpected errors
- API error handling with user-friendly messages
- Not found page for invalid routes
- Loading states throughout the app

### SEO Optimization
- Dynamic metadata generation for each page
- Semantic HTML structure
- Proper heading hierarchy
- Optimized for search engine crawlers

## Completed Features

✅ Dashboard page with customer table  
✅ Customer details page with dynamic routing  
✅ Search and filter functionality with debouncing  
✅ Server-side data fetching  
✅ Loading states throughout the app  
✅ Error handling and error boundaries  
✅ Custom 404 page  
✅ TypeScript with proper interfaces  
✅ Responsive design (mobile + desktop)  
✅ Reusable components  
✅ SEO optimization with metadata  
✅ Clean folder structure  
✅ Professional UI with modern design  



## API Reference

The application uses the [JSONPlaceholder API](https://jsonplaceholder.typicode.com):

- `GET /users` - Fetch all customers
- `GET /users/:id` - Fetch customer by ID

