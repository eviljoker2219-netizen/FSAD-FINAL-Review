"use client"

import Link from "next/link"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "lucide-react"
import type { Achievement } from "@/lib/types"
import { format, parseISO } from "date-fns"

interface AchievementCardProps {
  achievement: Achievement
}

const statusStyles: Record<string, string> = {
  Pending: "bg-warning/15 text-warning-foreground border-warning/30",
  Approved: "bg-success/15 text-success border-success/30",
  Rejected: "bg-destructive/15 text-destructive border-destructive/30",
}

const categoryColors: Record<string, string> = {
  Sports: "bg-chart-1/15 text-chart-1",
  Academics: "bg-primary/15 text-primary",
  Arts: "bg-chart-4/15 text-chart-4",
  Leadership: "bg-chart-2/15 text-chart-2",
  "Community Service": "bg-success/15 text-success",
  Technology: "bg-chart-5/15 text-chart-5",
}

export function AchievementCard({ achievement }: AchievementCardProps) {
  const formattedDate = format(parseISO(achievement.achievementDate), "MMM d, yyyy")

  return (
    <Link href={`/achievements/${achievement.id}`}>
      <div className="group relative flex flex-col rounded-xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
        {/* Top row: Category + Status */}
        <div className="mb-3 flex items-start justify-between">
          <span
            className={cn(
              "rounded-full px-2.5 py-0.5 text-[11px] font-medium",
              categoryColors[achievement.category] ?? "bg-secondary text-secondary-foreground"
            )}
          >
            {achievement.category}
          </span>
          <Badge
            variant="outline"
            className={cn(
              "rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
              statusStyles[achievement.status]
            )}
          >
            {achievement.status}
          </Badge>
        </div>

        {/* Title */}
        <h3 className="mb-1.5 text-base font-semibold leading-snug text-foreground group-hover:text-primary transition-colors">
          {achievement.title}
        </h3>

        {/* Description */}
        <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {achievement.description}
        </p>

        {/* Date */}
        <div className="mt-auto flex items-center gap-1.5 text-xs text-muted-foreground">
          <Calendar className="size-3.5" />
          {formattedDate}
        </div>
      </div>
    </Link>
  )
}
