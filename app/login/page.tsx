"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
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
import { ThemeToggle } from "@/components/theme-toggle"
import { GraduationCap, Eye, EyeOff, AlertCircle } from "lucide-react"
import { DEMO_USERS } from "@/lib/types"
import type { UserRole } from "@/lib/types"

type Tab = "signin" | "signup"

function generateCaptcha(): { a: number; b: number; answer: number } {
  const a = Math.floor(Math.random() * 10)
  const b = Math.floor(Math.random() * 10)
  return { a, b, answer: a + b }
}

export default function LoginPage() {
  const { user, login, signup, isLoading } = useAuth()
  const router = useRouter()

  const [tab, setTab] = useState<Tab>("signin")

  // Sign In state
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Sign Up state
  const [signupRole, setSignupRole] = useState<UserRole>("student")
  const [signupEmail, setSignupEmail] = useState("")
  const [signupName, setSignupName] = useState("")
  const [signupPassword, setSignupPassword] = useState("")
  const [signupConfirm, setSignupConfirm] = useState("")
  const [captcha, setCaptcha] = useState(() => generateCaptcha())
  const [captchaAnswer, setCaptchaAnswer] = useState("")
  const [signupError, setSignupError] = useState("")
  const [isSigningUp, setIsSigningUp] = useState(false)

  const refreshCaptcha = useCallback(() => {
    setCaptcha(generateCaptcha())
    setCaptchaAnswer("")
  }, [])

  useEffect(() => {
    if (!isLoading && user) {
      if (user.role === "student") {
        router.replace("/achievements")
      } else {
        router.replace(`/${user.role}`)
      }
    }
  }, [user, isLoading, router])

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsSubmitting(true)

    setTimeout(() => {
      const result = login(email, password)
      if (!result.success) {
        setError(result.error ?? "Login failed")
        setIsSubmitting(false)
      }
    }, 400)
  }

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault()
    setSignupError("")

    if (!/^\d{6,}$/.test(signupPassword)) {
      setSignupError("Password must be numbers only, at least 6 digits.")
      return
    }
    if (signupPassword !== signupConfirm) {
      setSignupError("Passwords do not match.")
      return
    }
    if (parseInt(captchaAnswer) !== captcha.answer) {
      setSignupError("Incorrect CAPTCHA answer. Please try again.")
      refreshCaptcha()
      return
    }

    setIsSigningUp(true)
    setTimeout(() => {
      const result = signup({
        name: signupName,
        email: signupEmail,
        password: signupPassword,
        role: signupRole,
      })
      if (!result.success) {
        setSignupError(result.error ?? "Registration failed")
        setIsSigningUp(false)
      }
    }, 400)
  }

  const fillDemo = (userEmail: string, userPassword: string) => {
    setEmail(userEmail)
    setPassword(userPassword)
    setError("")
  }

  if (isLoading || user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="size-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      {/* Subtle gradient overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--color-primary)/0.04,transparent_70%)]" />

      <header className="relative z-10 flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2 text-primary">
          <GraduationCap className="size-6" />
          <span className="text-lg font-semibold text-foreground">EduPortal</span>
        </div>
        <ThemeToggle />
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center px-4 pb-8">
        <div className="w-full max-w-md">
          {/* Tab Switcher */}
          <div className="mb-6 flex overflow-hidden rounded-xl border border-border bg-muted p-1">
            <button
              type="button"
              onClick={() => { setTab("signin"); setSignupError(""); }}
              className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
                tab === "signin"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setTab("signup"); setError(""); }}
              className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
                tab === "signup"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Sign In */}
          {tab === "signin" && (
            <div>
              <div className="mb-6 rounded-xl border border-border bg-card p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-foreground">Welcome back</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Sign in to your school dashboard
                </p>

                <form onSubmit={handleSignIn} className="mt-5 flex flex-col gap-4">
                  {error && (
                    <div className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                      <AlertCircle className="size-4 shrink-0" />
                      {error}
                    </div>
                  )}

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@school.edu"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      autoComplete="email"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        autoComplete="current-password"
                        className="pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        tabIndex={-1}
                      >
                        {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                      </button>
                    </div>
                  </div>

                  <Button type="submit" className="mt-2 w-full" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="size-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                        Signing in...
                      </span>
                    ) : (
                      "Sign in"
                    )}
                  </Button>
                </form>
              </div>

              {/* Demo accounts */}
              <div>
                <p className="mb-3 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Demo accounts
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {DEMO_USERS.map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => fillDemo(u.email, u.password ?? "123456")}
                      className="flex flex-col items-start rounded-xl border border-border bg-card px-3 py-2 text-left transition-all hover:border-primary/40 hover:bg-accent hover:shadow-sm"
                    >
                      <span className="text-xs font-medium capitalize text-foreground">
                        {u.role}
                      </span>
                      <span className="text-[11px] text-muted-foreground">{u.email}</span>
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  {'Password for all demo accounts: "123456"'}
                </p>
              </div>
            </div>
          )}

          {/* Sign Up */}
          {tab === "signup" && (
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-foreground">Create Account</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {`Sign up as a ${signupRole}`}
              </p>

              <form onSubmit={handleSignUp} className="mt-5 flex flex-col gap-4">
                {signupError && (
                  <div className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    <AlertCircle className="size-4 shrink-0" />
                    {signupError}
                  </div>
                )}

                <div className="flex flex-col gap-2">
                  <Label htmlFor="role">Role</Label>
                  <Select
                    value={signupRole}
                    onValueChange={(val) => setSignupRole(val as UserRole)}
                  >
                    <SelectTrigger id="role">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">Student</SelectItem>
                      <SelectItem value="parent">Parent</SelectItem>
                      <SelectItem value="teacher">Teacher</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="signup-email">Email</Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="your@email.com"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="signup-name">Name</Label>
                  <Input
                    id="signup-name"
                    type="text"
                    placeholder="Your Name"
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="signup-password">
                    Password (numbers only, 6+ digits)
                  </Label>
                  <Input
                    id="signup-password"
                    type="password"
                    placeholder="123456"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    required
                    pattern="\d{6,}"
                    inputMode="numeric"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="signup-confirm">Confirm Password</Label>
                  <Input
                    id="signup-confirm"
                    type="password"
                    placeholder="123456"
                    value={signupConfirm}
                    onChange={(e) => setSignupConfirm(e.target.value)}
                    required
                    pattern="\d{6,}"
                    inputMode="numeric"
                  />
                </div>

                {/* CAPTCHA */}
                <div className="rounded-xl bg-primary/5 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
                    CAPTCHA
                  </p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {`${captcha.a} + ${captcha.b} = ?`}
                  </p>
                  <Input
                    className="mt-2 bg-card"
                    type="number"
                    placeholder="Answer"
                    value={captchaAnswer}
                    onChange={(e) => setCaptchaAnswer(e.target.value)}
                    required
                    inputMode="numeric"
                  />
                </div>

                <Button type="submit" className="mt-2 w-full" disabled={isSigningUp}>
                  {isSigningUp ? (
                    <span className="flex items-center gap-2">
                      <span className="size-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                      Creating account...
                    </span>
                  ) : (
                    "Create Account"
                  )}
                </Button>
              </form>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
