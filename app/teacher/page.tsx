"use client"

import { useState, useCallback } from "react"
import Link from "next/link"
import { RouteGuard } from "@/components/route-guard"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/context/auth-context"
import {
  getStudentsForTeacher,
  saveUser,
  deleteUser,
  getAchievements,
} from "@/lib/storage"
import type { User } from "@/lib/types"
import {
  Users,
  BookOpen,
  ClipboardCheck,
  TrendingUp,
  Plus,
  Pencil,
  Trash2,
  Trophy,
  X,
  Check,
} from "lucide-react"
import { cn } from "@/lib/utils"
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
import { toast } from "sonner"

function TeacherDashboardContent() {
  const { user } = useAuth()
  const [students, setStudents] = useState<User[]>(() => getStudentsForTeacher())
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)

  // Form fields
  const [formName, setFormName] = useState("")
  const [formEmail, setFormEmail] = useState("")

  const refreshStudents = useCallback(() => {
    setStudents(getStudentsForTeacher())
  }, [])

  const resetForm = () => {
    setFormName("")
    setFormEmail("")
    setShowForm(false)
    setEditingId(null)
  }

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    const newStudent: User = {
      id: `student-${Date.now()}`,
      name: formName,
      email: formEmail,
      role: "student",
      password: "123456",
    }
    saveUser(newStudent)
    toast.success("Student created successfully")
    resetForm()
    refreshStudents()
  }

  const handleEdit = (student: User) => {
    setEditingId(student.id)
    setFormName(student.name)
    setFormEmail(student.email)
    setShowForm(false)
  }

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    const student = students.find((s) => s.id === editingId)
    if (!student) return
    saveUser({ ...student, name: formName, email: formEmail })
    toast.success("Student updated successfully")
    resetForm()
    refreshStudents()
  }

  const handleDelete = (id: string) => {
    deleteUser(id)
    toast.success("Student deleted")
    refreshStudents()
  }

  const achievements = getAchievements()
  const totalStudents = students.length

  const stats = [
    { label: "My Students", value: String(totalStudents), icon: Users, color: "text-primary" },
    { label: "Active Classes", value: "5", icon: BookOpen, color: "text-success" },
    { label: "Pending Grades", value: "23", icon: ClipboardCheck, color: "text-warning" },
    { label: "Achievements", value: String(achievements.length), icon: TrendingUp, color: "text-chart-2" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-primary)/0.03,transparent_60%)]" />

      <main className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Teacher Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Welcome back, {user?.name}. Manage your classes and students.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

        {/* Quick Actions */}
        <div className="mb-8 flex flex-wrap gap-3">
          <Link href="/teacher/students/new">
            <Button className="gap-2">
              <Plus className="size-4" />
              Add Student
            </Button>
          </Link>
          <Link href="/teacher/achievements/new">
            <Button variant="outline" className="gap-2">
              <Trophy className="size-4" />
              Add Achievement
            </Button>
          </Link>
        </div>

        {/* Inline Add Student Form */}
        {showForm && (
          <Card className="mb-6 border border-border bg-secondary/30 shadow-sm">
            <CardContent className="pt-6">
              <h3 className="mb-4 text-base font-semibold text-foreground">Add New Student</h3>
              <form onSubmit={handleCreate} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Student name"
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder="student@school.edu"
                    required
                  />
                </div>
                <div className="flex gap-3">
                  <Button type="submit" className="gap-2">
                    <Check className="size-4" />
                    Create Student
                  </Button>
                  <Button type="button" variant="outline" onClick={resetForm} className="gap-2">
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Students List */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Students</h2>
            {!showForm && !editingId && (
              <Button variant="outline" size="sm" onClick={() => setShowForm(true)} className="gap-1.5">
                <Plus className="size-3.5" />
                Quick Add
              </Button>
            )}
          </div>

          {students.length === 0 ? (
            <Card className="border border-dashed border-border shadow-sm">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Users className="mb-3 size-10 text-muted-foreground/50" />
                <p className="text-sm text-muted-foreground">No students yet. Add your first student above.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="flex flex-col gap-3">
              {students.map((student) => (
                <Card key={student.id} className="border border-border bg-card shadow-sm transition-all hover:shadow-md">
                  <CardContent className="flex items-center justify-between py-5">
                    {editingId === student.id ? (
                      <form onSubmit={handleUpdate} className="flex flex-1 items-end gap-3">
                        <div className="flex flex-1 flex-col gap-1">
                          <Label className="text-xs text-muted-foreground">Name</Label>
                          <Input
                            value={formName}
                            onChange={(e) => setFormName(e.target.value)}
                            required
                          />
                        </div>
                        <div className="flex flex-1 flex-col gap-1">
                          <Label className="text-xs text-muted-foreground">Email</Label>
                          <Input
                            type="email"
                            value={formEmail}
                            onChange={(e) => setFormEmail(e.target.value)}
                            required
                          />
                        </div>
                        <Button type="submit" size="sm" className="gap-1.5">
                          <Check className="size-3.5" />
                          Save
                        </Button>
                        <Button type="button" variant="ghost" size="sm" onClick={resetForm}>
                          <X className="size-3.5" />
                        </Button>
                      </form>
                    ) : (
                      <>
                        <div>
                          <p className="font-semibold text-foreground">{student.name}</p>
                          <p className="text-sm text-muted-foreground">{student.email}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleEdit(student)} className="gap-1.5">
                            <Pencil className="size-3.5" />
                            Edit
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="destructive" size="sm" className="gap-1.5">
                                <Trash2 className="size-3.5" />
                                Delete
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Student</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete {student.name}? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDelete(student.id)}
                                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default function TeacherPage() {
  return (
    <RouteGuard allowedRoles={["teacher"]}>
      <TeacherDashboardContent />
    </RouteGuard>
  )
}
