"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { RouteGuard } from "@/components/route-guard"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { getAchievementById, saveAchievement } from "@/lib/storage"
import { CATEGORIES } from "@/lib/types"
import type { Achievement, AchievementCategory } from "@/lib/types"
import { ArrowLeft, Save } from "lucide-react"
import { toast } from "sonner"

function EditAchievementContent() {
  const params = useParams()
  const router = useRouter()
  const [achievement, setAchievement] = useState<Achievement | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const [title, setTitle] = useState("")
  const [category, setCategory] = useState<AchievementCategory>("Academics")
  const [achievementDate, setAchievementDate] = useState("")
  const [description, setDescription] = useState("")

  useEffect(() => {
    const id = params.id as string
    const found = getAchievementById(id)
    if (found) {
      setAchievement(found)
      setTitle(found.title)
      setCategory(found.category)
      setAchievementDate(found.achievementDate)
      setDescription(found.description)
    }
    setLoading(false)
  }, [params.id])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!achievement) return

    setSaving(true)
    setTimeout(() => {
      saveAchievement({
        ...achievement,
        title,
        category,
        achievementDate,
        description,
      })
      toast.success("Achievement updated successfully")
      router.push(`/achievements/${achievement.id}`)
    }, 300)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          <div className="animate-pulse">
            <div className="mb-4 h-8 w-48 rounded-lg bg-muted" />
            <div className="h-4 w-full rounded bg-muted" />
          </div>
        </main>
      </div>
    )
  }

  if (!achievement) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          <div className="flex flex-col items-center justify-center py-16">
            <h2 className="text-lg font-semibold text-foreground">
              Achievement not found
            </h2>
            <Link href="/achievements" className="mt-4">
              <Button variant="outline">Back to Achievements</Button>
            </Link>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen bg-background">
      <Navbar />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--color-primary)/0.04,transparent_70%)]" />
      <main className="relative mx-auto max-w-3xl px-4 py-8 sm:px-6">
        {/* Back button */}
        <Link
          href={`/achievements/${achievement.id}`}
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to Details
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Edit Achievement
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Update the details of your achievement below.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <div className="flex flex-col gap-5">
              {/* Title */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Achievement title"
                  required
                />
              </div>

              {/* Category */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="category">Category</Label>
                <Select
                  value={category}
                  onValueChange={(val) => setCategory(val as AchievementCategory)}
                >
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Date */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="date">Achievement Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={achievementDate}
                  onChange={(e) => setAchievementDate(e.target.value)}
                  required
                />
              </div>

              {/* Description */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your achievement..."
                  rows={5}
                  required
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" className="gap-2" disabled={saving}>
              {saving ? (
                <span className="flex items-center gap-2">
                  <span className="size-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                  Saving...
                </span>
              ) : (
                <>
                  <Save className="size-4" />
                  Save Changes
                </>
              )}
            </Button>
            <Link href={`/achievements/${achievement.id}`}>
              <Button variant="ghost" type="button" className="w-full sm:w-auto">
                Cancel
              </Button>
            </Link>
          </div>
        </form>
      </main>
    </div>
  )
}

export default function EditAchievementPage() {
  return (
    <RouteGuard allowedRoles={["student"]}>
      <EditAchievementContent />
    </RouteGuard>
  )
}
