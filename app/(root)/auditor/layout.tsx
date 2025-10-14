"use client"

import { useState, useMemo } from "react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { useAuditHistory, type AuditItem } from "@/hooks/use-audit-history"
import { Plus, Clock } from "lucide-react"
import { NavUser } from "@/components/nav-user"
import Image from "next/image"
import Link from "next/link"

const data = {
  user: {
    name: "Kanishk Kumar",
    email: "kanishkkumar127@gmail.com",
    avatar: "/avatars/shadcn.jpg",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { items } = useAuditHistory()
  const [selected, setSelected] = useState<AuditItem | null>(null)

  const recent = useMemo(() => [...items].sort((a, b) => b.createdAt - a.createdAt), [items])

  return (
    <div>
      <div suppressHydrationWarning>
        <SidebarProvider>
          <Sidebar variant="sidebar" collapsible="offcanvas" className="border-r">
            <SidebarHeader>
              <Image src="/logo.png" alt="logo" width={192} height={52} className="m-2 rounded-lg" />
            </SidebarHeader>

            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        onClick={() => setSelected(null)}
                        className="justify-start hover:bg-accent-foreground/10"
                      >
                        <Plus className="opacity-90" />
                        <Link href="/auditor">
                            <span>New Audit</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>

              <SidebarSeparator />

              <SidebarGroup>
                <SidebarGroupLabel>Recent</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {recent.length === 0 ? (
                      <div className="px-2 py-1.5 text-sm text-sidebar-foreground/70">No audits yet</div>
                    ) : (
                      recent.map((it) => (
                        <SidebarMenuItem key={it.id}>
                          <SidebarMenuButton
                            onClick={() => setSelected(it)}
                            className="justify-start"
                            isActive={selected?.id === it.id}
                          >
                            <Clock className="opacity-90" />
                            <span title={it.title}>{it.title}</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))
                    )}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
              <NavUser user={data.user} />
            </SidebarFooter>
          </Sidebar>

          <SidebarInset>
            <header className="flex items-center gap-2 border-b px-4 py-3">
              <SidebarTrigger />
              <h1 className="text-pretty text-xl font-semibold">AI Smart Contract Auditor</h1>
              <div className="ml-auto" />
            </header>

            <main className="mx-auto w-full px-12 py-6">{children}</main>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </div>
  )
}
