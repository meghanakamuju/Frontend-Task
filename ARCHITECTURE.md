# Component Flow & Architecture Guide

## Application Flow Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    App.tsx (Main)                       │
│  - State management (selectedBlogId, isCreateModalOpen) │
│  - useBlogs() hook for fetching all blogs              │
│  - useBlog() hook for fetching single blog             │
└──────────────────────┬──────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
        ▼              ▼              ▼
    ┌────────┐    ┌────────┐    ┌──────────────┐
    │ Header │    │BlogList│    │ BlogDetail   │
    └────────┘    └────────┘    └──────────────┘
        │              │              │
        │         Click Blog      Displays Blog
        │              │          Content
        │         Updates ID          │
        │              │              │
        └──────────────┼──────────────┘
                       │
              ┌────────┴────────┐
              │                 │
              ▼                 ▼
        ┌──────────────┐  ┌──────────────┐
        │ BlogCard     │  │ BlogDetail   │
        │ (List Item)  │  │ (Full View)  │
        └──────────────┘  └──────────────┘
```

## Data Flow

```
API (JSON Server)
       │
       ▼
   axios client
       │
       ├─────────────────────────────┐
       │                             │
       ▼                             ▼
  useBlogs()                    useBlog(id)
       │                             │
       │                             │
       ▼                             ▼
   BlogList                     BlogDetail
       │                             │
       └─────────────────────────────┘
              │
              ▼
          UI Update
```

## Component Hierarchy

```
App
├── Header
│   └── "New Blog" Button
│       └── CreateBlogModal
│           └── Form Inputs
│
├── Main Grid Layout
│   ├── Left Panel (1/3 width)
│   │   └── BlogList
│   │       └── BlogCard (multiple)
│   │           ├── Categories
│   │           ├── Title
│   │           ├── Description
│   │           └── Date
│   │
│   └── Right Panel (2/3 width)
│       └── BlogDetail
│           ├── Cover Image
│           ├── Title
│           ├── Meta Info (Date, Categories)
│           ├── Description
│           └── Content
│
└── Footer
```

## Hook Dependencies

```
┌─────────────────────────────────────────────────┐
│        TanStack Query - QueryClient            │
└────────────┬────────────────────────────────────┘
             │
    ┌────────┴─────────┬──────────────┐
    │                  │              │
    ▼                  ▼              ▼
useBlogs()        useBlog(id)   useCreateBlog()
    │                  │              │
    │                  │              ├─ mutate()
    │                  │              ├─ isPending
    │                  │              └─ invalidate queries
    │                  │
    ├─ data: []        ├─ data: null
    ├─ isLoading       ├─ isLoading
    ├─ error           └─ error
    └─ refetch()

    └──────────────────────────────────────────
           queryClient.invalidateQueries()
              (on successful blog creation)
```

## Service Layer Architecture

```
┌──────────────────────────────────────────────┐
│     services/api.ts                         │
│  - axios configuration                      │
│  - API_BASE_URL = http://localhost:3001    │
└──────────────────────────────────────────────┘
    │
    ├─────────────────────────┬─────────────┐
    │                         │             │
    ▼                         ▼             ▼
fetchBlogs()          fetchBlogById()   createBlog()
    │                         │             │
    └─────────────────────────┼─────────────┘
              │
              ▼
         axios.get/post
              │
              ▼
         JSON Server
              │
         /blogs endpoint
