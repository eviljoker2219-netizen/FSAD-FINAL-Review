export type UserRole = "admin" | "teacher" | "student" | "parent"

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
  /** Numeric-only password (stored plain for demo). */
  password?: string
  /** Student-specific fields */
  studentClass?: string
  section?: string
  rollNumber?: string
  contactNumber?: string
  /** ID of parent account linked to student */
  parentId?: string
  /** For parents: IDs of linked student accounts */
  childrenIds?: string[]
}

export type AchievementType = "Grade" | "Award" | "Certificate" | "Competition" | "Other"

export type AchievementCategory =
  | "Sports"
  | "Academics"
  | "Arts"
  | "Leadership"
  | "Community Service"
  | "Technology"

export type AchievementStatus = "Pending" | "Approved" | "Rejected"

export interface Achievement {
  id: string
  title: string
  description: string
  category: AchievementCategory
  status: AchievementStatus
  achievementDate: string
  submittedDate: string
  studentId: string
  /** Teacher-submitted achievements */
  teacherId?: string
  achievementType?: AchievementType
  grade?: number
}

export const CATEGORIES: AchievementCategory[] = [
  "Sports",
  "Academics",
  "Arts",
  "Leadership",
  "Community Service",
  "Technology",
]

export const ACHIEVEMENT_TYPES: AchievementType[] = [
  "Grade",
  "Award",
  "Certificate",
  "Competition",
  "Other",
]

export const STATUSES: AchievementStatus[] = ["Pending", "Approved", "Rejected"]

export const DEMO_USERS: User[] = [
  {
    id: "admin-1",
    name: "Dr. Sarah Mitchell",
    email: "admin@school.edu",
    role: "admin",
    password: "123456",
  },
  {
    id: "teacher-1",
    name: "Mr. James Wilson",
    email: "teacher@school.edu",
    role: "teacher",
    password: "123456",
  },
  {
    id: "student-1",
    name: "John Doe",
    email: "john.doe@school.edu",
    role: "student",
    password: "123456",
    studentClass: "10",
    section: "A",
    rollNumber: "01",
    contactNumber: "9876543210",
    parentId: "parent-1",
  },
  {
    id: "student-2",
    name: "Jane Smith",
    email: "jane.smith@school.edu",
    role: "student",
    password: "123456",
    studentClass: "10",
    section: "B",
    rollNumber: "15",
    contactNumber: "9876543211",
    parentId: "parent-1",
  },
  {
    id: "parent-1",
    name: "Mrs. Emily Johnson",
    email: "parent@school.edu",
    role: "parent",
    password: "123456",
    childrenIds: ["student-1", "student-2"],
  },
]

export const DEMO_ACHIEVEMENTS: Achievement[] = [
  {
    id: "ach-1",
    title: "First Place in Science Fair",
    description:
      "Won first place in the regional science fair with a project on renewable energy solutions using solar-powered water purification systems.",
    category: "Academics",
    status: "Approved",
    achievementDate: "2026-01-15",
    submittedDate: "2026-01-16",
    studentId: "student-1",
    achievementType: "Award",
  },
  {
    id: "ach-2",
    title: "Basketball Team Captain",
    description:
      "Selected as basketball team captain for the 2025-2026 season. Led the team to the district semifinals.",
    category: "Sports",
    status: "Approved",
    achievementDate: "2025-11-20",
    submittedDate: "2025-11-21",
    studentId: "student-1",
    achievementType: "Award",
  },
  {
    id: "ach-3",
    title: "Community Garden Initiative",
    description:
      "Organized and led a community garden project involving 30+ students to provide fresh produce to local food banks.",
    category: "Community Service",
    status: "Pending",
    achievementDate: "2026-02-10",
    submittedDate: "2026-02-12",
    studentId: "student-1",
    achievementType: "Certificate",
  },
  {
    id: "ach-4",
    title: "Perfect Attendance",
    description: "Maintained perfect attendance throughout the academic year with zero absences.",
    category: "Academics",
    status: "Approved",
    achievementDate: "2026-01-28",
    submittedDate: "2026-01-29",
    studentId: "student-1",
    achievementType: "Certificate",
  },
  {
    id: "ach-5",
    title: "Midterm Exam",
    description: "Scored 92% in the midterm examination across all subjects.",
    category: "Academics",
    status: "Approved",
    achievementDate: "2026-02-05",
    submittedDate: "2026-02-06",
    studentId: "student-1",
    achievementType: "Grade",
    grade: 92,
  },
  {
    id: "ach-6",
    title: "Art Exhibition Winner",
    description: "Won first place in the inter-school art exhibition for watercolor painting.",
    category: "Arts",
    status: "Approved",
    achievementDate: "2025-12-10",
    submittedDate: "2025-12-11",
    studentId: "student-2",
    achievementType: "Award",
  },
  {
    id: "ach-7",
    title: "Math Olympiad Qualifier",
    description: "Qualified for the state-level Math Olympiad with a top 5% score.",
    category: "Academics",
    status: "Approved",
    achievementDate: "2026-01-20",
    submittedDate: "2026-01-21",
    studentId: "student-2",
    achievementType: "Competition",
    grade: 88,
  },
]
