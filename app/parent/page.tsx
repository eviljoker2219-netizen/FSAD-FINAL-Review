"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { RouteGuard } from "@/components/route-guard"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useAuth } from "@/context/auth-context"
import { getStudentsForParent, getAchievements } from "@/lib/storage"
import type { User, Achievement } from "@/lib/types"
import { Eye, GraduationCap, Trophy } from "lucide-react"
import { cn } from "@/lib/utils"

function ChildCard({ child }: { child: User }) {
  const achievements = useMemo(() => getAchievements(child.id), [child.id])

  const avgGrade = useMemo(() => {
    const graded = achievements.filter((a) => a.grade !== undefined && a.grade !== null)
    if (graded.length === 0) return null
    const sum = graded.reduce((acc, a) => acc + (a.grade ?? 0), 0)
    return Math.round(sum / graded.length)
  }, [achievements])

  const recentAchievements = achievements.slice(0, 3)

  return (
    <Card className="border border-border bg-card shadow-sm transition-all hover:shadow-md">
      <CardContent className="p-6">
        {/* Student Info */}
        <h3 className="text-lg font-semibold text-foreground">{child.name}</h3>
        <p className="mt-0.5 text-sm text-muted-foreground">{child.email}</p>

        {/* Stats */}
        <div className="mt-5 flex gap-8">
          <div>
            <p className="text-xs font-medium text-muted-foreground">Achievements</p>
            <p className="mt-0.5 text-2xl font-bold text-foreground">{achievements.length}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground">Avg Grade</p>
            <p className="mt-0.5 text-2xl font-bold text-foreground">
              {avgGrade !== null ? `${avgGrade}%` : "N/A"}
            </p>
          </div>
        </div>

        {/* Recent Achievements */}
        {recentAchievements.length > 0 && (
          <>
            <Separator className="my-5" />
            <div>
              <h4 className="mb-3 text-sm font-semibold text-foreground">Recent Achievements</h4>
              <div className="flex flex-col gap-2">
                {recentAchievements.map((ach) => (
                  <RecentAchievementItem key={ach.id} achievement={ach} />
                ))}
              </div>
            </div>
          </>
        )}

        {/* View Details */}
        <Link href={`/parent/child/${child.id}`}>
          <Button variant="outline" className="mt-5 w-full gap-2">
            <Eye className="size-4" />
            View Details
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}

function RecentAchievementItem({ achievement }: { achievement: Achievement }) {
  return (
    <div className="rounded-lg bg-secondary/60 px-3 py-2.5">
      <p className="text-sm font-medium text-foreground">{achievement.title}</p>
      {achievement.grade !== undefined && (
        <p className="mt-0.5 text-xs text-muted-foreground">
          Grade: {achievement.grade}%
        </p>
      )}
    </div>
  )
}

function ParentDashboardContent() {
  const { user } = useAuth()
  const [children] = useState<User[]>(() =>
    user ? getStudentsForParent(user.id) : []
  )

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-primary)/0.03,transparent_60%)]" />

      <main className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Parent Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {"Monitor your child's academic progress"}
          </p>
        </div>

        {children.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {children.map((child) => (
              <ChildCard key={child.id} child={child} />
            ))}
          </div>
        ) : (
          <Card className="border border-dashed border-border shadow-sm">
            <CardContent className="flex flex-col items-center justify-center py-16">
              <GraduationCap className="mb-3 size-10 text-muted-foreground/50" />
              <h3 className="text-base font-medium text-foreground">No children linked</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Contact the school administrator to link your children to your account.
              </p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}

export default function ParentPage() {
  return (
    <RouteGuard allowedRoles={["parent"]}>
      <ParentDashboardContent />
    </RouteGuard>
  )
}
