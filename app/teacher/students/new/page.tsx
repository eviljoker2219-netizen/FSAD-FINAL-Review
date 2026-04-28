"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { RouteGuard } from "@/components/route-guard"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { saveUser, getUsersByRole } from "@/lib/storage"
import type { User } from "@/lib/types"
import { ArrowLeft } from "lucide-react"
import { toast } from "sonner"

function NewStudentContent() {
  const router = useRouter()
  const [saving, setSaving] = useState(false)

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [studentClass, setStudentClass] = useState("")
  const [section, setSection] = useState("")
  const [rollNumber, setRollNumber] = useState("")
  const [contactNumber, setContactNumber] = useState("")
  const [parentId, setParentId] = useState("")

  const parents = getUsersByRole("parent")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^\d{6,}$/.test(password)) {
      toast.error("Password must be numbers only, at least 6 digits.")
      return
    }

    setSaving(true)
    setTimeout(() => {
      const newStudent: User = {
        id: `student-${Date.now()}`,
        name,
        email,
        role: "student",
        password,
        studentClass,
        section,
        rollNumber,
        contactNumber: contactNumber || undefined,
        parentId: parentId || undefined,
      }
      saveUser(newStudent)

      // Link to parent if selected
      if (parentId) {
        const allUsers = getUsersByRole("parent")
        const parent = allUsers.find((p) => p.id === parentId)
        if (parent) {
          saveUser({
            ...parent,
            childrenIds: [...(parent.childrenIds ?? []), newStudent.id],
          })
        }
      }

      toast.success("Student created successfully")
      router.push("/teacher")
    }, 300)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-primary)/0.03,transparent_60%)]" />

      <main className="relative mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex items-center gap-3">
          <Link
            href="/teacher"
            className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Add New Student
          </h1>
        </div>

        <Card className="border border-border bg-card shadow-sm">
          <CardHeader>
            <CardTitle>Student Information</CardTitle>
            <CardDescription>Fill in the details to create a new student account.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Name + Email row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name">
                    Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Student Name"
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">
                    Email <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@email.com"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="password">
                  Password (numbers only, 6+ digits) <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="password"
                  type="text"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="123456"
                  required
                  pattern="\d{6,}"
                  inputMode="numeric"
                />
              </div>

              {/* Class / Section / Roll Number row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="class">
                    Class <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="class"
                    value={studentClass}
                    onChange={(e) => setStudentClass(e.target.value)}
                    placeholder="10"
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="section">
                    Section <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="section"
                    value={section}
                    onChange={(e) => setSection(e.target.value)}
                    placeholder="A"
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="roll">
                    Roll Number <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="roll"
                    value={rollNumber}
                    onChange={(e) => setRollNumber(e.target.value)}
                    placeholder="01"
                    required
                  />
                </div>
              </div>

              {/* Contact Number */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="contact">Contact Number</Label>
                <Input
                  id="contact"
                  type="tel"
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  placeholder="Phone number"
                />
              </div>

              {/* Parent Link */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="parent">Link to Parent (optional)</Label>
                <Select value={parentId} onValueChange={setParentId}>
                  <SelectTrigger id="parent">
                    <SelectValue placeholder="Select parent account" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No parent</SelectItem>
                    {parents.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.name} ({p.email})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <Button type="submit" className="gap-2" disabled={saving}>
                  {saving ? (
                    <span className="flex items-center gap-2">
                      <span className="size-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                      Creating...
                    </span>
                  ) : (
                    "Create Student"
                  )}
                </Button>
                <Link href="/teacher">
                  <Button variant="outline" type="button">
                    Cancel
                  </Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

export default function NewStudentPage() {
  return (
    <RouteGuard allowedRoles={["teacher", "admin"]}>
      <NewStudentContent />
    </RouteGuard>
  )
}
