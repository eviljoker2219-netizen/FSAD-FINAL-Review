"use client"

import { cn } from "@/lib/utils"
import { CATEGORIES, STATUSES } from "@/lib/types"
import type { AchievementCategory, AchievementStatus } from "@/lib/types"

interface AchievementFiltersProps {
  selectedCategory: AchievementCategory | "All"
  selectedStatus: AchievementStatus | "All"
  onCategoryChange: (category: AchievementCategory | "All") => void
  onStatusChange: (status: AchievementStatus | "All") => void
}

export function AchievementFilters({
  selectedCategory,
  selectedStatus,
  onCategoryChange,
  onStatusChange,
}: AchievementFiltersProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-5">
        {/* Category Filter */}
        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Filter by Category
          </h3>
          <div className="flex flex-wrap gap-2">
            <PillButton
              active={selectedCategory === "All"}
              onClick={() => onCategoryChange("All")}
            >
              All Categories
            </PillButton>
            {CATEGORIES.map((cat) => (
              <PillButton
                key={cat}
                active={selectedCategory === cat}
                onClick={() => onCategoryChange(cat)}
              >
                {cat}
              </PillButton>
            ))}
          </div>
        </div>

        {/* Status Filter */}
        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Filter by Status
          </h3>
          <div className="flex flex-wrap gap-2">
            <PillButton
              active={selectedStatus === "All"}
              onClick={() => onStatusChange("All")}
            >
              All Status
            </PillButton>
            {STATUSES.map((s) => (
              <PillButton
                key={s}
                active={selectedStatus === s}
                onClick={() => onStatusChange(s)}
              >
                {s}
              </PillButton>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function PillButton({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200",
        active
          ? "bg-foreground text-background shadow-sm"
          : "bg-secondary text-secondary-foreground hover:bg-accent"
      )}
    >
      {children}
    </button>
  )
}
