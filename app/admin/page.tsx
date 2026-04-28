"use client"

import { RouteGuard } from "@/components/route-guard"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/context/auth-context"
import { Users, BookOpen, GraduationCap, BarChart3 } from "lucide-react"
import { cn } from "@/lib/utils"

function AdminDashboardContent() {
  const { user } = useAuth()

  const stats = [
    { label: "Total Students", value: "1,247", icon: Users, color: "text-primary" },
    { label: "Active Courses", value: "86", icon: BookOpen, color: "text-success" },
    { label: "Teachers", value: "52", icon: GraduationCap, color: "text-warning" },
    { label: "Avg. Performance", value: "87%", icon: BarChart3, color: "text-chart-2" },
  ]

  return (
    <div className="relative min-h-screen bg-background">
      <Navbar />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-primary)/0.03,transparent_60%)]" />

      <main className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Welcome back, {user?.name}. Here is your school overview.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="border border-border bg-card shadow-sm transition-all hover:shadow-md">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </CardTitle>
                <stat.icon className={cn("size-5", stat.color)} />
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}

export default function AdminPage() {
  return (
    <RouteGuard allowedRoles={["admin"]}>
      <AdminDashboardContent />
    </RouteGuard>
  )
}
