"use client"

import { useEffect, useState, useMemo } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { RouteGuard } from "@/components/route-guard"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getUserById, getAchievements } from "@/lib/storage"
import type { User, Achievement } from "@/lib/types"
import { cn } from "@/lib/utils"
import { format, parseISO } from "date-fns"
import {
  ArrowLeft,
  Trophy,
  GraduationCap,
  Calendar,
  BookOpen,
  User as UserIcon,
} from "lucide-react"

const statusStyles: Record<string, string> = {
  Pending: "bg-warning/15 text-warning-foreground border-warning/30",
  Approved: "bg-success/15 text-success border-success/30",
  Rejected: "bg-destructive/15 text-destructive border-destructive/30",
}

function ChildDetailContent() {
  const params = useParams()
  const [child, setChild] = useState<User | null>(null)
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const id = params.id as string
    const found = getUserById(id)
    setChild(found ?? null)
    if (found) {
      setAchievements(getAchievements(found.id))
    }
    setLoading(false)
  }, [params.id])

  const avgGrade = useMemo(() => {
    const graded = achievements.filter((a) => a.grade !== undefined && a.grade !== null)
    if (graded.length === 0) return null
    const sum = graded.reduce((acc, a) => acc + (a.grade ?? 0), 0)
    return Math.round(sum / graded.length)
  }, [achievements])

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
          <div className="animate-pulse">
            <div className="mb-4 h-8 w-48 rounded-lg bg-muted" />
            <div className="h-4 w-full rounded bg-muted" />
          </div>
        </main>
      </div>
    )
  }

  if (!child) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
          <div className="flex flex-col items-center justify-center py-16">
            <h2 className="text-lg font-semibold text-foreground">Student not found</h2>
            <Link href="/parent" className="mt-4">
              <Button variant="outline">Back to Dashboard</Button>
            </Link>
          </div>
        </main>
      </div>
    )
  }

  const stats = [
    { label: "Total Achievements", value: String(achievements.length), icon: Trophy, color: "text-primary" },
    { label: "Average Grade", value: avgGrade ? `${avgGrade}%` : "N/A", icon: GraduationCap, color: "text-success" },
    {
      label: "Class / Section",
      value: child.studentClass && child.section ? `${child.studentClass}-${child.section}` : "N/A",
      icon: BookOpen,
      color: "text-chart-2",
    },
    { label: "Roll Number", value: child.rollNumber ?? "N/A", icon: UserIcon, color: "text-warning" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-primary)/0.03,transparent_60%)]" />

      <main className="relative mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <Link
          href="/parent"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {child.name}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{child.email}</p>
        </div>

        {/* Stats */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="border border-border bg-card shadow-sm">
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

        {/* Achievements List */}
        <h2 className="mb-4 text-lg font-semibold text-foreground">All Achievements</h2>
        {achievements.length > 0 ? (
          <div className="flex flex-col gap-3">
            {achievements.map((ach) => (
              <Card key={ach.id} className="border border-border bg-card shadow-sm">
                <CardContent className="flex items-center justify-between py-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-foreground">{ach.title}</p>
                      <Badge
                        variant="outline"
                        className={cn(
                          "rounded-full border px-2 py-0.5 text-[11px] font-medium",
                          statusStyles[ach.status]
                        )}
                      >
                        {ach.status}
                      </Badge>
                    </div>
                    <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{ach.category}</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="size-3" />
                        {format(parseISO(ach.achievementDate), "MMM d, yyyy")}
                      </span>
                      {ach.grade !== undefined && <span>Grade: {ach.grade}%</span>}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="border border-dashed border-border shadow-sm">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Trophy className="mb-3 size-8 text-muted-foreground/50" />
              <p className="text-sm text-muted-foreground">No achievements recorded yet.</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}

export default function ParentChildDetailPage() {
  return (
    <RouteGuard allowedRoles={["parent"]}>
      <ChildDetailContent />
    </RouteGuard>
  )
}
