"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { saveAchievement, getStudentsForTeacher } from "@/lib/storage"
import { ACHIEVEMENT_TYPES } from "@/lib/types"
import type { AchievementType, AchievementCategory } from "@/lib/types"
import { useAuth } from "@/context/auth-context"
import { ArrowLeft } from "lucide-react"
import { toast } from "sonner"

function NewTeacherAchievementContent() {
  const { user } = useAuth()
  const router = useRouter()
  const students = getStudentsForTeacher()
  const [saving, setSaving] = useState(false)

  const [studentId, setStudentId] = useState("")
  const [achievementType, setAchievementType] = useState<AchievementType>("Grade")
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [achievementDate, setAchievementDate] = useState(
    new Date().toISOString().split("T")[0].split("-").reverse().join("-")
  )
  const [grade, setGrade] = useState("0")

  // Format date for storage (convert DD-MM-YYYY to YYYY-MM-DD)
  const formatDateForStorage = (dateStr: string) => {
    const parts = dateStr.split("-")
    if (parts.length === 3 && parts[0].length === 2) {
      return `${parts[2]}-${parts[1]}-${parts[0]}`
    }
    return dateStr
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!studentId || !title) return

    setSaving(true)
    setTimeout(() => {
      const categoryMap: Record<AchievementType, AchievementCategory> = {
        Grade: "Academics",
        Award: "Academics",
        Certificate: "Academics",
        Competition: "Sports",
        Other: "Community Service",
      }

      saveAchievement({
        id: `ach-${Date.now()}`,
        title,
        description,
        category: categoryMap[achievementType],
        status: "Approved",
        achievementDate: formatDateForStorage(achievementDate),
        submittedDate: new Date().toISOString().split("T")[0],
        studentId,
        teacherId: user?.id,
        achievementType,
        grade: achievementType === "Grade" ? parseInt(grade) || 0 : undefined,
      })
      toast.success("Achievement added successfully")
      router.push("/teacher")
    }, 300)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-primary)/0.03,transparent_60%)]" />

      <main className="relative mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Add Achievement
          </h1>
          <Link href="/teacher">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="size-4" />
              Back to Dashboard
            </Button>
          </Link>
        </div>

        <Card className="border border-border bg-card shadow-sm">
          <CardHeader>
            <CardTitle>Add New Achievement</CardTitle>
            <CardDescription>Record a student achievement</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Student + Type row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="student">
                    Student <span className="text-destructive">*</span>
                  </Label>
                  <Select value={studentId} onValueChange={setStudentId}>
                    <SelectTrigger id="student">
                      <SelectValue placeholder="Select a student" />
                    </SelectTrigger>
                    <SelectContent>
                      {students.map((s) => (
                        <SelectItem key={s.id} value={s.id}>
                          {s.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="type">
                    Achievement Type <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={achievementType}
                    onValueChange={(v) => setAchievementType(v as AchievementType)}
                  >
                    <SelectTrigger id="type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ACHIEVEMENT_TYPES.map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Title */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="title">
                  Title <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Midterm Exam"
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
                  placeholder="Brief description of the achievement"
                  rows={4}
                />
              </div>

              {/* Date + Grade row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={achievementDate.split("-").length === 3 && achievementDate.split("-")[0].length === 2
                      ? `${achievementDate.split("-")[2]}-${achievementDate.split("-")[1]}-${achievementDate.split("-")[0]}`
                      : achievementDate
                    }
                    onChange={(e) => setAchievementDate(e.target.value)}
                  />
                </div>
                {achievementType === "Grade" && (
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="grade">Grade (0-100)</Label>
                    <Input
                      id="grade"
                      type="number"
                      min="0"
                      max="100"
                      value={grade}
                      onChange={(e) => setGrade(e.target.value)}
                    />
                  </div>
                )}
              </div>

              {/* Submit */}
              <Button type="submit" className="w-full" disabled={saving}>
                {saving ? (
                  <span className="flex items-center gap-2">
                    <span className="size-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    Adding...
                  </span>
                ) : (
                  "Add Achievement"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

export default function TeacherNewAchievementPage() {
  return (
    <RouteGuard allowedRoles={["teacher"]}>
      <NewTeacherAchievementContent />
    </RouteGuard>
  )
}
