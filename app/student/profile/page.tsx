"use client"

import { RouteGuard } from "@/components/route-guard"
import { Navbar } from "@/components/navbar"
import { useAuth } from "@/context/auth-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export default function StudentProfilePage() {
  return (
    <RouteGuard allowedRoles={["student"]}>
      <ProfileContent />
    </RouteGuard>
  )
}

function ProfileContent() {
  const { user } = useAuth()

  return (
    <div className="relative min-h-screen bg-background">
      <Navbar />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--color-primary)/0.03,transparent_60%)]" />
      <main className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Profile</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            View and manage your account details.
          </p>
        </div>

        <Card className="border border-border shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg text-foreground">Account Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <InfoBlock label="Full Name" value={user?.name ?? ""} />
              <InfoBlock label="Email" value={user?.email ?? ""} />
              <InfoBlock label="Role" value={capitalize(user?.role ?? "")} />
              <InfoBlock label="Student ID" value={user?.id ?? ""} />
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className={cn("flex flex-col gap-1")}>
      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <span className="text-sm font-medium text-foreground">{value}</span>
    </div>
  )
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1)
}
