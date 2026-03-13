"use client"

import { NavigationProvider } from "@/lib/navigation-context"
import { ReactNode } from "react"

export function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <NavigationProvider>
      {children}
    </NavigationProvider>
  )
}
