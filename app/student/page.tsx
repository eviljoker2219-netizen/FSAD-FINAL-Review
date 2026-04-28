"use client"

import { RouteGuard } from "@/components/route-guard"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/context/auth-context"
import { Trophy, BookOpen, Clock, Star } from "lucide-react"
import { cn } from "@/lib/utils"

function StudentDashboardContent() {
  const { user } = useAuth()

  const stats = [
    { label: "Achievements", value: "6", icon: Trophy, color: "text-primary" },
    { label: "Active Courses", value: "7", icon: BookOpen, color: "text-success" },
    { label: "Pending Reviews", value: "2", icon: Clock, color: "text-warning" },
    { label: "GPA", value: "3.8", icon: Star, color: "text-chart-2" },
  ]

  return (
    <div className="relative min-h-screen bg-background">
      <Navbar />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-primary)/0.03,transparent_60%)]" />
      <main className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Student Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Welcome back, {user?.name}. Track your progress and achievements.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="border border-border shadow-sm transition-shadow hover:shadow-md">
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

export default function StudentPage() {
  return (
    <RouteGuard allowedRoles={["student"]}>
      <StudentDashboardContent />
    </RouteGuard>
  )
}