```

## TanStack Query Configuration

```
QueryClient
├── defaultOptions
│   ├── queries
│   │   ├── retry: 1 (retry failed requests once)
│   │   └── refetchOnWindowFocus: false (don't refetch on window focus)
│   │
│   └── mutations
│       └── onSuccess: invalidateQueries(['blogs'])
│
├── useBlogs()
│   ├── staleTime: 5 minutes
│   ├── gcTime: 10 minutes (formerly cacheTime)
│   └── enabled: true
│
├── useBlog(id)
│   ├── staleTime: 5 minutes
│   └── enabled: !!id (only fetch if ID exists)
│
└── useCreateBlog()
    ├── mutationFn: createBlog
    └── onSuccess: invalidateQueries(['blogs'])
```

## State Management Flow

```
App Component State
│
├── selectedBlogId: string | null
│   ├── Initial: null
│   ├── Updated by: onSelectBlog()
│   └── Triggers: useBlog(selectedBlogId)
│
└── isCreateModalOpen: boolean
    ├── Initial: false
    ├── Updated by: setIsCreateModalOpen()
    └── Triggers: CreateBlogModal visibility
```

## Type System

```
types/index.ts
│
├── Blog Interface
│   ├── id: string
│   ├── title: string
│   ├── category: string[]
│   ├── description: string
│   ├── date: string (ISO format)
│   ├── coverImage: string (URL)
│   └── content: string
│
├── CreateBlogPayload Interface
│   └── Same as Blog (used for form submission)
│
└── LoadingState Type
    ├── 'idle'
    ├── 'pending'
    ├── 'success'
    └── 'error'
```

## Styling Architecture

```
Tailwind CSS
│
├── Global Styles (index.css)
│   ├── @tailwind base
│   ├── @tailwind components
│   ├── @tailwind utilities
│   ├── Scrollbar styling
│   └── Root element setup
│
├── Component Styles (Inline with Tailwind classes)
│   ├── BlogCard
│   │   ├── Borders: border-l-4
│   │   ├── Colors: text-blue-600, bg-blue-50
│   │   └── Interactive: hover:shadow-md
│   │
│   ├── BlogList
│   │   ├── Spinner: animate-spin
│   │   └── Layout: space-y-2, overflow-y-auto
│   │
│   ├── BlogDetail
│   │   ├── Gradients: bg-gradient-to-b
│   │   ├── Images: h-80 object-cover
│   │   └── Typography: text-4xl font-bold
│   │
│   └── CreateBlogModal
│       ├── Modal: fixed inset-0 bg-black bg-opacity-50
│       ├── Form: space-y-4
│       └── Inputs: focus:ring-2 focus:ring-blue-500
│
└── Configuration (tailwind.config.js)
    ├── content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"]
    ├── theme.extend.colors
    └── plugins: []
```

## Error Handling Flow

```
API Request
    │
    ├─ Success
    │   │
    │   ├─ Return data
    │   └─ Update UI with data
    │
    └─ Error
        │
        ├─ Catch error in hook
        │   │
        │   └─ Set error state
        │
        └─ Display error in UI
            │
            └─ Show error message to user
```

## Loading State Management

```
Component Load States
│
├── Initial Load
│   ├── isLoading: true
│   └── Spinner displayed
│
├── Data Fetching
│   ├── isLoading: true
│   └── Loading animation shown
│
├── Data Loaded
│   ├── isLoading: false
│   ├── data available
│   └── UI rendered with content
│
└── Error State
    ├── error !== null
    ├── isLoading: false
    └── Error message displayed
```

## Responsive Design Breakpoints

```
Tailwind CSS Breakpoints
│
├── Mobile (< 640px)
│   └── Single column layout
│
├── Tablet (640px - 1024px)
│   └── Single or stacked columns
│
├── Desktop (1024px+)
│   └── 3-column grid (1 : 2 ratio)
│       ├── Left: BlogList
│       └── Right: BlogDetail
│
└── Ultra-wide (1440px+)
    └── max-w-7xl container
```

## Performance Optimizations

```
TanStack Query Caching
│
├── Stale Time: 5 minutes
│   └── Data considered fresh for 5 minutes
│
├── GC Time: 10 minutes  (Garbage Collection)
│   └── Unused data removed after 10 minutes
│
├── Query Invalidation
│   ├── On Blog Creation
│   └── useBlogs() refetched automatically
│
└── Lazy Fetching
    └── useBlog() only fetches when ID available
```

---

This architecture ensures:
✅ Separation of concerns  
✅ Reusable components  
✅ Efficient data fetching  
✅ Clean state management  
✅ Responsive design  
✅ Error handling  
✅ Type safety
