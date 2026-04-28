"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { RouteGuard } from "@/components/route-guard"
import { Navbar } from "@/components/navbar"
import { AchievementFilters } from "@/components/achievements/achievement-filters"
import { AchievementCard } from "@/components/achievements/achievement-card"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/context/auth-context"
import { getAchievements } from "@/lib/storage"
import type { AchievementCategory, AchievementStatus, Achievement } from "@/lib/types"
import { Plus, Trophy } from "lucide-react"

function AchievementsListContent() {
  const { user } = useAuth()
  const [selectedCategory, setSelectedCategory] = useState<AchievementCategory | "All">("All")
  const [selectedStatus, setSelectedStatus] = useState<AchievementStatus | "All">("All")
  const [achievements] = useState<Achievement[]>(() =>
    getAchievements(user?.id)
  )

  const filtered = useMemo(() => {
    return achievements.filter((a) => {
      if (selectedCategory !== "All" && a.category !== selectedCategory) return false
      if (selectedStatus !== "All" && a.status !== selectedStatus) return false
      return true
    })
  }, [achievements, selectedCategory, selectedStatus])

  return (
    <div className="relative min-h-screen bg-background">
      <Navbar />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--color-primary)/0.04,transparent_70%)]" />
      <main className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              My Achievements
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              View and manage all your achievements
            </p>
          </div>
          <Link href="/achievements/new">
            <Button className="gap-2">
              <Plus className="size-4" />
              Add New
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <AchievementFilters
            selectedCategory={selectedCategory}
            selectedStatus={selectedStatus}
            onCategoryChange={setSelectedCategory}
            onStatusChange={setSelectedStatus}
          />
        </div>

        {/* Achievement Cards Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((a) => (
              <AchievementCard key={a.id} achievement={a} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card py-16">
            <Trophy className="mb-3 size-10 text-muted-foreground/50" />
            <h3 className="text-base font-medium text-foreground">No achievements found</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Try adjusting your filters or add a new achievement.
            </p>
          </div>
        )}
      </main>
    </div>
  )
}

export default function AchievementsPage() {
  return (
    <RouteGuard allowedRoles={["student"]}>
      <AchievementsListContent />
    </RouteGuard>
  )
}
