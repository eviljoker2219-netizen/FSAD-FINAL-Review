"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import {
  GraduationCap,
  LayoutDashboard,
  Trophy,
  User,
  LogOut,
  ClipboardCheck,
  BarChart3,
  ChevronDown,
  BookOpen,
} from "lucide-react"

const studentNavLinks = [
  { href: "/student", label: "Dashboard", icon: LayoutDashboard },
  { href: "/achievements", label: "Achievements", icon: Trophy },
  { href: "/student/profile", label: "Profile", icon: User },
]

const teacherNavLinks = [
  { href: "/teacher", label: "Dashboard", icon: LayoutDashboard },
  { href: "/teacher/achievements/new", label: "Add Achievement", icon: Trophy },
  { href: "/teacher/students/new", label: "Add Student", icon: User },
]

const parentNavLinks = [
  { href: "/parent", label: "Dashboard", icon: LayoutDashboard },
]

const adminNavLinks = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
]

export function Navbar() {
  const { user, logout } = useAuth()
  const pathname = usePathname()

  if (!user) return null

  const navLinks =
    user.role === "student"
      ? studentNavLinks
      : user.role === "teacher"
        ? teacherNavLinks
        : user.role === "parent"
          ? parentNavLinks
          : adminNavLinks

  const brandName =
    user.role === "student" ? "Achievement Tracker" : "Achievement Tracker"

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur-md supports-[backdrop-filter]:bg-card/80">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left: Logo */}
        <Link
          href={user.role === "student" ? "/achievements" : `/${user.role}`}
          className="flex items-center gap-2 text-primary"
        >
          <GraduationCap className="size-5" />
          <span className="text-base font-bold text-foreground">
            {brandName}
          </span>
        </Link>

        {/* Center: Nav links */}
        <nav className="hidden items-center gap-1 sm:flex">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/achievements"
                ? pathname.startsWith("/achievements")
                : link.href === "/teacher"
                  ? pathname === "/teacher"
                  : pathname === link.href || pathname.startsWith(link.href + "/")
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* Right: User dropdown */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-1.5 rounded-full border-border px-3">
                <span className="hidden text-sm font-medium sm:inline">
                  {user.name}
                </span>
                <span className="text-xs text-muted-foreground">({user.role})</span>
                <ChevronDown className="size-3.5 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <div className="px-2 py-1.5">
                <p className="text-sm font-medium text-foreground">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={logout}
                className="text-destructive focus:text-destructive"
              >
                <LogOut className="mr-2 size-4" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Mobile nav */}
      <nav className="flex items-center gap-1 overflow-x-auto border-t border-border px-4 py-1.5 sm:hidden">
        {navLinks.map((link) => {
          const isActive =
            link.href === "/achievements"
              ? pathname.startsWith("/achievements")
              : pathname === link.href
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <link.icon className="size-3.5" />
              {link.label}
            </Link>
          )
        })}
      </nav>
    </header>
  )
}
