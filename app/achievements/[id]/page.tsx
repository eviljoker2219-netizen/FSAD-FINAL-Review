"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { RouteGuard } from "@/components/route-guard"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { getAchievementById, deleteAchievement } from "@/lib/storage"
import type { Achievement } from "@/lib/types"
import { cn } from "@/lib/utils"
import { format, parseISO } from "date-fns"
import {
  ArrowLeft,
  Pencil,
  Trash2,
  Calendar,
  Tag,
  Clock,
  AlertTriangle,
  CheckCircle2,
  XCircle,
} from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

const statusStyles: Record<string, string> = {
  Pending: "bg-warning/15 text-warning-foreground border-warning/30",
  Approved: "bg-success/15 text-success border-success/30",
  Rejected: "bg-destructive/15 text-destructive border-destructive/30",
}

const statusIcons: Record<string, typeof Clock> = {
  Pending: Clock,
  Approved: CheckCircle2,
  Rejected: XCircle,
}

function AchievementDetailContent() {
  const params = useParams()
  const router = useRouter()
  const [achievement, setAchievement] = useState<Achievement | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const id = params.id as string
    const found = getAchievementById(id)
    setAchievement(found ?? null)
    setLoading(false)
  }, [params.id])

  const handleDelete = () => {
    if (achievement) {
      deleteAchievement(achievement.id)
      router.push("/achievements")
    }
  }

  if (loading) {
    return (
      <div className="relative min-h-screen bg-background">
        <Navbar />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--color-primary)/0.04,transparent_70%)]" />
        <main className="relative mx-auto max-w-4xl px-4 py-8 sm:px-6">
          <div className="animate-pulse">
            <div className="mb-4 h-8 w-48 rounded-lg bg-muted" />
            <div className="h-4 w-full rounded bg-muted" />
            <div className="mt-2 h-4 w-3/4 rounded bg-muted" />
          </div>
        </main>
      </div>
    )
  }

  if (!achievement) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
          <div className="flex flex-col items-center justify-center py-16">
            <h2 className="text-lg font-semibold text-foreground">
              Achievement not found
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              The achievement you are looking for does not exist.
            </p>
            <Link href="/achievements" className="mt-4">
              <Button variant="outline">Back to Achievements</Button>
            </Link>
          </div>
        </main>
      </div>
    )
  }

  const StatusIcon = statusIcons[achievement.status] ?? Clock

  return (
    <div className="relative min-h-screen bg-background">
      <Navbar />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--color-primary)/0.04,transparent_70%)]" />
      <main className="relative mx-auto max-w-4xl px-4 py-8 sm:px-6">
        {/* Back button */}
        <Link
          href="/achievements"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to Achievements
        </Link>

        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {achievement.title}
          </h1>
          <Badge
            variant="outline"
            className={cn(
              "w-fit shrink-0 rounded-full border px-3 py-1 text-xs font-medium",
              statusStyles[achievement.status]
            )}
          >
            <StatusIcon className="mr-1.5 size-3.5" />
            {achievement.status}
          </Badge>
        </div>

        {/* Description */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <p className="leading-relaxed text-foreground">
            {achievement.description}
          </p>
        </div>

        <Separator className="my-6" />

        {/* Info Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InfoCard
            icon={Tag}
            label="Category"
            value={achievement.category}
          />
          <InfoCard
            icon={Calendar}
            label="Achievement Date"
            value={format(parseISO(achievement.achievementDate), "MMMM d, yyyy")}
          />
          <InfoCard
            icon={Clock}
            label="Submitted Date"
            value={format(parseISO(achievement.submittedDate), "MMMM d, yyyy")}
          />
          <InfoCard
            icon={StatusIcon}
            label="Status"
            value={achievement.status}
          />
        </div>

        {/* Pending Warning */}
        {achievement.status === "Pending" && (
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-warning/30 bg-warning/10 p-4">
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-warning-foreground" />
            <div>
              <h4 className="text-sm font-medium text-foreground">
                Review Pending
              </h4>
              <p className="mt-0.5 text-sm text-muted-foreground">
                This achievement is currently under review. You will be notified once it has been approved or rejected.
              </p>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={`/achievements/edit/${achievement.id}`}>
            <Button className="w-full gap-2 sm:w-auto">
              <Pencil className="size-4" />
              Edit
            </Button>
          </Link>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="w-full gap-2 sm:w-auto">
                <Trash2 className="size-4" />
                Delete
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Achievement</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to delete this achievement? This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </main>
    </div>
  )
}

function InfoCard({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Clock
  label: string
  value: string
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
        <Icon className="size-4 text-primary" />
      </div>
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
        <p className="mt-0.5 text-sm font-medium text-foreground">{value}</p>
      </div>
    </div>
  )
}

export default function AchievementDetailPage() {
  return (
    <RouteGuard allowedRoles={["student"]}>
      <AchievementDetailContent />
    </RouteGuard>
  )
}
