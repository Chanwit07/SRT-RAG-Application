## Next.js 16: The AI-Native Developer Masterclass - Day 1

0. [Section 0: Setup Tools and Resources](#section-0-setup-tools-and-resources)
    - ติดตั้งเครื่องมือที่จำเป็น (VS Code, Node.js, Git, Postman)
    - ตรวจสอบการติดตั้งเครื่องมือบน Windows / Mac OS / Linux
    - สมัครและเตรียม Neon Database

1. [Section 1: รู้จัก Next.js v.16 พื้นฐาน](#section-1-รู้จัก-nextjs-v16-พื้นฐาน)
    - Next.js คืออะไร? ทำไมต้อง v.16?
    - App Router vs Pages Router
    - React Server Components (RSC)
    - Server Actions, Streaming & Suspense
    - Caching & Revalidation

2. [Section 2: Project Setup & Folder Structure](#section-2-project-setup--folder-structure)
    - การเริ่มต้น Next.js 16 ด้วย TypeScript, Tailwind CSS
    - การวาง Folder Structure แบบ Scalable
    - รู้จัก shadcn/ui
    - การติดตั้งและตั้งค่า shadcn/ui
    - การใช้ Button, Input, Card, Label Components
    - การปรับแต่ง Theme และ Design System
    - สร้าง landing page
    - สร้างหน้า Register และ Login UI
    - สร้างหน้า Dashboard แสดง User Profile

---

### Section 0: Setup Tools and Resources
#### 0.1 Tools and Editors Required
- Visual Studio Code (แนะนำติดตั้ง Extensions: ESLint, Prettier, Prisma, Tailwind CSS IntelliSense)
- Node.js (LTS version 20+)
- Git
- Postman (สำหรับทดสอบ API)
- Web Browser (Chrome หรือ Edge พร้อม DevTools)

#### 0.2 Verify Tools and Environment on Windows / Mac OS / Linux
Open terminal or command prompt and run the following commands to verify the installations:

#### Visual Studio Code
```bash
code --version
```

#### Node.js
```bash
node --version
npm --version
```

#### Git
```bash
git --version
```

#### 0.3 Online Services Required
- **Neon** (https://neon.tech) - PostgreSQL Serverless Database
- **Google Cloud Console** (https://console.cloud.google.com) - สำหรับ Google OAuth
- **GitHub Settings** (https://github.com/settings/developers) - สำหรับ GitHub OAuth
- **LINE Developers Console** (https://developers.line.biz) - สำหรับ LINE Login

---

### Section 1: รู้จัก Next.js v.16 พื้นฐาน

#### 1.1 Next.js คืออะไร?

**Next.js** คือ Full-stack Web Framework ที่สร้างบน React โดยทีม Vercel เปิดตัวครั้งแรกในปี 2016 ปัจจุบัน Next.js เป็น Framework ที่ได้รับความนิยมสูงสุดในโลก React ด้วยจำนวน downloads กว่า 7 ล้านครั้งต่อสัปดาห์บน npm

**ทำไมต้อง Next.js?**

| คุณสมบัติ | React (ล้วนๆ) | Next.js |
|-----------|--------------|----------|
| **Routing** | ต้องติดตั้ง react-router เอง | มี File-based Routing ในตัว |
| **SSR/SSG** | ต้องตั้งค่าเอง | รองรับในตัว |
| **API Routes** | ต้องสร้าง Backend แยก | สร้าง API ในโปรเจกต์เดียวกัน |
| **Image Optimization** | ต้องทำเอง | มี `next/image` ในตัว |
| **SEO** | ยาก (CSR) | ง่าย (SSR/SSG) |
| **Full-stack** | ❌ Front-end only | ✅ Front-end + Back-end |

#### 1.2 Next.js v.16 มีอะไรใหม่?

Next.js 16 เป็นเวอร์ชันล่าสุดที่มาพร้อม App Router เป็น default และมีการปรับปรุงหลายอย่าง:

**ฟีเจอร์เด่น:**
- ✅ **App Router (Stable)** — ระบบ Routing ใหม่ที่ใช้ React Server Components
- ✅ **React Server Components (RSC)** — คอมโพเนนต์ที่ render บน Server ลดขนาด JavaScript ที่ส่งไป Client
- ✅ **Server Actions** — เรียก function ฝั่ง Server จาก Client ได้โดยตรง ไม่ต้องสร้าง API
- ✅ **Turbopack (Stable)** — Bundler ตัวใหม่ที่เร็วกว่า Webpack
- ✅ **Streaming & Suspense** — โหลดหน้าเว็บแบบ Progressive
- ✅ **Partial Prerendering** — ผสม Static + Dynamic rendering ในหน้าเดียวกัน
- ✅ **Enhanced Caching** — ระบบ Cache ที่ชาญฉลาดยิ่งขึ้น

#### 1.3 App Router vs Pages Router

Next.js มี 2 ระบบ Routing — ตั้งแต่ v.13+ แนะนำให้ใช้ **App Router** เป็นหลัก:

| คุณสมบัติ | Pages Router (เก่า) | App Router (ใหม่) |
|-----------|--------------------|-----------------|
| **โครงสร้าง** | `pages/` directory | `app/` directory |
| **Components** | Client Components ทั้งหมด | Server Components เป็น default |
| **Layout** | `_app.tsx` + `_document.tsx` | `layout.tsx` (nested layouts) |
| **Data Fetching** | `getServerSideProps`, `getStaticProps` | `async` function ใน component โดยตรง |
| **Loading UI** | ทำเอง | `loading.tsx` ในตัว |
| **Error Handling** | ทำเอง | `error.tsx` ในตัว |
| **Metadata/SEO** | `next/head` | `metadata` export |

**ตัวอย่างโครงสร้าง App Router:**
```
app/
├── layout.tsx          # Root Layout (ใช้ร่วมกันทุกหน้า)
├── page.tsx            # หน้า Home (/)
├── loading.tsx         # Loading UI สำหรับ /
├── error.tsx           # Error UI สำหรับ /
├── about/
│   └── page.tsx        # หน้า About (/about)
├── blog/
│   ├── page.tsx        # หน้า Blog (/blog)
│   └── [slug]/
│       └── page.tsx    # หน้า Blog Post (/blog/my-post)
└── api/
    └── hello/
        └── route.ts    # API Route (/api/hello)
```

#### 1.4 React Server Components (RSC)

ใน App Router ทุก component เป็น **Server Component** โดย default:

```tsx
// app/page.tsx — นี่คือ Server Component (ไม่ต้องมี "use client")
export default async function HomePage() {
  // สามารถ fetch ข้อมูลจาก database โดยตรง!
  const data = await fetch("https://api.example.com/data")
  const posts = await data.json()

  return (
    <div>
      <h1>Welcome to Next.js 16</h1>
      {posts.map((post: any) => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  )
}
```

**เมื่อไหร่ต้องใช้ Client Component?**

เมื่อต้องการใช้ feature เหล่านี้ ให้ใส่ `"use client"` ที่บรรทัดแรก:
- `useState`, `useEffect`, `useRef` (React Hooks)
- Event handlers (`onClick`, `onChange`)
- Browser-only APIs (`window`, `document`)

```tsx
"use client" // ← ประกาศว่าเป็น Client Component

import { useState } from "react"

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  )
}
```

> **Best Practice:** ใช้ Server Components ให้มากที่สุด → ลด JavaScript bundle size → หน้าเว็บเร็วขึ้น

#### 1.5 Server Actions

**Server Actions** ให้คุณเรียก function ฝั่ง Server จาก Client Form ได้โดยตรง:

```tsx
// app/contact/page.tsx
export default function ContactPage() {
  // Server Action — ฟังก์ชันนี้ทำงานบน Server
  async function submitForm(formData: FormData) {
    "use server"
    const name = formData.get("name")
    const email = formData.get("email")
    // บันทึกลง database โดยตรง!
    // await prisma.contact.create({ data: { name, email } })
  }

  return (
    <form action={submitForm}>
      <input name="name" placeholder="ชื่อ" />
      <input name="email" type="email" placeholder="อีเมล" />
      <button type="submit">ส่ง</button>
    </form>
  )
}
```

> **ข้อดี:** ไม่ต้องสร้าง API Route แยก, ไม่ต้อง `fetch` จาก Client, Type-safe end-to-end

#### 1.6 Streaming & Suspense

Next.js 16 รองรับการโหลดหน้าเว็บแบบ **Progressive** ด้วย Streaming:

```tsx
// app/dashboard/page.tsx
import { Suspense } from "react"

async function SlowDataComponent() {
  const data = await fetch("https://api.example.com/slow-data")
  const result = await data.json()
  return <div>{result.title}</div>
}

export default function DashboardPage() {
  return (
    <div>
      <h1>Dashboard</h1>
      {/* แสดง Loading ในขณะที่ SlowDataComponent กำลังโหลด */}
      <Suspense fallback={<p>กำลังโหลดข้อมูล...</p>}>
        <SlowDataComponent />
      </Suspense>
    </div>
  )
}
```

หรือใช้ไฟล์ `loading.tsx` สำหรับ Loading UI ของทั้ง route:

```tsx
// app/dashboard/loading.tsx
export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin h-8 w-8 border-4 border-blue-500 rounded-full border-t-transparent"></div>
    </div>
  )
}
```

#### 1.7 Metadata & SEO

Next.js 16 มีระบบ Metadata ที่ทรงพลังสำหรับ SEO:

```tsx
// app/layout.tsx
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: {
    default: "AI Native App",
    template: "%s | My AI Auth App",
  },
  description: "AI-Native Application with Better Auth",
  keywords: ["Next.js", "AI", "Authentication", "Better Auth"],
}
```


### Section 2: Project Setup & Folder Structure

#### 2.1 สร้างโปรเจกต์ Next.js 16

**สร้างโปรเจกต์ใหม่:**
```bash
# เวอร์ชันล่าสุดจะใช้ Next.js 16 โดยอัตโนมัติ
npx create-next-app@latest ai-native-app --yes
# ระบุเลขาเวอร์ชันที่ต้องการ (ถ้าต้องการเจาะจง)
npx create-next-app@16.1.6 ai-native-app --yes
```
**หมายเหตุ:** การใช้ `--yes` จะเป็นการยอมรับค่า default ทั้งหมด

หรือจะเลือกแบบ Interactive ก็ได้:
```bash
npx create-next-app@latest ai-native-app
```

เลือกตัวเลือกดังนี้:
```
✔ Would you like to use TypeScript? Yes
✔ Would you like to use ESLint? Yes
✔ Would you like to use Tailwind CSS? Yes
✔ Would you like your code inside a `src/` directory? No
✔ Would you like to use App Router? (recommended) Yes
✔ Would you like to use Turbopack for `next dev`? Yes
✔ Would you like to customize the import alias (@/* by default)? No
```

**การรันโปรเจกต์:**
```bash
cd ai-native-app
npm run dev
```
เข้าถึงได้ที่ http://localhost:3000

#### 2.2 ตั้งค่า next.config.ts

แก้ไขไฟล์ `next.config.ts` เพิ่ม remote image patterns:

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
```

#### 2.3 โครงสร้างโฟลเดอร์ (Co-location + Route Groups)

> **Best Practice:** Next.js App Router แนะนำ **Co-location** — เก็บ component ที่ใช้เฉพาะ page ไว้ข้างๆ `page.tsx`  
> ส่วน component ที่ใช้ร่วมกันหลาย routes ให้เก็บใน `components/`

```
ai-native-app/
├── app/
│   ├── layout.tsx                      ← Root Layout (html, body, fonts, globals.css)
│   ├── globals.css                     ← Design System (oklch, dark mode)
│   │
│   ├── (landing)/                      ← Route Group: Landing Page
│   │   ├── page.tsx                    ← Server Component + Metadata
│   │   ├── Navbar.tsx                  ← Client Component (dark mode toggle)
│   │   ├── Hero.tsx                    ← Hero section
│   │   ├── Features.tsx                ← Features cards
│   │   ├── About.tsx                   ← About section
│   │   ├── TechStack.tsx               ← Tech badges
│   │   ├── Team.tsx                    ← Team members
│   │   ├── Testimonial.tsx             ← Reviews
│   │   └── Footer.tsx                  ← Footer
│   │
│   ├── (auth)/auth/                    ← Route Group: Authentication
│   │   ├── layout.tsx                  ← Split-screen layout
│   │   ├── auth-branding.tsx           ← Animated branding (Unsplash images)
│   │   ├── signin/
│   │   │   ├── LoginForm.tsx           ← Client Component (form logic)
│   │   │   └── page.tsx               ← Server Component + Metadata
│   │   ├── signup/
│   │   │   ├── SignupForm.tsx          ← Client Component (form logic)
│   │   │   └── page.tsx               ← Server Component + Metadata
│   │   └── forgot-password/
│   │       ├── ForgotPasswordForm.tsx  ← Client Component (form logic)
│   │       └── page.tsx               ← Server Component + Metadata
│   │
│   ├── (main)/                         ← Route Group: Authenticated Pages
│   │   ├── layout.tsx                  ← Shared header + navigation
│   │   └── dashboard/
│   │       ├── DashboardContent.tsx    ← Client Component (stats, cards)
│   │       ├── sign-out-button.tsx     ← Client Component (sign out)
│   │       └── page.tsx               ← Server Component + Metadata
│   │
│   ├── api/auth/[...all]/route.ts      ← Better Auth API Handler
│   └── generated/prisma/              ← Prisma Client (auto-generated)
│
├── components/
│   └── ui/                             ← Shared UI only (shadcn/ui)
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       └── label.tsx
│
├── lib/
│   ├── auth.ts                         ← Better Auth Server Config
│   ├── auth-client.ts                  ← Better Auth Client
│   ├── prisma.ts                       ← Prisma Client Singleton (Driver Adapter)
│   └── utils.ts                        ← cn() utility
│
├── prisma/
│   └── schema.prisma                   ← Database Schema
│
├── .env                                ← Environment Variables
├── next.config.ts                      ← Next.js Config (images)
└── package.json
```

> **Route Groups** `(landing)`, `(auth)`, `(main)` จะไม่ปรากฏใน URL — เป็นแค่โฟลเดอร์สำหรับจัดกลุ่ม route กับ layout ที่แตกต่างกัน

#### 2.4 รู้จัก shadcn/ui

**shadcn/ui** ไม่ใช่ไลบรารี Component (เช่น MUI หรือ Ant Design) ในแบบดั้งเดิม แต่นิยามตัวเองว่าเป็น "ชุดของ Component ที่คุณสามารถคัดลอกและวางลงในโปรเจกต์ได้โดยตรง"
- **"ไม่ใช่การติดตั้ง แต่คือการเป็นเจ้าของ"**
แทนที่จะติดตั้งผ่าน npm install เป็น dependency ตัวใหญ่ๆ shadcn/ui จะให้คุณใช้ CLI หรือคัดลอกโค้ดต้นฉบับมาไว้ในโฟลเดอร์ components ของคุณเอง
- **ข้อดี:** คุณสามารถแก้ไขโค้ดข้างในได้ทุกบรรทัดเพื่อให้เข้ากับงานของคุณที่สุด โดยไม่ต้องรอเจ้าของไลบรารีอัปเดต
- **ขุมพลังเบื้องหลัง** shadcn/ui รวมเอาเทคโนโลยีระดับท็อปมาไว้ด้วยกัน
  - Radix UI: จัดการเรื่อง Logic และการเข้าถึง (Accessibility/WCAG) เช่น การกด Tab หรือการใช้ Screen Reader
  - Tailwind CSS: ใช้ในการจัดแต่งหน้าตา (Styling) ทำให้คุณเปลี่ยนสีหรือปรับขนาดได้ง่ายผ่าน Utility Classes
  - Lucide React: ชุดไอคอนเริ่มต้นที่สวยงามและน้ำหนักเบา
- **ทำไมต้องใช้ ?**
  - ความยืดหยุ่นสูง: เนื่องจากโค้ดอยู่ที่เรา เราจะลบส่วนที่ไม่ใช้ออก หรือเปลี่ยนโครงสร้างใหม่ทั้งหมดก็ได้
  - ดีไซน์สะอาดตา: มาพร้อมสไตล์ที่ดูโมเดิร์น Minimal และรองรับ Dark Mode ในตัว
  - TypeScript First: รองรับ Type Safety เต็มรูปแบบ ช่วยลด Bug ในการพัฒนา
  - เป็นมิตรกับ AI: เนื่องจากเป็น Source Code ที่ชัดเจน ทำให้ AI (เช่น Cursor หรือ Copilot) เข้าใจและช่วยเขียนโค้ดต่อได้ง่ายกว่าไลบรารีที่ถูก Compile มาแล้ว 

#### 2.5 การติดตั้งและตั้งค่า shadcn/ui

```bash
# Initialize shadcn/ui
npx shadcn@latest init

# Install components
npx shadcn@latest add button card input label
```

#### 2.6 การใช้ Button, Input, Card, Label Components

แก้ไขไฟล์ `app/page.tsx` เพื่อทดสอบการใช้ Components:

```tsx
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function Home() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Login</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="[EMAIL_ADDRESS]" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" />
        </div>
        <Button type="submit" className="w-full">
          Sign In
        </Button>
      </CardContent>
    </Card>
  )
}
```

#### 2.7 สร้างหน้า Landing Page 
สำหรับโปรเจกต์นี้เราจะสร้าง landing page ที่มี Navbar, Hero section, Features, About, Tech Stack, Team และ Testimonial

> ก่อนอื่นเราจะสร้าง group route ชื่อ `(landing)` เพื่อเก็บหน้า landing page ทั้งหมดไว้ด้วยกัน และสร้าง component ย่อยๆ สำหรับแต่ละ section

จากนั้นทำการย้ายโค้ดใน `app/page.tsx` ไปไว้ที่ `app/(landing)/page.tsx` และสร้าง component ใหม่ๆ ตามที่ระบุไว้ในโครงสร้างโฟลเดอร์ด้านบน

และทำการลบหน้า about และ contact ที่สร้างไว้ตอนแรกออกไป เพราะเราจะสร้างใหม่ใน landing page นี้แทน

ตอนนี้โครงสร้างโฟลเดอร์ใน `app/` จะเป็นดังนี้:
```app/
├── layout.tsx
├── globals.css
├── (landing)/
│   ├── page.tsx
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Features.tsx
│   ├── About.tsx
│   ├── TechStack.tsx
│   ├── Team.tsx
│   ├── Testimonial.tsx
│   └── Footer.tsx
```

##### 2.7.1 สร้างไฟล์ `app/(landing)/Navbar.tsx`:

```tsx
"use client"

import Link from "next/link"
import { useState, useEffect, useCallback, useSyncExternalStore } from "react"
import { Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

// Theme store for managing dark mode
const themeStore = {
    getSnapshot: (): boolean => {
        if (typeof window === 'undefined') return false
        return document.documentElement.classList.contains('dark')
    },
    getServerSnapshot: (): boolean => false,
    subscribe: (callback: () => void): (() => void) => {
        const observer = new MutationObserver(callback)
        if (typeof window !== 'undefined') {
            observer.observe(document.documentElement, {
                attributes: true,
                attributeFilter: ['class']
            })
        }
        return () => observer.disconnect()
    },
    setTheme: (isDark: boolean): void => {
        if (isDark) {
            document.documentElement.classList.add('dark')
            localStorage.setItem('theme', 'dark')
        } else {
            document.documentElement.classList.remove('dark')
            localStorage.setItem('theme', 'light')
        }
    },
    initTheme: (): void => {
        if (typeof window === 'undefined') return
        const savedTheme = localStorage.getItem('theme')
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
    }
}

const navLinks = [
    { href: "/#home", label: "หน้าแรก" },
    { href: "/#features", label: "ฟีเจอร์" },
    { href: "/#about", label: "เกี่ยวกับเรา" },
    { href: "/#team", label: "ทีมงาน" },
    { href: "/#testimonial", label: "รีวิว" },
]

function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    const isDarkMode = useSyncExternalStore(
        themeStore.subscribe,
        themeStore.getSnapshot,
        themeStore.getServerSnapshot
    )

    useEffect(() => {
        themeStore.initTheme()
    }, [])

    const toggleDarkMode = useCallback(() => {
        themeStore.setTheme(!isDarkMode)
    }, [isDarkMode])

    return (
        <header className="fixed left-0 top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
            <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
                {/* Logo */}
                <Link href="/#home" className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-purple-600" />
                    <span className="text-lg font-bold">AI Native App</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Right Side Actions */}
                <div className="flex items-center gap-3">
                    {/* Theme Toggle */}
                    <button
                        onClick={toggleDarkMode}
                        className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
                        aria-label="Toggle theme"
                    >
                        {/* Moon icon (light mode) */}
                        <svg
                            viewBox="0 0 24 24"
                            className={`h-4.5 w-4.5 transition-all ${isDarkMode ? 'hidden' : 'block'}`}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                        </svg>
                        {/* Sun icon (dark mode) */}
                        <svg
                            viewBox="0 0 24 24"
                            className={`h-4.5 w-4.5 transition-all ${isDarkMode ? 'block' : 'hidden'}`}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <circle cx="12" cy="12" r="5" />
                            <line x1="12" y1="1" x2="12" y2="3" />
                            <line x1="12" y1="21" x2="12" y2="23" />
                            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                            <line x1="1" y1="12" x2="3" y2="12" />
                            <line x1="21" y1="12" x2="23" y2="12" />
                            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                        </svg>
                    </button>

                    <Link href="/auth/signin">
                        <Button variant="ghost" size="sm">
                            เข้าสู่ระบบ
                        </Button>
                    </Link>
                    <Link href="/auth/signup">
                        <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white">
                            เริ่มต้นใช้งาน
                        </Button>
                    </Link>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="text-muted-foreground flex h-9 w-9 items-center justify-center lg:hidden"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? (
                            <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
                                <path d="M16.5 5.5L5.5 16.5M5.5 5.5L16.5 16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        ) : (
                            <svg width="20" height="20" viewBox="0 0 22 22" className="fill-current">
                                <path d="M2.75 3.66666H19.25V5.49999H2.75V3.66666ZM2.75 10.0833H19.25V11.9167H2.75V10.0833ZM2.75 16.5H19.25V18.3333H2.75V16.5Z" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden border-t bg-background/95 backdrop-blur-md">
                    <nav className="mx-auto max-w-7xl px-6 py-4 space-y-3">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-1"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    )
}

export default Navbar

```

##### 2.7.2 สร้างไฟล์ `app/(landing)/Hero.tsx`:

```tsx
import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Hero() {
    return (
        <section id="home" className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-14">
            {/* Background gradient */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute left-1/2 top-0 -translate-x-1/2 h-150 w-225 rounded-full bg-purple-500/10 blur-3xl" />
                <div className="absolute right-0 top-1/3 h-100 w-100 rounded-full bg-blue-500/10 blur-3xl" />
            </div>

            <div className="mx-auto max-w-4xl text-center">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/80 px-4 py-1.5 text-sm shadow-sm backdrop-blur-sm">
                    <Sparkles className="h-4 w-4 text-purple-600" />
                    <span>Powered by Next.js 16 &amp; Better Auth</span>
                </div>

                <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
                    <span className="bg-linear-to-r from-purple-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                        AI-Native
                    </span>{" "}
                    Application
                </h1>

                <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground">
                    สร้างแอปพลิเคชัน AI ครบวงจร — ตั้งแต่ระบบ Authentication ที่ปลอดภัย,
                    RAG Chatbot อัจฉริยะ, LINE Integration ไปจนถึง Production Deployment
                </p>

                <div className="flex items-center justify-center gap-4">
                    <Link href="/auth/signup">
                        <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8">
                            เริ่มต้นใช้งาน
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </Link>
                    <Link href="/auth/signin">
                        <Button variant="outline" size="lg" className="px-8">
                            เข้าสู่ระบบ
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    )
}
```
##### 2.7.3 สร้างไฟล์ `app/(landing)/Features.tsx`:

```tsx
import { Bot, Shield, Database, Zap } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const features = [
    {
        icon: Shield,
        title: "Secure Authentication",
        description: "Better Auth with Social Login, MFA, RBAC — ระบบยืนยันตัวตนที่ปลอดภัยและทันสมัย",
    },
    {
        icon: Database,
        title: "RAG Knowledge Base",
        description: "สร้างฐานความรู้ AI ด้วย pgVector และ OpenAI Embeddings — ค้นหาข้อมูลจากความหมาย",
    },
    {
        icon: Bot,
        title: "AI Chatbot",
        description: "Chatbot อัจฉริยะที่ตอบคำถามจากเอกสารองค์กร — รองรับ Web และ LINE",
    },
    {
        icon: Zap,
        title: "Automation & Deploy",
        description: "Workflow Automation ด้วย n8n และ Container Deployment ด้วย Podman",
    },
]

export default function Features() {
    return (
        <section id="features" className="border-t bg-muted/30 py-24">
            <div className="mx-auto max-w-7xl px-6">
                <div className="mb-16 text-center">
                    <h2 className="mb-4 text-3xl font-bold tracking-tight">
                        ฟีเจอร์หลัก
                    </h2>
                    <p className="mx-auto max-w-2xl text-muted-foreground">
                        เทคโนโลยีที่ทันสมัยและครบวงจร สำหรับการสร้าง AI-Native Application
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature) => (
                        <Card key={feature.title} className="group transition-all hover:shadow-lg hover:border-purple-500/50">
                            <CardHeader>
                                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 text-purple-600 transition-colors group-hover:bg-purple-600 group-hover:text-white dark:bg-purple-900/30">
                                    <feature.icon className="h-6 w-6" />
                                </div>
                                <CardTitle className="text-lg">{feature.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">{feature.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}

```

##### 2.7.4 สร้างไฟล์ `app/(landing)/About.tsx`

```tsx
import { Code, Users, Lightbulb } from "lucide-react"

export default function About() {
    const highlights = [
        {
            icon: Lightbulb,
            title: "AI-First Approach",
            description: "ออกแบบโดยมี AI เป็นหัวใจหลัก ตั้งแต่ RAG, Embeddings ไปจนถึง Chatbot อัจฉริยะ",
        },
        {
            icon: Code,
            title: "Modern Stack",
            description: "ใช้เทคโนโลยีล่าสุด — Next.js 16, Prisma v7, Better Auth และ pgVector",
        },
        {
            icon: Users,
            title: "Production Ready",
            description: "พร้อม Deploy ด้วย Container, Workflow Automation และ LINE Integration",
        },
    ]

    return (
        <section id="about" className="py-24">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                    {/* Left - Text */}
                    <div>
                        <h2 className="mb-4 text-3xl font-bold tracking-tight">
                            เกี่ยวกับ{" "}
                            <span className="bg-linear-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                                AI Native App
                            </span>
                        </h2>
                        <p className="mb-6 text-muted-foreground leading-relaxed">
                            AI Native App คือโปรเจกต์ต้นแบบที่พัฒนาจากหลักสูตร
                            &quot;Next.js 16: The AI-Native Developer Masterclass&quot;
                            ครอบคลุมการสร้างแอปพลิเคชันครบวงจรตั้งแต่ Authentication,
                            RAG Knowledge Base, AI Chatbot ไปจนถึง LINE Integration
                            และ Production Deployment
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                            เหมาะสำหรับนักพัฒนาที่ต้องการเรียนรู้การสร้าง AI Application
                            ด้วยเทคโนโลยียุคใหม่แบบ hands-on ทำจริงทุกขั้นตอน
                        </p>
                    </div>

                    {/* Right - Highlights */}
                    <div className="space-y-6">
                        {highlights.map((item) => (
                            <div key={item.title} className="flex gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-purple-600 dark:bg-purple-900/30">
                                    <item.icon className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="mb-1 font-semibold">{item.title}</h3>
                                    <p className="text-sm text-muted-foreground">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}


```

##### 2.7.5 สร้างไฟล์ `app/(landing)/TechStack.tsx`

```tsx
export default function TechStack() {
    const techs = [
        "Next.js 16", "TypeScript", "Tailwind CSS", "Better Auth",
        "Prisma v7", "PostgreSQL", "pgVector", "OpenAI",
        "LINE API", "n8n", "Podman",
    ]

    return (
        <section id="tech-stack" className="py-24">
            <div className="mx-auto max-w-7xl px-6 text-center">
                <h2 className="mb-4 text-3xl font-bold tracking-tight">Tech Stack</h2>
                <p className="mb-12 text-muted-foreground">เทคโนโลยีที่ใช้ในโปรเจกต์</p>

                <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-4">
                    {techs.map((tech) => (
                        <span
                            key={tech}
                            className="rounded-full border bg-card px-4 py-2 text-sm font-medium shadow-sm transition-colors hover:border-purple-500/50 hover:bg-purple-50 dark:hover:bg-purple-900/20"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    )
}
```

##### 2.7.6 สร้างไฟล์ `app/(landing)/Team.tsx`

```tsx
import { Github, Linkedin } from "lucide-react"

const teamMembers = [
    {
        name: "อ.สามิตร โกยม",
        role: "Lead Instructor & Developer",
        bio: "Full-Stack Developer & AI Enthusiast — ผู้สอนหลักสูตร Next.js 16: The AI-Native Developer Masterclass",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&q=80",
        github: "#",
        linkedin: "#",
    },
    {
        name: "ดร.ปัญญา ศิลป์",
        role: "AI Research Advisor",
        bio: "ที่ปรึกษาด้าน AI & Machine Learning — เชี่ยวชาญด้าน NLP, RAG Architecture และ Vector Databases",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&q=80",
        github: "#",
        linkedin: "#",
    },
    {
        name: "คุณนภา ดิจิทัล",
        role: "UX/UI Designer",
        bio: "ออกแบบ User Experience ที่สวยงามและใช้งานง่าย — เชี่ยวชาญด้าน Design System และ Accessibility",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&q=80",
        github: "#",
        linkedin: "#",
    },
]

export default function Team() {
    return (
        <section id="team" className="border-t bg-muted/30 py-24">
            <div className="mx-auto max-w-7xl px-6">
                <div className="mb-16 text-center">
                    <h2 className="mb-4 text-3xl font-bold tracking-tight">ทีมงาน</h2>
                    <p className="mx-auto max-w-2xl text-muted-foreground">
                        ทีมผู้พัฒนาและผู้สอนที่อยู่เบื้องหลังหลักสูตร AI-Native Developer Masterclass
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {teamMembers.map((member) => (
                        <div
                            key={member.name}
                            className="group rounded-xl border bg-card p-6 text-center shadow-sm transition-all hover:shadow-lg hover:border-purple-500/50"
                        >
                            {/* Avatar */}
                            <div className="mx-auto mb-4 h-24 w-24 overflow-hidden rounded-full ring-2 ring-purple-500/20 ring-offset-2 ring-offset-background transition-all group-hover:ring-purple-500/50">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={member.avatar}
                                    alt={member.name}
                                    className="h-full w-full object-cover"
                                />
                            </div>

                            {/* Info */}
                            <h3 className="mb-1 text-lg font-semibold">{member.name}</h3>
                            <p className="mb-3 text-sm font-medium text-purple-600 dark:text-purple-400">
                                {member.role}
                            </p>
                            <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
                                {member.bio}
                            </p>

                            {/* Social Links */}
                            <div className="flex items-center justify-center gap-3">
                                <a
                                    href={member.github}
                                    className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                                    aria-label={`${member.name} GitHub`}
                                >
                                    <Github className="h-4 w-4" />
                                </a>
                                <a
                                    href={member.linkedin}
                                    className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                                    aria-label={`${member.name} LinkedIn`}
                                >
                                    <Linkedin className="h-4 w-4" />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

```

##### 2.7.7 สร้างไฟล์ `app/(landing)/Testimonial.tsx`

```tsx
import { Star, Quote } from "lucide-react"

const testimonials = [
    {
        name: "วิทยา สมาร์ท",
        role: "Senior Developer",
        company: "TechCorp Thailand",
        quote: "หลักสูตรนี้ทำให้เข้าใจ AI-Native Development ได้อย่างลึกซึ้ง ทำโปรเจกต์จริงตั้งแต่วันแรก ใช้งานจริงได้เลยหลังเรียนจบ",
        rating: 5,
    },
    {
        name: "ปาริชาต ดิจิทัล",
        role: "Full Stack Developer",
        company: "Digital Innovation Co.",
        quote: "ชอบที่สอน RAG และ pgVector แบบเข้าใจง่าย ทำให้สร้าง Knowledge Base ได้จริงๆ เชื่อม LINE ได้ด้วย ประทับใจมาก",
        rating: 5,
    },
    {
        name: "ธนพล นวัตกรรม",
        role: "Tech Lead",
        company: "AI Solutions Ltd.",
        quote: "เนื้อหาครบวงจรตั้งแต่ Auth จนถึง Deploy ด้วย Podman ทีมงานนำไปใช้งานจริงในออฟฟิศได้ทันที ROI สูงมาก",
        rating: 5,
    },
]

export default function Testimonial() {
    return (
        <section id="testimonial" className="py-24">
            <div className="mx-auto max-w-7xl px-6">
                <div className="mb-16 text-center">
                    <h2 className="mb-4 text-3xl font-bold tracking-tight">
                        รีวิวจากผู้เรียน
                    </h2>
                    <p className="mx-auto max-w-2xl text-muted-foreground">
                        ความคิดเห็นจากนักพัฒนาที่ผ่านหลักสูตร AI-Native Developer Masterclass
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {testimonials.map((item) => (
                        <div
                            key={item.name}
                            className="relative rounded-xl border bg-card p-6 shadow-sm transition-all hover:shadow-lg hover:border-purple-500/50"
                        >
                            {/* Quote Icon */}
                            <Quote className="absolute right-6 top-6 h-8 w-8 text-purple-100 dark:text-purple-900/50" />

                            {/* Stars */}
                            <div className="mb-4 flex gap-1">
                                {Array.from({ length: item.rating }).map((_, i) => (
                                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>

                            {/* Quote */}
                            <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                                &ldquo;{item.quote}&rdquo;
                            </p>

                            {/* Author */}
                            <div className="border-t pt-4">
                                <p className="font-semibold">{item.name}</p>
                                <p className="text-xs text-muted-foreground">
                                    {item.role} — {item.company}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

```

##### 2.7.8 สร้างไฟล์ `app/(landing)/Footer.tsx`

```tsx
import Link from "next/link"
import { Sparkles } from "lucide-react"

export default function Footer() {
    return (
        <footer className="border-t bg-muted/30 py-12">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid gap-8 md:grid-cols-3">
                    {/* Brand */}
                    <div>
                        <div className="mb-3 flex items-center gap-2">
                            <Sparkles className="h-5 w-5 text-purple-600" />
                            <span className="text-lg font-bold">AI Native App</span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            AI-Native Application สร้างจากหลักสูตร
                            Next.js 16: The AI-Native Developer Masterclass
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="mb-3 font-semibold">ลิงก์ด่วน</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>
                                <Link href="/#features" className="hover:text-foreground transition-colors">
                                    ฟีเจอร์
                                </Link>
                            </li>
                            <li>
                                <Link href="/#about" className="hover:text-foreground transition-colors">
                                    เกี่ยวกับเรา
                                </Link>
                            </li>
                            <li>
                                <Link href="/#team" className="hover:text-foreground transition-colors">
                                    ทีมงาน
                                </Link>
                            </li>
                            <li>
                                <Link href="/auth/signin" className="hover:text-foreground transition-colors">
                                    เข้าสู่ระบบ
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="mb-3 font-semibold">ติดต่อ</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>IT Genius Engineering</li>
                            <li>อ.สามิตร โกยม</li>
                            <li>
                                <a href="https://www.itgenius.co.th" className="text-purple-500 hover:text-purple-400 transition-colors">
                                    www.itgenius.co.th
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-10 border-t pt-6 text-center text-sm text-muted-foreground">
                    <p>© 2026 AI Native App — Next.js 16: The AI-Native Developer Masterclass</p>
                    <p className="mt-1">โดย อ.สามิตร โกยม (IT Genius Engineering)</p>
                </div>
            </div>
        </footer>
    )
}

```

##### 2.7.9 สร้าง landing page สร้างไฟล์ `app/(landing)/page.tsx`

```tsx
import { Metadata } from "next"
import Navbar from "@/app/(landing)/Navbar"
import Hero from "@/app/(landing)/Hero"
import Features from "@/app/(landing)/Features"
import About from "@/app/(landing)/About"
import TechStack from "@/app/(landing)/TechStack"
import Team from "@/app/(landing)/Team"
import Testimonial from "@/app/(landing)/Testimonial"
import Footer from "@/app/(landing)/Footer"

export const metadata: Metadata = {
  title: "AI Native App",
  description:
    "AI-Native Application ครบวงจร — Authentication, RAG Chatbot, Knowledge Base, LINE Integration และ Production Deployment ด้วย Next.js 16, Better Auth, Prisma v7 และ OpenAI",
  keywords: [
    "AI Native App",
    "Next.js 16",
    "Better Auth",
    "RAG Chatbot",
    "Knowledge Base",
    "LINE Integration",
    "Prisma v7",
    "pgVector",
    "OpenAI",
    "AI Application",
  ],
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <About />
      <TechStack />
      <Team />
      <Testimonial />
      <Footer />
    </div>
  )
}
```

##### 2.7.10 แก้ไข Root Layout

ไฟล์ `app/layout.tsx` คือ Root Layout ที่ต้องมี `<html>` และ `<body>` (มีได้ที่เดียว):

```tsx
import type { Metadata } from "next"
import { Inter, Anuphan } from "next/font/google"
import "./globals.css"

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
})

const anuphan = Anuphan({
    variable: "--font-anuphan",
    subsets: ["thai", "latin"],
})

export const metadata: Metadata = {
    title: {
        default: "AI Native App",
        template: "%s | AI Native App",
    },
    description: "AI-Native Application with Next.js 16 & Better Auth",
    keywords: ["Next.js", "AI", "Authentication", "Better Auth", "RAG"],
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="th" suppressHydrationWarning>
            <body className={`${inter.variable} ${anuphan.variable} font-sans antialiased`}>
                {children}
            </body>
        </html>
    )
}
```

> **จุดสังเกตุ:**
> - ใช้ `Inter` สำหรับแสดงฟอนต์ภาษาอังกฤษ และ `Anuphan` สำหรับภาษาไทย
> - ตั้ง CSS Variable `--font-inter`, `--font-anuphan` ให้ใช้ใน `globals.css`
> - `suppressHydrationWarning` ป้องกัน dark mode hydration mismatch
> - Route Groups (`(landing)`, `(auth)`, `(main)`) จะแชร์ Root Layout นี้ร่วมกัน **ไม่ต้องมี `<html>/<body>` ซ้ำกัน**

##### 2.7.11 แก้ไข globals.css ที่ `app/globals.css`

```css
@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-inter), var(--font-anuphan);
  --color-sidebar-ring: var(--sidebar-ring);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar: var(--sidebar);
  --color-chart-5: var(--chart-5);
  --color-chart-4: var(--chart-4);
  --color-chart-3: var(--chart-3);
  --color-chart-2: var(--chart-2);
  --color-chart-1: var(--chart-1);
  --color-ring: var(--ring);
  --color-input: var(--input);
  --color-border: var(--border);
  --color-destructive: var(--destructive);
  --color-accent-foreground: var(--accent-foreground);
  --color-accent: var(--accent);
  --color-muted-foreground: var(--muted-foreground);
  --color-muted: var(--muted);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-secondary: var(--secondary);
  --color-primary-foreground: var(--primary-foreground);
  --color-primary: var(--primary);
  --color-popover-foreground: var(--popover-foreground);
  --color-popover: var(--popover);
  --color-card-foreground: var(--card-foreground);
  --color-card: var(--card);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --radius-2xl: calc(var(--radius) + 8px);
}

:root {
  --radius: 0.625rem;
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  --secondary: oklch(0.97 0 0);
  --secondary-foreground: oklch(0.205 0 0);
  --muted: oklch(0.97 0 0);
  --muted-foreground: oklch(0.556 0 0);
  --accent: oklch(0.97 0 0);
  --accent-foreground: oklch(0.205 0 0);
  --destructive: oklch(0.577 0.245 27.325);
  --border: oklch(0.922 0 0);
  --input: oklch(0.922 0 0);
  --ring: oklch(0.708 0 0);
  --chart-1: oklch(0.646 0.222 41.116);
  --chart-2: oklch(0.6 0.118 184.704);
  --chart-3: oklch(0.398 0.07 227.392);
  --chart-4: oklch(0.828 0.189 84.429);
  --chart-5: oklch(0.769 0.188 70.08);
  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.145 0 0);
  --sidebar-primary: oklch(0.205 0 0);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.97 0 0);
  --sidebar-accent-foreground: oklch(0.205 0 0);
  --sidebar-border: oklch(0.922 0 0);
  --sidebar-ring: oklch(0.708 0 0);
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --card: oklch(0.205 0 0);
  --card-foreground: oklch(0.985 0 0);
  --popover: oklch(0.205 0 0);
  --popover-foreground: oklch(0.985 0 0);
  --primary: oklch(0.922 0 0);
  --primary-foreground: oklch(0.205 0 0);
  --secondary: oklch(0.269 0 0);
  --secondary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.269 0 0);
  --muted-foreground: oklch(0.708 0 0);
  --accent: oklch(0.269 0 0);
  --accent-foreground: oklch(0.985 0 0);
  --destructive: oklch(0.704 0.191 22.216);
  --border: oklch(1 0 0 / 10%);
  --input: oklch(1 0 0 / 15%);
  --ring: oklch(0.556 0 0);
  --chart-1: oklch(0.488 0.243 264.376);
  --chart-2: oklch(0.696 0.17 162.48);
  --chart-3: oklch(0.769 0.188 70.08);
  --chart-4: oklch(0.627 0.265 303.9);
  --chart-5: oklch(0.645 0.246 16.439);
  --sidebar: oklch(0.205 0 0);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.488 0.243 264.376);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.269 0 0);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(1 0 0 / 10%);
  --sidebar-ring: oklch(0.556 0 0);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    @apply bg-background text-foreground;
  }
}
```

#### 2.8 สร้างหน้า Authentication สำหรับ Sign In, Sign Up และ Forgot Password

##### 2.8.1 สร้างไฟล์ LoginForm component ที่ `app/(auth)/auth/signin/LoginForm.tsx`

```tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Sparkles, Eye, EyeOff } from "lucide-react"

export default function LoginForm() {

    const router = useRouter() // Next.js Router สำหรับการนำทางหลังจากเข้าสู่ระบบสำเร็จ

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState("")

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError("")

        try {

            // Mock API Call (จะเปลี่ยนเป็นเรียก API จริงใน Section 7)
            await new Promise((resolve) => setTimeout(resolve, 1500))
            const result = {
                error: email === "test@example.com" && password === "password" ? null : { message: "อีเมลหรือรหัสผ่านไม่ถูกต้อง" },
            }

            if (result.error) {
                setError(result.error.message || "เข้าสู่ระบบไม่สำเร็จ")
            } else {
                router.push("/dashboard") // นำทางไปยังหน้า Dashboard หลังจากเข้าสู่ระบบสำเร็จ
            }
        } catch {
            setError("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="space-y-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-purple-600" />
                <span className="text-xl font-bold">AI Native App</span>
            </div>

            {/* Header */}
            <div className="space-y-2">
                <h1 className="text-2xl font-semibold tracking-tight">
                    ยินดีต้อนรับกลับ
                </h1>
                <p className="text-sm text-muted-foreground">
                    เข้าสู่ระบบเพื่อใช้งานต่อ
                </p>
            </div>

            {/* Social Buttons */}
            <div className="space-y-3">
                <Button
                    variant="outline"
                    className="w-full justify-center gap-3 py-5"
                    onClick={() => {
                        // Google Sign In (จะเพิ่มใน Section 7)
                    }}
                >
                    <svg className="h-5 w-5" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                        <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Sign in with Google
                </Button>
                <Button
                    variant="outline"
                    className="w-full justify-center gap-3 py-5"
                    onClick={() => {
                        // GitHub Sign In (จะเพิ่มใน Section 7)
                    }}
                >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                    Sign in with GitHub
                </Button>
            </div>

            {/* Divider */}
            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">or</span>
                </div>
            </div>

            {/* Error Message */}
            {error && (
                <div className="rounded-md bg-destructive/10 border border-destructive/20 p-3 text-sm text-destructive">
                    {error}
                </div>
            )}

            {/* Email/Password Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoComplete="email"
                    />
                </div>

                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="password">Password</Label>
                        <Link
                            href="/auth/forgot-password"
                            className="text-xs text-purple-500 hover:text-purple-400"
                        >
                            ลืมรหัสผ่าน?
                        </Link>
                    </div>
                    <div className="relative">
                        <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            autoComplete="current-password"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                    </div>
                </div>

                <Button
                    type="submit"
                    className="w-full bg-purple-600 py-5 text-white hover:bg-purple-700"
                    disabled={isLoading}
                >
                    {isLoading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
                </Button>
            </form>

            {/* Sign Up Link */}
            <p className="text-center text-sm text-muted-foreground">
                ยังไม่มีบัญชี?{" "}
                <Link
                    href="/auth/signup"
                    className="font-medium text-purple-500 hover:text-purple-400"
                >
                    สมัครสมาชิก
                </Link>
            </p>
        </div>
    )
}
```

##### 2.8.2 สร้างไฟล์ `app/(auth)/auth/signin/page.tsx`

```tsx
import { Metadata } from "next"
import LoginForm from "./LoginForm"

export const metadata: Metadata = {
    title: "เข้าสู่ระบบ",
    description:
        "เข้าสู่ระบบ AI Native App — แอปพลิเคชัน AI ครบวงจร พร้อม RAG Chatbot, Knowledge Base และ LINE Integration รองรับ Social Login ผ่าน Google, GitHub และ LINE",
    keywords: [
        "เข้าสู่ระบบ",
        "Sign In",
        "AI Native App",
        "Better Auth",
        "Social Login",
        "Google Login",
        "GitHub Login",
        "LINE Login",
        "Next.js Authentication",
        "ระบบยืนยันตัวตน",
    ],
}

export default function SignInPage() {
    return <LoginForm />
}
```

##### 2.8.3 สร้างไฟล์ SignupForm ที่ `app/(auth)/auth/signup/SignupForm.tsx`

```tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Sparkles, Eye, EyeOff } from "lucide-react"

export default function SignupForm() {
    const router = useRouter()
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState("")

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError("")

        if (password.length < 8) {
            setError("รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร")
            setIsLoading(false)
            return
        }

        try {
           
            // Mock API call - replace with actual API integration
            await new Promise((resolve) => setTimeout(resolve, 1500))
            const result = { success: true, error: null } // Mock result


            if (result.error) {
                setError(result.error || "สมัครสมาชิกไม่สำเร็จ")
            } else {
                router.push("/dashboard")
            }
        } catch {
            setError("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="space-y-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-purple-600" />
                <span className="text-xl font-bold">AI Native App</span>
            </div>

            {/* Header */}
            <div className="space-y-2">
                <h1 className="text-2xl font-semibold tracking-tight">
                    สร้างบัญชีใหม่
                </h1>
                <p className="text-sm text-muted-foreground">
                    กรอกข้อมูลด้านล่างเพื่อเริ่มต้นใช้งาน
                </p>
            </div>

            {/* Social Buttons */}
            <div className="space-y-3">
                <Button
                    variant="outline"
                    className="w-full justify-center gap-3 py-5"
                    onClick={() => { }}
                >
                    <svg className="h-5 w-5" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                        <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Sign up with Google
                </Button>
                <Button
                    variant="outline"
                    className="w-full justify-center gap-3 py-5"
                    onClick={() => { }}
                >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                    Sign up with GitHub
                </Button>
            </div>

            {/* Divider */}
            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">or</span>
                </div>
            </div>

            {/* Error Message */}
            {error && (
                <div className="rounded-md bg-destructive/10 border border-destructive/20 p-3 text-sm text-destructive">
                    {error}
                </div>
            )}

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="name">ชื่อ</Label>
                    <Input
                        id="name"
                        type="text"
                        placeholder="สามิตร โกยม"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="samit@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoComplete="email"
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                        <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            autoComplete="new-password"
                            placeholder="อย่างน้อย 8 ตัวอักษร"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                    </div>
                </div>

                <Button
                    type="submit"
                    className="w-full bg-purple-600 py-5 text-white hover:bg-purple-700"
                    disabled={isLoading}
                >
                    {isLoading ? "กำลังสมัคร..." : "สมัครสมาชิก"}
                </Button>
            </form>

            {/* Sign In Link */}
            <p className="text-center text-sm text-muted-foreground">
                มีบัญชีอยู่แล้ว?{" "}
                <Link
                    href="/auth/signin"
                    className="font-medium text-purple-500 hover:text-purple-400"
                >
                    เข้าสู่ระบบ
                </Link>
            </p>
        </div>
    )
}

```

##### 2.8.4 สร้างไฟล์ `app/(auth)/auth/signup/page.tsx`

```tsx
import { Metadata } from "next"
import SignupForm from "./SignupForm"

export const metadata: Metadata = {
    title: "สมัครสมาชิก",
    description:
        "สมัครสมาชิก AI Native App — สร้างบัญชีเพื่อเข้าถึง RAG Chatbot อัจฉริยะ, Knowledge Base Management และระบบ AI ครบวงจร รองรับ Social Login ผ่าน Google, GitHub และ LINE",
    keywords: [
        "สมัครสมาชิก",
        "Sign Up",
        "สร้างบัญชี",
        "AI Native App",
        "Better Auth",
        "Next.js 16",
        "RAG Chatbot",
        "Knowledge Base",
        "AI Application",
        "ระบบสมาชิก",
    ],
}

export default function SignUpPage() {
    return <SignupForm />
}
```

##### 2.8.5 สร้างไฟล์ ForgotPasswordForm ที่ `app/(auth)/auth/forgot-password/ForgotPasswordForm.tsx`

```tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Sparkles, ArrowLeft, CheckCircle } from "lucide-react"

export default function ForgotPasswordForm() {
    const [email, setEmail] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [isSubmitted, setIsSubmitted] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        // TODO: เชื่อมต่อ Better Auth forgot password API
        await new Promise((resolve) => setTimeout(resolve, 1000))

        setIsSubmitted(true)
        setIsLoading(false)
    }

    if (isSubmitted) {
        return (
            <div className="space-y-6">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <Sparkles className="h-6 w-6 text-purple-600" />
                    <span className="text-xl font-bold">AI Native App</span>
                </div>

                <div className="flex flex-col items-center space-y-4 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
                        <CheckCircle className="h-8 w-8 text-green-500" />
                    </div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        ตรวจสอบอีเมลของคุณ
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        เราได้ส่งลิงก์สำหรับรีเซ็ตรหัสผ่านไปที่{" "}
                        <span className="font-medium text-foreground">{email}</span>
                    </p>
                </div>

                <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => setIsSubmitted(false)}
                >
                    ลองอีเมลอื่น
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                    <Link
                        href="/auth/signin"
                        className="inline-flex items-center gap-1 font-medium text-purple-500 hover:text-purple-400"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        กลับไปหน้าเข้าสู่ระบบ
                    </Link>
                </p>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-purple-600" />
                <span className="text-xl font-bold">AI Native App</span>
            </div>

            {/* Header */}
            <div className="space-y-2">
                <h1 className="text-2xl font-semibold tracking-tight">
                    ลืมรหัสผ่าน?
                </h1>
                <p className="text-sm text-muted-foreground">
                    ไม่ต้องกังวล เราจะส่งลิงก์สำหรับรีเซ็ตรหัสผ่านให้คุณ
                </p>
            </div>

            {/* Email Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoComplete="email"
                    />
                </div>

                <Button
                    type="submit"
                    className="w-full bg-purple-600 py-5 text-white hover:bg-purple-700"
                    disabled={isLoading}
                >
                    {isLoading ? "กำลังส่ง..." : "รีเซ็ตรหัสผ่าน"}
                </Button>
            </form>

            {/* Back to Sign In */}
            <p className="text-center text-sm text-muted-foreground">
                <Link
                    href="/auth/signin"
                    className="inline-flex items-center gap-1 font-medium text-purple-500 hover:text-purple-400"
                >
                    <ArrowLeft className="h-4 w-4" />
                    กลับไปหน้าเข้าสู่ระบบ
                </Link>
            </p>
        </div>
    )
}

```

##### 2.8.6 สร้างไฟล์ `app/(auth)/auth/forgot-password/page.tsx`

```tsx
import { Metadata } from "next"
import ForgotPasswordForm from "./ForgotPasswordForm"

export const metadata: Metadata = {
    title: "ลืมรหัสผ่าน",
    description:
        "รีเซ็ตรหัสผ่าน AI Native App — กรอกอีเมลเพื่อรับลิงก์สำหรับตั้งรหัสผ่านใหม่ ระบบจะส่งอีเมลยืนยันให้ภายในไม่กี่วินาที",
    keywords: [
        "ลืมรหัสผ่าน",
        "Forgot Password",
        "รีเซ็ตรหัสผ่าน",
        "Reset Password",
        "AI Native App",
        "Better Auth",
        "กู้คืนบัญชี",
        "Account Recovery",
    ],
}

export default function ForgotPasswordPage() {
    return <ForgotPasswordForm />
}
```


##### 2.8.7 สร้างไฟล์ `app/(auth)/auth/auth-branding.tsx` แสดงข้อมูลฟีเจอร์เด่นของระบบ Authentication ในรูปแบบสไลด์โชว์

```tsx
"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { Bot, Brain, Shield } from "lucide-react"

interface SlideData {
    icon: React.ElementType
    title: string
    description: string
    image: string
}

const slides: SlideData[] = [
    {
        icon: Bot,
        title: "AI Chatbot",
        description:
            "Chatbot อัจฉริยะที่ตอบคำถามจากเอกสารองค์กร รองรับทั้ง Web และ LINE Messaging API",
        image:
            "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&h=1600&fit=crop&q=80",
    },
    {
        icon: Brain,
        title: "RAG Knowledge Base",
        description:
            "สร้างฐานความรู้ AI ด้วย pgVector และ OpenAI Embeddings — ค้นหาข้อมูลจากความหมายได้อย่างแม่นยำ",
        image:
            "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=1600&fit=crop&q=80",
    }, 
    {
        icon: Shield,
        title: "Secure Authentication",
        description:
            "Better Auth พร้อม Social Login, MFA, RBAC — ระบบยืนยันตัวตนที่ปลอดภัยระดับ Enterprise",
        image:
            "https://images.unsplash.com/photo-1590065707046-4fde65275b2e?w=1200&h=1600&fit=crop&q=80",
    },
]

export function AuthBranding() {
    const [activeIndex, setActiveIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % slides.length)
        }, 6000)
        return () => clearInterval(interval)
    }, [])

    const current = slides[activeIndex]
    const Icon = current.icon

    return (
        <div className="relative h-full w-full overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src={current.image}
                    alt={current.title}
                    fill
                    className="object-cover transition-all duration-700"
                    priority
                    sizes="50vw"
                />
                {/* Dark overlay gradient */}
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/50 to-black/30" />
            </div>

            {/* Content */}
            <div className="relative flex h-full flex-col justify-end p-12">
                <div className="space-y-6">
                    {/* Feature Icon + Label */}
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 backdrop-blur-sm">
                            <Icon className="h-5 w-5 text-purple-300" />
                        </div>
                        <span className="text-lg font-light text-purple-300">
                            AI Native App
                        </span>
                    </div>

                    {/* Title */}
                    <h2 className="text-3xl font-bold leading-tight text-white">
                        {current.title}
                    </h2>

                    {/* Description */}
                    <p className="max-w-md text-lg leading-relaxed text-gray-300">
                        &ldquo;{current.description}&rdquo;
                    </p>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-2 pt-2">
                        {["Next.js 16", "Better Auth", "Prisma v7", "pgVector", "OpenAI"].map(
                            (tech) => (
                                <span
                                    key={tech}
                                    className="rounded-full bg-white/10 px-3 py-1 text-sm text-gray-300 backdrop-blur-sm"
                                >
                                    {tech}
                                </span>
                            )
                        )}
                    </div>
                </div>

                {/* Navigation Dots */}
                <div className="mt-8 flex items-center gap-2">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveIndex(index)}
                            className={cn(
                                "h-2 rounded-full transition-all duration-300",
                                activeIndex === index
                                    ? "w-8 bg-white"
                                    : "w-2 bg-gray-500 hover:bg-gray-400"
                            )}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

```

##### 2.8.10 สร้างไฟล์ `app/(auth)/auth/layout.tsx` เพื่อจัดวางหน้า Authentication โดยแบ่งเป็น 2 คอลัมน์ (Form และ Branding)

```tsx
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { AuthBranding } from "@/app/(auth)/auth/auth-branding"

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen">
            {/* Left Side - Form */}
            <div className="relative flex w-full flex-col justify-center px-4 py-12 lg:w-1/2 lg:px-20">
                {/* Back to Home */}
                <Link
                    href="/"
                    className="absolute left-6 top-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                    <ArrowLeft className="h-4 w-4" />
                    กลับหน้าหลัก
                </Link>

                <div className="mx-auto w-full max-w-100">
                    {children}
                </div>
            </div>

            {/* Right Side - Branding */}
            <div className="hidden lg:block lg:w-1/2">
                <AuthBranding />
            </div>
        </div>
    )
}
```

#### 2.9 สร้างหน้า Dashboard สำหรับทดสอบการเข้าสู่ระบบ

##### 2.9.1 สร้างไฟล์ `app/(main)/dashboard/sign-out-button.tsx` สำหรับปุ่ม Sign Out

```tsx
"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"

export function SignOutButton() {
    const router = useRouter()

    return (
        <Button
            variant="ghost"
            size="sm"
            onClick={async () => {
                router.push("/auth/signin")
            }}
            className="gap-2"
        >
            <LogOut className="h-4 w-4" />
            ออกจากระบบ
        </Button>
    )
}
```

##### 2.9.2 สร้างไฟล์ `app/(main)/dashboard/DashboardContent.tsx` สำหรับแสดงข้อมูลผู้ใช้และปุ่ม Sign Out

```tsx
"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Bot, Database, Sparkles } from "lucide-react"
import { SignOutButton } from "./sign-out-button"

export default function DashboardContent() {
    
    // TODO: ใช้ useSession() จาก Better Auth เมื่อเชื่อมต่อ DB แล้ว
    const session = {
        user: {
            name: "John Doe",
            email: "john@example.com",
            role: "admin",
        },
    }

    const stats = [
        {
            title: "สถานะ",
            value: session.user.role === "admin" ? "Admin" : "User",
            icon: Shield,
            description: `Role: ${session.user.role}`,
        },
        {
            title: "Knowledge Docs",
            value: "0",
            icon: Database,
            description: "เอกสารในฐานข้อมูล",
        },
        {
            title: "AI Chats",
            value: "0",
            icon: Bot,
            description: "การสนทนาทั้งหมด",
        },
        {
            title: "สถานะระบบ",
            value: "Active",
            icon: Sparkles,
            description: "ระบบทำงานปกติ",
        },
    ]

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">
                        สวัสดี, {session.user.name} 👋
                    </h2>
                    <p className="text-muted-foreground">
                        ยินดีต้อนรับสู่ AI Native App Dashboard
                    </p>
                </div>
                <div className="flex items-center gap-4">
                    <span className="hidden text-sm text-muted-foreground sm:block">
                        {session.user.email}
                    </span>
                    <SignOutButton />
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {stat.title}
                            </CardTitle>
                            <stat.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground">
                                {stat.description}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Quick Actions */}
            <Card>
                <CardHeader>
                    <CardTitle>Quick Start</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                    <p>
                        เริ่มต้นด้วยการเพิ่มเอกสารใน{" "}
                        <a href="/knowledge" className="text-purple-500 underline">
                            Knowledge Base
                        </a>{" "}
                        หรือทดสอบ{" "}
                        <a href="/chat" className="text-purple-500 underline">
                            AI Chat
                        </a>
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}
```

##### 2.9.3 สร้างไฟล์ `app/(main)/dashboard/page.tsx` สำหรับหน้า Dashboard

```tsx
import { Metadata } from "next"
import DashboardContent from "./DashboardContent"

export const metadata: Metadata = {
    title: "Dashboard",
    description:
        "แดชบอร์ด AI Native App — ศูนย์กลางการจัดการระบบ AI ครบวงจร ดูสถิติการใช้งาน, จัดการ Knowledge Base, AI Chat และตั้งค่าระบบทั้งหมดได้ในที่เดียว",
    keywords: [
        "Dashboard",
        "แดชบอร์ด",
        "AI Native App",
        "ศูนย์กลางการจัดการ",
        "Knowledge Base",
        "AI Chat",
        "สถิติการใช้งาน",
        "ระบบจัดการ AI",
    ],
}

export default function DashboardPage() {
    return <DashboardContent />
}
```

##### 2.9.4 สร้างไฟล์ `app/(main)/layout.tsx` สำหรับจัดวางหน้า Dashboard

```tsx
import { Sparkles } from "lucide-react"
import Link from "next/link"

export default function MainLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
                <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
                    <Link href="/" className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-purple-600" />
                        <span className="text-lg font-bold">AI Native App</span>
                    </Link>
                    <nav className="flex items-center gap-4">
                        <Link
                            href="/dashboard"
                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                            Dashboard
                        </Link>
                    </nav>
                </div>
            </header>

            {/* Main Content */}
            <main className="mx-auto max-w-7xl p-6">{children}</main>
        </div>
    )
}
```

---

## Next.js 16: The AI-Native Developer Masterclass - Day 2

3. [Section 3: รู้จัก Better Auth พื้นฐาน](#section-3-รู้จัก-better-auth-พื้นฐาน)
    - Better Auth คืออะไร? ทำไมเลือกใช้?
    - สถาปัตยกรรมการทำงานของ Better Auth
    - Core Schema (4 ตาราง: User, Session, Account, Verification)
    - Database Adapters & CLI

4. [Section 4: รู้จัก Prisma ORM พื้นฐาน](#section-4-รู้จัก-prisma-orm-พื้นฐาน)
    - ORM คืออะไร? ทำไมต้องใช้?
    - Prisma คืออะไร? องค์ประกอบหลัก
    - เปรียบเทียบ Prisma vs Drizzle ORM
    - Prisma CLI Commands & Workflow

5. [Section 5: Prisma & Neon Setup](#section-5-prisma--neon-setup)
    - การเชื่อมต่อ PostgreSQL บน Neon Serverless
    - การทำ Database Schema สำหรับ Better Auth
    - การ Push Schema และ Prisma Studio

---

### Section 3: รู้จัก Better Auth พื้นฐาน

#### 3.1 Better Auth คืออะไร?

**Better Auth** เป็น Authentication Library สำหรับ TypeScript/JavaScript ที่ออกแบบมาเพื่อเป็นทางเลือกที่ดีกว่า NextAuth.js (Auth.js) โดยเน้นที่:

- 🔒 **ความปลอดภัยสูง** — รองรับ MFA, RBAC, Session Management
- 🚀 **Developer Experience** — API ที่ง่ายและ Type-safe
- 🔌 **Plugin System** — เพิ่มความสามารถด้วย Plugins
- 🗄️ **Database Agnostic** — รองรับได้หลาย Database ผ่าน Adapters
- 📱 **Framework Agnostic** — ใช้กับ Next.js, Nuxt, SvelteKit, Express ฯลฯ

**เปรียบเทียบ Better Auth vs NextAuth.js (Auth.js):**

| คุณสมบัติ | Better Auth | NextAuth.js (Auth.js) |
|-----------|-------------|----------------------|
| **Email/Password** | ✅ Built-in | ⚠️ ต้องใช้ Credentials Provider |
| **Social Login** | ✅ Built-in (30+ providers) | ✅ Built-in |
| **MFA / 2FA** | ✅ Plugin | ❌ ต้องทำเอง |
| **RBAC** | ✅ Plugin | ❌ ต้องทำเอง |
| **Organization / Team** | ✅ Plugin | ❌ |
| **Passkey/WebAuthn** | ✅ Plugin | ⚠️ Experimental |
| **Type Safety** | ✅ End-to-end | ⚠️ บางส่วน |
| **Database Control** | ✅ Full control | ⚠️ จำกัด |
| **Session Strategy** | JWT + Database | JWT หรือ Database |

#### 3.2 สถาปัตยกรรมการทำงาน

```
┌──────────────────────────────────────────────────┐
│                  Client (Browser)                │
│  ┌────────────┐  ┌─────────────┐  ┌───────────┐  │
│  │ Login Form │  │ Social Btn  │  │ useSession│  │
│  └──────┬─────┘  └──────┬──────┘  └─────┬─────┘  │
│         │               │               │        │
│   auth-client.ts    auth-client.ts   auth-client │
└─────────┼───────────────┼───────────────┼────────┘
          │               │               │
    ┌─────▼───────────────▼───────────────▼─────┐
    │          /api/auth/[...all]/route.ts      │
    │          (Better Auth API Handler)        │
    └──────────────────┬────────────────────────┘
                       │
    ┌──────────────────▼────────────────────────┐
    │              lib/auth.ts                  │
    │         (Better Auth Server Config)       │
    │  ┌─────────┐ ┌─────────┐ ┌──────────────┐ │
    │  │Email/PW │ │ Social  │ │   Plugins    │ │
    │  │  Auth   │ │Providers│ │(MFA, RBAC..) │ │
    │  └─────────┘ └─────────┘ └──────────────┘ │
    └──────────────────┬────────────────────────┘
                       │
    ┌──────────────────▼────────────────────────┐
    │          Prisma Adapter                   │
    │            ↓                              │
    │    Neon PostgreSQL Database               │
    │  ┌──────┐ ┌───────┐ ┌───────┐ ┌────────┐  │
    │  │ user │ │session│ │account│ │verify  │  │
    │  └──────┘ └───────┘ └───────┘ └────────┘  │
    └───────────────────────────────────────────┘
```

**การทำงานแบบ Step-by-step:**
1. **ผู้ใช้** กรอกข้อมูลบน Login Form (Client Component)
2. **auth-client.ts** ส่ง request ไปยัง `/api/auth/[...all]`
3. **Better Auth Handler** ตรวจสอบข้อมูลและจัดการ Authentication
4. **Prisma Adapter** อ่าน/เขียนข้อมูลลง PostgreSQL
5. **Session** ถูกสร้างและส่งกลับไปยัง Client

#### 3.3 Better Auth Core Schema

Better Auth ต้องการ **4 ตารางหลัก** ในฐานข้อมูล (อ้างอิงจาก [Better Auth Official Docs](https://www.better-auth.com/docs/concepts/database#core-schema)):

##### ตาราง 1: User

Table Name: `user`

| Field Name | Type | Key | Description |
|------------|------|-----|-------------|
| id | string | 🔑 PK | Unique identifier for each user |
| name | string | | User's chosen display name |
| email | string | | User's email address for communication and login |
| emailVerified | boolean | | Whether the user's email is verified |
| image | string | ? (optional) | User's image url |
| createdAt | Date | | Timestamp of when the user account was created |
| updatedAt | Date | | Timestamp of the last update to the user's information |

##### ตาราง 2: Session

Table Name: `session`

| Field Name | Type | Key | Description |
|------------|------|-----|-------------|
| id | string | 🔑 PK | Unique identifier for each session |
| userId | string | 🔗 FK → user.id | The ID of the user |
| token | string | | The unique session token |
| expiresAt | Date | | The time when the session expires |
| ipAddress | string | ? (optional) | The IP address of the device |
| userAgent | string | ? (optional) | The user agent information of the device |
| createdAt | Date | | Timestamp of when the session was created |
| updatedAt | Date | | Timestamp of when the session was updated |

##### ตาราง 3: Account

Table Name: `account`

| Field Name | Type | Key | Description |
|------------|------|-----|-------------|
| id | string | 🔑 PK | Unique identifier for each account |
| userId | string | 🔗 FK → user.id | The ID of the user |
| accountId | string | | The ID of the account as provided by the SSO or equal to userId |
| providerId | string | | The ID of the provider (e.g. "google", "github", "credential") |
| accessToken | string | ? (optional) | The access token of the account. Returned by the provider |
| refreshToken | string | ? (optional) | The refresh token of the account. Returned by the provider |
| accessTokenExpiresAt | Date | ? (optional) | The time when the access token expires |
| refreshTokenExpiresAt | Date | ? (optional) | The time when the refresh token expires |
| scope | string | ? (optional) | The scope of the account |
| idToken | string | ? (optional) | The ID token returned by the provider |
| password | string | ? (optional) | The hashed password (for credential provider only) |
| createdAt | Date | | Timestamp of when the account was created |
| updatedAt | Date | | Timestamp of when the account was updated |

> **อธิบาย:** ตาราง Account แยกจาก User เพราะ 1 User สามารถมีหลาย Account ได้ เช่น login ด้วย Email/Password (providerId = "credential") และ login ด้วย Google (providerId = "google")

##### ตาราง 4: Verification

Table Name: `verification`

| Field Name | Type | Key | Description |
|------------|------|-----|-------------|
| id | string | 🔑 PK | Unique identifier for each verification |
| identifier | string | | The identifier for the verification request (e.g. email address) |
| value | string | | The value to be verified (e.g. OTP code, token) |
| expiresAt | Date | | The time when the verification request expires |
| createdAt | Date | | Timestamp of when the verification was created |
| updatedAt | Date | | Timestamp of when the verification was updated |

> **อธิบาย:** ตาราง Verification ใช้สำหรับ Email verification, Password reset tokens, OTP codes ต่างๆ

#### 3.4 ER Diagram ของ Core Schema

```
┌──────────────────┐         ┌──────────────────┐
│      user        │         │    session       │
├──────────────────┤         ├──────────────────┤
│ id          (PK) │◄────┐   │ id          (PK) │
│ name             │     │   │ userId      (FK) │──┐
│ email            │     │   │ token            │  │
│ emailVerified    │     │   │ expiresAt        │  │
│ image            │     │   │ ipAddress        │  │
│ createdAt        │     │   │ userAgent        │  │
│ updatedAt        │     │   │ createdAt        │  │
└──────────────────┘     │   │ updatedAt        │  │
       ▲                 │   └──────────────────┘  │
       │                 └─────────────────────────┘
       │
       │           ┌──────────────────┐
       │           │    account       │
       │           ├──────────────────┤
       └───────────│ userId      (FK) │
                   │ id          (PK) │
                   │ accountId        │
                   │ providerId       │   ┌──────────────────┐
                   │ accessToken      │   │  verification    │
                   │ refreshToken     │   ├──────────────────┤
                   │ password         │   │ id          (PK) │
                   │ createdAt        │   │ identifier       │
                   │ updatedAt        │   │ value            │
                   └──────────────────┘   │ expiresAt        │
                                          │ createdAt        │
                                          │ updatedAt        │
                                          └──────────────────┘
```

> **หมายเหตุ:** นี่คือ Core Schema พื้นฐานของ Better Auth เมื่อเพิ่ม Plugin (เช่น Admin Plugin) จะมี field เพิ่มเติม ดูรายละเอียดในหัวข้อ 5.5

**ความสัมพันธ์ระหว่างตาราง:**
- **User → Session** = 1:N (1 User มีได้หลาย Sessions)
- **User → Account** = 1:N (1 User มีได้หลาย Accounts / Providers)
- **Verification** = ไม่มี FK กับ User (ใช้ identifier field แทน)

#### 3.5 Database Adapters ที่ Better Auth รองรับ

Better Auth เชื่อมต่อกับ Database ผ่าน **Adapters** หลายประเภท:

| Adapter | Database |
|---------|----------|
| `prismaAdapter` | PostgreSQL, MySQL, SQLite (ผ่าน Prisma) |
| `drizzleAdapter` | PostgreSQL, MySQL, SQLite (ผ่าน Drizzle ORM) |
| `kyselyAdapter` | PostgreSQL, MySQL, SQLite (ผ่าน Kysely) |
| `mongodbAdapter` | MongoDB |
| Built-in | PostgreSQL, MySQL, SQLite (ใช้ connection string โดยตรง) |

**ตัวอย่างการใช้ Prisma Adapter (ที่เราจะใช้ในคอร์สนี้):**
```typescript
import { betterAuth } from "better-auth"
import { prismaAdapter } from "better-auth/adapters/prisma"
import { prisma } from "./prisma"

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
})
```

#### 3.6 Better Auth CLI

Better Auth มี CLI ช่วยจัดการ Database:

```bash
# Generate schema สำหรับ database adapter ที่ใช้
npx @better-auth/cli generate

# Run database migrations (สร้าง/อัปเดตตาราง)
npx @better-auth/cli migrate
```

> **หมายเหตุ:** ในคอร์สนี้เราจะใช้ **Prisma** จัดการ schema เอง (ผ่าน `prisma db push`) แทนการใช้ Better Auth CLI เพราะเราต้องการ customize schema เพิ่มเติม (เช่น เพิ่ม field `role`)

---

### Section 4: รู้จัก Prisma ORM พื้นฐาน

#### 4.1 ORM คืออะไร?

**ORM (Object-Relational Mapping)** คือเครื่องมือที่เป็นตัวกลางระหว่างโค้ดโปรแกรม (TypeScript/JavaScript) กับ Database (SQL) ช่วยให้เราทำงานกับ Database ด้วยโค้ดแทนการเขียน SQL ตรงๆ

**ไม่ใช้ ORM (เขียน SQL ตรง):**
```sql
SELECT * FROM user WHERE email = 'test@example.com';
INSERT INTO user (name, email) VALUES ('John', 'john@email.com');
```

**ใช้ ORM (เขียนเป็น TypeScript):**
```typescript
// ค้นหา user
const user = await prisma.user.findUnique({
  where: { email: 'test@example.com' }
})

// สร้าง user ใหม่
const newUser = await prisma.user.create({
  data: { name: 'John', email: 'john@email.com' }
})
```

**ข้อดีของการใช้ ORM:**
- ✅ **Type-safe** — IDE ช่วย autocomplete และเช็ค type ให้
- ✅ **ป้องกัน SQL Injection** — ORM จัดการ parameterized queries ให้
- ✅ **เปลี่ยน Database ง่าย** — เปลี่ยนจาก PostgreSQL เป็น MySQL โดยแก้โค้ดน้อย
- ✅ **อ่านง่าย** — โค้ดเป็น TypeScript ไม่ต้องสลับภาษา

#### 4.2 Prisma คืออะไร?

**Prisma** เป็น **Next-generation ORM** สำหรับ TypeScript/JavaScript ที่ได้รับความนิยมมากที่สุดตัวหนึ่ง โดยมีแนวทางที่แตกต่างจาก ORM ดั้งเดิม (เช่น TypeORM, Sequelize) คือใช้ **Schema-first approach** — นิยาม Database ด้วยไฟล์ schema แล้ว generate client อัตโนมัติ

**องค์ประกอบหลักของ Prisma:**

```
┌─────────────────────────────────────────────────┐
│                  Prisma ORM                     │
├─────────────────────────────────────────────────┤
│                                                 │
│  ┌─────────────┐   ┌──────────────┐             │
│  │   Prisma    │   │   Prisma     │             │
│  │   Schema    │─▶│   Client     │             │
│  │ (.prisma)   │   │ (Generated)  │             │
│  └─────────────┘   └──────┬───────┘             │
│                           │                     │
│  ┌─────────────┐   ┌──────▼───────┐             │
│  │   Prisma    │   │   Prisma     │             │
│  │   Studio    │   │   Migrate    │             │
│  │ (GUI Tool)  │   │ (Schema Sync)│             │
│  └─────────────┘   └──────┬───────┘             │
│                           │                     │
│                    ┌──────▼───────┐             │
│                    │  PostgreSQL  │             │
│                    │  MySQL, etc. │             │
│                    └──────────────┘             │
└─────────────────────────────────────────────────┘
```

| องค์ประกอบ | หน้าที่ |
|-----------|--------|
| **Prisma Schema** | ไฟล์ `.prisma` ที่นิยามโครงสร้าง Database (Models, Relations) |
| **Prisma Client** | TypeScript client ที่ถูก generate จาก schema — ใช้ query database |
| **Prisma Migrate** | เครื่องมือจัดการ Migration (สร้าง/เปลี่ยนแปลงตาราง) |
| **Prisma Studio** | GUI สำหรับดูและแก้ไขข้อมูลใน Database ผ่าน Web Browser |

#### 4.3 Prisma Schema ภาพรวม

ไฟล์ `prisma/schema.prisma` คือหัวใจของ Prisma ประกอบด้วย 3 ส่วน:

```prisma
// ─── ส่วนที่ 1: Generator ───
// กำหนดว่าจะ generate อะไร (ปกติคือ Prisma Client)
generator client {
  provider = "prisma-client"
  output   = "../app/generated/prisma"
}

// ─── ส่วนที่ 2: Datasource ───
// กำหนดว่าเชื่อมต่อ Database อะไร
datasource db {
  provider = "postgresql"      // หรือ "mysql", "sqlite"
}

// ─── ส่วนที่ 3: Models ───
// นิยามตาราง (1 model = 1 table)
model User {
  id        String   @id @default(cuid())  // Primary Key
  name      String                          // Required field
  email     String   @unique                // Unique constraint
  image     String?                         // Optional field (? = nullable)
  role      String   @default("user")       // Default value
  createdAt DateTime @default(now())        // Auto timestamp
  updatedAt DateTime @updatedAt             // Auto update timestamp

  posts     Post[]                          // Relation: 1 User มีหลาย Posts

  @@map("user")                             // ตั้งชื่อตารางใน DB เป็น "user"
}

model Post {
  id        String   @id @default(cuid())
  title     String
  content   String?
  userId    String                          // Foreign Key

  user      User     @relation(fields: [userId], references: [id])

  @@map("post")
}
```

**อธิบาย Decorators สำคัญ:**

| Decorator | ความหมาย | ตัวอย่าง |
|-----------|----------|----------|
| `@id` | Primary Key | `id String @id` |
| `@default()` | ค่าเริ่มต้น | `@default(cuid())`, `@default(now())` |
| `@unique` | Unique constraint | `email String @unique` |
| `@updatedAt` | อัปเดตอัตโนมัติเมื่อแก้ไข | `updatedAt DateTime @updatedAt` |
| `@relation()` | กำหนดความสัมพันธ์ | `@relation(fields: [userId], references: [id])` |
| `?` (optional) | Nullable field | `image String?` |
| `@@map()` | เปลี่ยนชื่อตารางใน DB | `@@map("user")` |

#### 4.4 Prisma Client — ตัวอย่าง CRUD

หลังจาก generate Prisma Client แล้ว สามารถใช้งานได้ดังนี้:

```typescript
import { prisma } from "@/lib/prisma"

// ─── CREATE ───
const user = await prisma.user.create({
  data: {
    name: "สมชาย",
    email: "somchai@email.com",
  },
})

// ─── READ (ค้นหา 1 รายการ) ───
const foundUser = await prisma.user.findUnique({
  where: { email: "somchai@email.com" },
})

// ─── READ (ค้นหาหลายรายการ) ───
const allUsers = await prisma.user.findMany({
  where: { role: "admin" },
  orderBy: { createdAt: "desc" },
  take: 10,  // จำกัด 10 รายการ
})

// ─── UPDATE ───
const updated = await prisma.user.update({
  where: { id: "some-id" },
  data: { name: "สมชาย Updated" },
})

// ─── DELETE ───
const deleted = await prisma.user.delete({
  where: { id: "some-id" },
})

// ─── RELATION (ดึงข้อมูลพร้อม relation) ───
const userWithPosts = await prisma.user.findUnique({
  where: { id: "some-id" },
  include: { posts: true },  // รวมข้อมูล posts ด้วย
})
```

> **สังเกต:** ทุก method มี **autocomplete** และ **type checking** ทั้งหมด — ถ้า field ไม่มีใน schema จะไม่สามารถใช้ได้

#### 4.5 เปรียบเทียบ Prisma vs Drizzle ORM

ในโลก TypeScript มี ORM ที่นิยม 2 ตัวหลักคือ **Prisma** และ **Drizzle ORM** มาดูข้อเปรียบเทียบกัน:

| คุณสมบัติ | Prisma | Drizzle ORM |
|-----------|--------|-------------|
| **แนวทาง** | Schema-first (ไฟล์ `.prisma`) | Code-first (TypeScript ล้วน) |
| **Schema Definition** | ภาษา Prisma Schema Language | TypeScript objects |
| **Type Safety** | ✅ Generated types | ✅ Inferred types |
| **Learning Curve** | ง่าย (schema อ่านง่าย) | ปานกลาง (ต้องรู้ SQL) |
| **Query Style** | Object-based API | SQL-like API |
| **Performance** | ดี (ผ่าน Rust engine) | ดีมาก (lightweight, ไม่มี engine) |
| **Bundle Size** | ใหญ่กว่า (~2-5MB engine) | เล็กกว่า (~50KB) |
| **Raw SQL** | รองรับ (`$queryRaw`) | รองรับ (native) |
| **Migrations** | `prisma migrate` (auto) | `drizzle-kit` (auto) |
| **GUI Tool** | Prisma Studio ✅ | Drizzle Studio ✅ |
| **Serverless** | ✅ (ต้องตั้งค่า) | ✅ (เหมาะกว่า — เล็กกว่า) |
| **Community** | ใหญ่กว่า, mature | เติบโตเร็ว, ใหม่กว่า |
| **Better Auth Support** | ✅ `prismaAdapter` | ✅ `drizzleAdapter` |

**ตัวอย่างเปรียบเทียบ Schema:**

**Prisma Schema:**
```prisma
model User {
  id    String @id @default(cuid())
  name  String
  email String @unique
  posts Post[]
}
```

**Drizzle Schema:**
```typescript
import { pgTable, text, timestamp } from "drizzle-orm/pg-core"

export const users = pgTable("user", {
  id: text("id").primaryKey().$defaultFn(() => createId()),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
})
```

**ตัวอย่างเปรียบเทียบ Query:**

**Prisma Query:**
```typescript
const users = await prisma.user.findMany({
  where: { role: "admin" },
  orderBy: { createdAt: "desc" },
})
```

**Drizzle Query:**
```typescript
const users = await db
  .select()
  .from(usersTable)
  .where(eq(usersTable.role, "admin"))
  .orderBy(desc(usersTable.createdAt))
```

> **สรุป:** ทั้ง Prisma และ Drizzle เป็น ORM ที่ดี แต่ในคอร์สนี้เราเลือกใช้ **Prisma** เพราะ:
> 1. **Schema อ่านง่าย** — เหมาะสำหรับผู้เริ่มต้น
> 2. **Prisma Studio** — มี GUI ให้ดูข้อมูล
> 3. **Community ใหญ่** — หาคำตอบง่าย
> 4. **Better Auth** — มี official `prismaAdapter` รองรับ

#### 4.6 Prisma CLI Commands ที่ใช้บ่อย

| คำสั่ง | หน้าที่ |
|--------|--------|
| `npx prisma init` | สร้างไฟล์ `prisma/schema.prisma` และ `.env` |
| `npx prisma generate` | Generate Prisma Client จาก schema |
| `npx prisma db push` | Push schema ไปยัง Database (ไม่สร้าง migration file) |
| `npx prisma migrate dev` | สร้าง migration file + push ไปยัง Database |
| `npx prisma migrate deploy` | Deploy migrations สำหรับ production |
| `npx prisma studio` | เปิด GUI สำหรับดู/แก้ไขข้อมูล |
| `npx prisma validate` | ตรวจสอบ schema ว่าถูกต้องหรือไม่ |
| `npx prisma format` | จัดรูปแบบไฟล์ schema |
| `npx prisma db seed` | รัน seed script เพื่อเพิ่มข้อมูลตัวอย่าง |

**`db push` vs `migrate dev` — ใช้อะไรดี?**

| | `prisma db push` | `prisma migrate dev` |
|---|---|---|
| **สร้าง Migration file** | ❌ ไม่สร้าง | ✅ สร้าง (เก็บประวัติ) |
| **เหมาะกับ** | Prototyping เบื้องต้น | Development & Production |
| **ข้อดี** | เร็ว, ง่าย | มีประวัติการเปลี่ยนแปลง, ย้อนกลับได้ |
| **ข้อเสีย** | ไม่มี migration history, อาจลบข้อมูล | ช้ากว่าเล็กน้อย |
| **ต่อยอด Production** | ❌ ไม่เหมาะ | ✅ ใช้ `migrate deploy` ได้เลย |

> **ในคอร์สนี้:** เราจะใช้ **`prisma migrate dev`** ตั้งแต่เริ่มต้น เพื่อฝึกแนวปฏิบัติที่ถูกต้อง สามารถต่อยอดไปสู่ production ได้ทันทีด้วย `prisma migrate deploy` โดยไม่ต้องปรับเปลี่ยน workflow

---

### Section 5: Prisma & Neon Setup

#### 5.1 เตรียม Database บน Neon

1. สมัครใช้งานที่ https://neon.tech
2. สร้าง Project ใหม่ → เลือก Database เป็น **Postgres**
3. เลือก Region ที่ใกล้ที่สุด (เช่น Singapore)
4. คัดลอก **Connection String** เก็บไว้

#### 5.2 ติดตั้ง Dependencies ที่จำเป็น สำหรับ Prisma
```bash
npm install @prisma/client @prisma/adapter-pg
npm install -D prisma
```

#### 5.3 ตั้งค่า Prisma

**Initialize Prisma (ใช้ Prisma v7 ตามแนวทาง [Prisma Postgres Quickstart](https://www.prisma.io/docs/prisma-orm/quickstart/prisma-postgres)):**
```bash
npx prisma init --output ../app/generated/prisma
```
> **หมายเหตุ:** `--output ../app/generated/prisma` กำหนดให้ Prisma Client ถูก generate ไปที่ `app/generated/prisma/` แทนที่จะอยู่ใน `node_modules/`

**แก้ไขไฟล์ `prisma/schema.prisma`:**

> **สำคัญ (Prisma v7):**
> - `provider = "prisma-client"` (ไม่ใช่ `prisma-client-js` แบบเดิม)
> - `output` กำหนด path ที่ generate client ไป
> - `datasource` ไม่ต้องมี `url` (ใช้ Driver Adapter แทน)

#### 5.4 การตั้งค่า Environment Variables ในไฟล์ `.env`:
```env
# Database (Neon PostgreSQL)
DATABASE_URL="postgresql://neondb_owner:password@ep-xxx-pooler.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
```
**ความรู้เพิ่มเติมเกี่ยวกับ Neon**
การเพิ่มพารามิเตอร์ต่อท้าย Connection String สำหรับ Neon ในสภาพแวดล้อม Serverless มีความหมายที่สำคัญต่อความปลอดภัยและการจัดการทรัพยากร ดังนี้:

**`sslmode=require`**: บังคับให้การเชื่อมต่อฐานข้อมูลต้องใช้ SSL/TLS Encryption เพื่อความปลอดภัย

> **คำแนะนำเพิ่มเติม:** หากแอปพลิเคชันของคุณเริ่มมีผู้ใช้งานเยอะขึ้น แนะนำให้ใช้ Connection Pooling ของ Neon (โดยใช้ URL ที่มีคำว่า -pooler) ซึ่งจะช่วยจัดการเรื่องนี้ให้มีประสิทธิภาพกว่าการจำกัดที่ตัวแปร connection_limit เพียงอย่างเดียว

#### 5.5 สร้าง Prisma Schema ตาม Better Auth Core Schema

```prisma
// Prisma Schema for AI Native App
// Better Auth + PostgreSQL (Neon)

generator client {
  provider = "prisma-client"
  output   = "../app/generated/prisma"
}

datasource db {
  provider = "postgresql"
}

// ==========================================
// Better Auth Core Schema
// ==========================================

model User {
  id            String    @id @default(cuid())
  name          String
  email         String    @unique
  emailVerified Boolean   @default(false)
  image         String?
  role          String    @default("user") // "user" | "admin"
  banned        Boolean?
  banReason     String?
  banExpires    DateTime?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  sessions Session[]
  accounts Account[]

  @@map("user")
}

model Session {
  id              String   @id @default(cuid())
  userId          String
  token           String   @unique
  expiresAt       DateTime
  ipAddress       String?
  userAgent       String?
  impersonatedBy  String?
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("session")
}

model Account {
  id                    String    @id @default(cuid())
  userId                String
  accountId             String
  providerId            String
  accessToken           String?
  refreshToken          String?
  accessTokenExpiresAt  DateTime?
  refreshTokenExpiresAt DateTime?
  scope                 String?
  idToken               String?
  password              String?
  createdAt             DateTime  @default(now())
  updatedAt             DateTime  @updatedAt

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("account")
}

model Verification {
  id         String    @id @default(cuid())
  identifier String
  value      String
  expiresAt  DateTime
  createdAt  DateTime? @default(now())
  updatedAt  DateTime? @updatedAt

  @@map("verification")
}
```

> **จุดสังเกตุ Prisma v7:**
> - `banned`, `banReason`, `banExpires` คือ field ที่ Better Auth admin plugin ต้องการในตาราง **User** สำหรับฟีเจอร์ Ban/Unban
> - `impersonatedBy` คือ field ที่ Better Auth admin plugin ต้องการในตาราง **Session** สำหรับฟีเจอร์ **Impersonate User** — เก็บ ID ของ admin ที่กำลัง impersonate อยู่
> - `datasource` ไม่มี `url` เพราะใช้ Driver Adapter (`@prisma/adapter-pg`) ในการเชื่อมต่อแทน

#### 5.5.1 ER Diagram ของ Schema ทั้งหมด (Core + Admin Plugin)

เมื่อรวม field จาก Admin Plugin เข้ากับ Core Schema แล้ว จะได้ ER Diagram ดังนี้:

```
┌─────────────────────────┐         ┌─────────────────────────┐
│          user           │         │        session          │
├─────────────────────────┤         ├─────────────────────────┤
│ id               (PK)   │◄────┐   │ id               (PK)   │
│ name                    │     │   │ userId           (FK)   │──┐
│ email                   │     │   │ token                   │  │
│ emailVerified           │     │   │ expiresAt               │  │
│ image                   │     │   │ ipAddress               │  │
│ role           ★       │     │   │ userAgent               │  │
│ banned         ★       │     │   │ impersonatedBy  ★      │  │
│ banReason      ★       │     │   │ createdAt               │  │
│ banExpires     ★       │     │   │ updatedAt               │  │
│ createdAt               │     │   └─────────────────────────┘ │
│ updatedAt               │     │                               │
└─────────────────────────┘     └───────────────────────────────┘
       ▲
       │
       │           ┌─────────────────────────┐
       │           │        account          │
       │           ├─────────────────────────┤
       └───────────│ userId           (FK)   │
                   │ id               (PK)   │
                   │ accountId               │
                   │ providerId              │   ┌─────────────────────────┐
                   │ accessToken             │   │      verification       │
                   │ refreshToken            │   ├─────────────────────────┤
                   │ accessTokenExpiresAt    │   │ id               (PK)   │
                   │ refreshTokenExpiresAt   │   │ identifier              │
                   │ scope                   │   │ value                   │
                   │ idToken                 │   │ expiresAt               │
                   │ password                │   │ createdAt               │
                   │ createdAt               │   │ updatedAt               │
                   │ updatedAt               │   └─────────────────────────┘
                   └─────────────────────────┘
```

> **★ = field ที่เพิ่มมาจาก Admin Plugin** ไม่อยู่ใน Core Schema ดั้งเดิม
> - **User**: `role`, `banned`, `banReason`, `banExpires` — สำหรับจัดการ Role-based Access Control และ Ban/Unban
> - **Session**: `impersonatedBy` — สำหรับ Impersonate User (admin สร้าง session สวมรอยเป็น user อื่นเพื่อ debug/support ได้ โดย session จะหมดอายุใน 1 ชั่วโมง)

#### 5.6 Migrate Schema ไปยัง Database

**สร้าง Migration ครั้งแรก:**
```bash
npx prisma migrate dev --name init
```

> **อธิบายคำสั่ง:**
> - `migrate dev` — สร้าง migration file + apply ไปยัง database + generate Prisma Client
> - `--name init` — ตั้งชื่อ migration ว่า "init" (ตั้งชื่อตามการเปลี่ยนแปลงที่ทำ)

ผลลัพธ์ที่ได้:
```
Applying migration `20260227_init`

The following migration(s) have been created and applied:

migrations/
  └─ 20260227070000_init/
    └─ migration.sql

✔ Generated Prisma Client to ./node_modules/@prisma/client
```

**โครงสร้างไฟล์ Migration ที่ถูกสร้าง:**
```
prisma/
├── schema.prisma
└── migrations/
    ├── 20260227070000_init/
    │   └── migration.sql      ← SQL จริงที่ถูก apply
    └── migration_lock.toml    ← ล็อค database provider
```

**ดู SQL ที่ถูกสร้าง** (ไฟล์ `migration.sql`):
```sql
-- CreateTable
CREATE TABLE "user" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "emailVerified" BOOLEAN NOT NULL DEFAULT false,
    "image" TEXT,
    "role" TEXT NOT NULL DEFAULT 'user',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "user_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "session" ( ... );
CREATE TABLE "account" ( ... );
CREATE TABLE "verification" ( ... );

-- CreateIndex
CREATE UNIQUE INDEX "user_email_key" ON "user"("email");
CREATE UNIQUE INDEX "session_token_key" ON "session"("token");
```

> **สำคัญ:** ไฟล์ migration เหล่านี้ควร **commit เข้า Git** ด้วย เพราะเป็นประวัติการเปลี่ยนแปลง database

**เปิด Prisma Studio เพื่อดูข้อมูลใน Database:**
```bash
npx prisma studio
```
เข้าถึงได้ที่ http://localhost:5555

**การ Generate Prisma Client ใหม่หลังจากแก้ไข schema:**
```bash
npx prisma generate
```
> **หมายเหตุ:** `prisma generate` จะสร้าง Prisma Client ใหม่ตาม schema ที่แก้ไข แต่จะไม่ apply การเปลี่ยนแปลงไปยัง database — ต้องใช้ `prisma migrate dev` เพื่อสร้าง migration และ apply ไปยัง database ด้วย

#### 5.7 สร้าง Prisma Client Instance (ใช้ Driver Adapter)

สร้างไฟล์ `lib/prisma.ts`:

> **Prisma v7** ใช้ **Driver Adapter** แทนการใส่ `url` ใน datasource — เชื่อมต่อ database ผ่าน `@prisma/adapter-pg` โดยตรง

```typescript
import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "@/app/generated/prisma/client"

const connectionString = `${process.env.DATABASE_URL}`

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined
}

const adapter = new PrismaPg({ connectionString })

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter })

if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prisma
}
```

> **อธิบายความแตกต่างจาก Prisma v6:**
> - `PrismaClient` import จาก `@/app/generated/prisma/client` (ไม่ใช่ `@prisma/client`)
> - ใช้ `PrismaPg` adapter เพื่อเชื่อมต่อ PostgreSQL
> - `PrismaClient({ adapter })` ส่ง adapter เข้าไปแทนการใส่ URL ตรง
> - Singleton pattern ป้องกันการสร้าง PrismaClient หลายตัวในโหมด development (hot reload)

#### 5.8 Migration Workflow — เมื่อต้องแก้ไข Schema

เมื่อต้องการเพิ่ม/แก้ไข/ลบ field หรือ model ให้ทำตามขั้นตอนนี้:

```
1. แก้ไข prisma/schema.prisma
         │
         ▼
2. npx prisma migrate dev --name <ชื่อการเปลี่ยนแปลง>
         │
         ▼
3. ตรวจสอบ migration.sql ที่สร้างขึ้น
         │
         ▼
4. git add & commit (เก็บ migration files)
```

**ตัวอย่างเมื่อเพิ่ม field ใหม่:**

```prisma
// แก้ไข schema — เพิ่ม field "phone"
model User {
  id            String    @id @default(cuid())
  name          String
  email         String    @unique
  phone         String?                  // ← เพิ่มใหม่!
  emailVerified Boolean   @default(false)
  // ... fields อื่นๆ
}
```

จากนั้นรัน:
```bash
npx prisma migrate dev --name add_phone_to_user
```

Prisma จะสร้าง migration file ใหม่:
```sql
-- AlterTable
ALTER TABLE "user" ADD COLUMN "phone" TEXT;
```

> **ข้อดี:** ไม่มีข้อมูลหาย! เพราะเป็น `ALTER TABLE` ไม่ใช่ `DROP TABLE` + `CREATE TABLE`

#### 5.9 ⚠️ Migration Best Practices สำหรับ Production

##### ปัญหา: ข้อมูลหายเมื่อ Migrate

ในช่วง development ถ้า migration ถูก reset (เช่น ใช้ `prisma migrate reset`) ข้อมูลทั้งหมดจะถูกลบ ซึ่งตอน dev ไม่เป็นไร แต่ใน **production ต้องระวังมาก**

**สถานการณ์ที่ข้อมูลอาจหาย:**

| สถานการณ์ | ข้อมูลหาย? | วิธีป้องกัน |
|-----------|:---------:|------------|
| เพิ่ม field ใหม่ (optional) | ❌ ปลอดภัย | ใช้ `String?` (nullable) |
| เพิ่ม field ใหม่ (required) | ⚠️ อาจ error | ต้องมี `@default()` หรือ ทำ 2 ขั้นตอน |
| ลบ field | ⚠️ ข้อมูลใน field นั้นหาย | Backup ก่อน, ลบทีหลัง |
| เปลี่ยนชื่อ field | ⚠️ เหมือนลบ+เพิ่มใหม่ | ใช้ `@map()` แทน |
| เปลี่ยน type ของ field | ⚠️ อาจ error | Migrate ทีละขั้น |
| ลบ model (table) ทั้งตาราง | ❌ ข้อมูลหาย! | Backup + ยืนยันก่อนลบ |
| `prisma migrate reset` | ❌ ข้อมูลหาย! | ❌ ห้ามใช้ใน production |
| `prisma db push` (force) | ❌ ข้อมูลอาจหาย! | ❌ ห้ามใช้ใน production |

##### กฎ 5 ข้อสำหรับ Production Migration

**กฎ 1: Backup ก่อน Migrate เสมอ**
```bash
# สำหรับ Neon — ใช้ Branching (ดีที่สุด)
# Neon จะสร้าง copy ของ database ใหม่ให้ทดสอบ migration ก่อน

# สำหรับ PostgreSQL ทั่วไป — ใช้ pg_dump
pg_dump -h <host> -U <user> -d <dbname> > backup_before_migrate.sql
```

**กฎ 2: เพิ่ม field ใหม่ที่เป็น required ต้องทำ 2 ขั้นตอน**
```
❌ ผิด: เพิ่ม field ที่เป็น required โดยไม่มี default
   → Error: column cannot be null for existing rows

✅ ถูก: ทำ 2 ขั้นตอน
   1. เพิ่ม field เป็น optional ก่อน (String?)
   2. เขียน script อัปเดตข้อมูลเดิม
   3. เปลี่ยน field เป็น required (String)
```

**ตัวอย่างขั้นตอนที่ 1 — เพิ่มเป็น optional:**
```prisma
model User {
  // ...
  phone String?   // ← optional ก่อน
}
```
```bash
npx prisma migrate dev --name add_phone_optional
```

**ตัวอย่างขั้นตอนที่ 2 — อัปเดตข้อมูลเดิม:**
```typescript
// scripts/backfill-phone.ts
import { prisma } from "../lib/prisma"

async function main() {
  await prisma.user.updateMany({
    where: { phone: null },
    data: { phone: "N/A" },  // ใส่ค่า default ให้ข้อมูลเดิม
  })
  console.log("Backfill completed!")
}

main()
```

**ตัวอย่างขั้นตอนที่ 3 — เปลี่ยนเป็น required:**
```prisma
model User {
  // ...
  phone String    // ← required แล้ว (ลบ ? ออก)
}
```
```bash
npx prisma migrate dev --name make_phone_required
```

**กฎ 3: เปลี่ยนชื่อ field — 2 วิธีที่ปลอดภัย**

> **⚠️ สำคัญ:** Prisma ปัจจุบัน**ยังไม่ฉลาดพอ**ที่จะรู้ว่าคุณต้องการ "เปลี่ยนชื่อ" field — มันจะเข้าใจว่าคุณ **"ลบอันเก่าทิ้งแล้วสร้างอันใหม่"** เสมอ ซึ่งจะทำให้ข้อมูลหาย!

```prisma
// ❌ อันตราย: เปลี่ยนชื่อ field ตรงๆ → ข้อมูลหาย!
// เดิม: name String
// ใหม่: fullName String  ← Prisma จะ DROP name + CREATE fullName
```

---

**วิธีที่ 1: ใช้ `@map()` — เปลี่ยนชื่อเฉพาะใน TypeScript (แนะนำ ถ้าทำได้)**

ถ้าไม่จำเป็นต้องเปลี่ยนชื่อ column ใน Database จริงๆ ให้ใช้ `@map()` จะง่ายและปลอดภัยที่สุด:

```prisma
model User {
  fullName String @map("name")  // TypeScript ใช้ fullName, DB ยังเป็น column "name"
}
```
> **ผลลัพธ์:** ในโค้ด TypeScript คุณใช้ `user.fullName` แต่ใน Database ชื่อ column ยังเป็น `name` เหมือนเดิม — ข้อมูลไม่หาย, ไม่ต้อง migrate

---

**วิธีที่ 2: Manual Migration — เปลี่ยนชื่อ Column ใน Database จริงๆ**

ถ้าคุณต้องการเปลี่ยนชื่อ column ใน Database จริงๆ (เช่น จาก `name` เป็น `fullName`) โดยที่ข้อมูลไม่หาย คุณต้องทำ **Manual Migration** (แก้ไขไฟล์ Migration ด้วยมือ):

**ขั้นตอนที่ 1: แก้ไข Schema**
```prisma
// schema.prisma — เปลี่ยนชื่อ field ตรงๆ (ไม่ต้องมี @map)
model User {
  fullName String    // ← เปลี่ยนจาก name เป็น fullName
  // ... fields อื่นๆ
}
```

**ขั้นตอนที่ 2: สร้าง Migration แบบ Draft (ยังไม่รันจริง)**
```bash
# ใช้ --create-only เพื่อสร้างไฟล์ SQL มาให้เราแก้ก่อน
npx prisma migrate dev --create-only --name rename_name_to_fullname
```
> **`--create-only`** = สร้างไฟล์ migration.sql แต่**ยังไม่ apply** ลง database ให้เราตรวจสอบและแก้ไขก่อน

**ขั้นตอนที่ 3: แก้ไขไฟล์ SQL**

เปิดไฟล์ `prisma/migrations/2026xxxx_rename_name_to_fullname/migration.sql`

```sql
/* ❌ SQL ที่ Prisma สร้างมาเอง (อันตราย! ข้อมูลจะหาย) */
ALTER TABLE "user" DROP COLUMN "name";
ALTER TABLE "user" ADD COLUMN "fullName" TEXT NOT NULL;
```

ให้**ลบ**บรรทัดด้านบนทิ้ง แล้ว**เขียนคำสั่ง RENAME แทน**:

```sql
/* ✅ แก้เป็นแบบนี้ — สำหรับ PostgreSQL */
ALTER TABLE "user" RENAME COLUMN "name" TO "fullName";
```

```sql
/* ✅ แก้เป็นแบบนี้ — สำหรับ MySQL */
ALTER TABLE `user` CHANGE `name` `fullName` VARCHAR(191) NOT NULL;
```

**ขั้นตอนที่ 4: สั่งรัน Migration**
```bash
# Apply migration ที่แก้ไขแล้ว
npx prisma migrate dev
```

> **ผลลัพธ์:** Column ใน Database เปลี่ยนชื่อจาก `name` เป็น `fullName` จริงๆ และข้อมูลเก่ายังอยู่ครบ!

**สรุปเปรียบเทียบ 2 วิธี:**

| | วิธีที่ 1: `@map()` | วิธีที่ 2: Manual Migration |
|---|---|---|
| **ชื่อ Column ใน DB** | ไม่เปลี่ยน (ยังเป็น `name`) | เปลี่ยนจริง (เป็น `fullName`) |
| **ชื่อใน TypeScript** | เปลี่ยน (เป็น `fullName`) | เปลี่ยน (เป็น `fullName`) |
| **ความยาก** | ง่ายมาก | ปานกลาง (ต้องแก้ SQL) |
| **ความเสี่ยง** | ไม่มี | ต่ำ (ถ้าแก้ SQL ถูกต้อง) |
| **เมื่อไหร่ใช้** | ต้องการแค่เปลี่ยนชื่อใน code | ต้องการ column ชื่อใหม่จริงๆ |

**กฎ 4: Deploy ใน Production ใช้ `migrate deploy`**
```bash
# ❌ ห้ามใช้ใน production
npx prisma migrate dev       # interactive, อาจ reset ข้อมูล
npx prisma migrate reset     # ลบข้อมูลทั้งหมด!
npx prisma db push           # ไม่มี migration history

# ✅ ใช้ใน production
npx prisma migrate deploy    # apply migrations ที่ยังไม่ได้ apply
```

**กฎ 5: ใช้ Neon Branching สำหรับทดสอบ Migration**

Neon มีฟีเจอร์ **Database Branching** ที่เหมาะกับการทดสอบ migration:

```
┌──────────────────────────────────────────────┐
│              Neon Branching                  │
│                                              │
│   main (production)                          │
│   ─────────────────────────────────          │
│         │                                    │
│         ├── dev/feature-x  ← ทดสอบ migration │
│         │   (copy ของ main)                  │
│         │                                    │
│         └── dev/feature-y  ← ทดสอบ migration │
│             (copy ของ main)                  │
│                                              │
│   ✅ ถ้า migration ผ่าน → merge เข้า main        │
│   ❌ ถ้า migration พัง → ลบ branch ทิ้ง          │
└──────────────────────────────────────────────┘
```

**วิธีใช้:**
1. สร้าง branch ใหม่ใน Neon Console
2. ใช้ connection string ของ branch ใน `.env`
3. รัน `prisma migrate dev` ทดสอบ
4. ถ้าโอเค → apply migration เข้า main branch

##### สรุป Production Migration Workflow

```
┌──────────────────────────────────────────────────────────┐
│               Production Migration Workflow              │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  1. 🔀 สร้าง Neon Branch (หรือ backup database)            │
│         │                                                │
│  2. ✏️  แก้ไข prisma/schema.prisma                       │
│         │                                                │
│  3. 🧪 npx prisma migrate dev --name <ชื่อ>               │
│         │  (ทดสอบบน dev branch)                         │
│         │                                                │
│  4. 👀 ตรวจสอบ migration.sql ที่สร้าง                       │
│         │  (ดูว่ามี DROP หรือ destructive operation ไหม)     │
│         │                                                │
│  5. 📦 git add + commit migration files                  │
│         │                                                │
│  6. 🚀 npx prisma migrate deploy                         │
│         │  (apply บน production)                         │
│         │                                                │
│  7. ✅ ตรวจสอบว่าระบบทำงานปกติ                            │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

> **Tips:** ก่อน deploy migration ใน production ให้เปิดดูไฟล์ `migration.sql` ทุกครั้ง ถ้าเห็นคำสั่ง `DROP` ต้องระวังเป็นพิเศษ!

---
## Next.js 16: The AI-Native Developer Masterclass - Day 3

6. [Section 6: Basic Next.js RestAPI](#section-6-basic-nextjs-restapi)
    - พื้นฐาน REST API ใน Next.js 16 — Route Handlers
    - การสร้าง API Routes
    - การใช้ Route Handlers กับ Prisma Client

7. [Section 7: Better Auth Integration](#section-7-better-auth-integration)
    - ติดตั้งและตั้งค่า Better Auth (Server-side & Client-side)
    - อัพเดทหน้า Register และ Login UI เรียกใช้ Better Auth
    - การตรวจสอบ Session ใน Server Component

---

### การเลือกใช้ระหว่าง pnpm หรือ Bun runtime

ในปี 2026 การเลือกใช้ระหว่าง pnpm หรือ Bun runtime สำหรับ Next.js ขึ้นอยู่กับว่าคุณให้ความสำคัญกับ "ความเสถียรระดับโปรดักชัน" หรือ "ความเร็วในการพัฒนา" เป็นหลักครับ โดยสรุปข้อแนะนำได้ดังนี้:

### 1. เลือก pnpm หากต้องการ "ความเสถียรและความถูกต้อง"

pnpm ยังคงเป็นมาตรฐานอุตสาหกรรมสำหรับโปรเจกต์ขนาดใหญ่และ Monorepo ในปี 2026 

- **ความถูกต้องของ Dependency:** มีระบบจัดการที่เข้มงวด ป้องกันปัญหา "Phantom Dependencies" (การเรียกใช้ package ที่ไม่ได้ประกาศไว้) ซึ่งช่วยให้โปรเจกต์ระยะยาวปลอดภัยกว่า
- **ประหยัดพื้นที่ดิสก์:** ใช้ระบบ Content-addressable storage เพื่อเก็บไฟล์ package ไว้ที่เดียวทั่วทั้งเครื่อง

### 2. เลือก Bun Runtime หากต้องการ "ความเร็วและ DX ที่ยอดเยี่ยม"

Bun ได้กลายเป็นเครื่องมือแบบ All-in-one ที่รวม Runtime, Package Manager และ Test Runner ไว้ด้วยกัน

- **ความเร็วระดับจัดเต็ม:** ติดตั้ง package เร็วกว่า pnpm ประมาณ 4 เท่า และเร็วกว่า npm ถึง 7 เท่า รวมถึงช่วยให้ next dev เริ่มต้นทำงาน (Cold Start) ได้เร็วกว่า Node.js อย่างมาก
- **ลดความซับซ้อน:** รองรับ TypeScript และ JSX ได้ในตัวโดยไม่ต้องตั้งค่า Transpiler เพิ่มเติม
- **ประสิทธิภาพ:** ใช้หน่วยความจำ (RAM) น้อยกว่า Node.js ประมาณ 30-40% ซึ่งช่วยลดค่าใช้จ่ายในระบบ Cloud หรือ Serverless ได้

ตารางเปรียบเทียบการตัดสินใจ
| หัวข้อ  | pnpm (Node.js) | Bun Runtime |
|---------|----------------|-------------|
| เหมาะสำหรับ | Enterprise, Large Monorepos | Greenfield Projects, Startups, Personal Apps |
| จุดเด่น | ความถูกต้อง (Correctness), เสถียรสูง | ความเร็ว (Speed), All-in-one Tooling |
| การรองรับ | เข้ากันได้กับทุก Library | ดีมาก แต่อาจมีบาง Library เฉพาะทางที่ไม่รองรับ |
| Deployment | รองรับทุก Platform (Vercel, AWS, etc.) | รองรับวงกว้าง (Vercel, Netlify) |

**คำแนะนำเพิ่มเติม:** หากคุณยังลังเล คุณสามารถใช้ Bun เป็นเพียง Package Manager (ใช้ bun install) เพื่อเอาความเร็วในการติดตั้ง แต่ยังรันแอปบน Node.js เพื่อรักษาความเสถียรในฝั่ง Runtime ได้ ซึ่งเป็นทางเลือกที่ได้รับความนิยมสูงเพราะความเสี่ยงต่ำแต่ได้ผลลัพธ์เร็วขึ้นชัดเจน

สำหรับโปรเจ็กต์ AI Chatbot ที่ใช้ Stack ทันสมัยอย่าง Next.js 16, Prisma 7 และ pgVector ผมแนะนำให้ใช้ pnpm เป็นทางเลือกที่สมดุลที่สุดครับ แต่มีเหตุผลที่คุณอาจจะขยับไปใช้ Bun ได้เช่นกัน

### 1. ทำไม pnpm ถึงเหมาะกับโปรเจ็กต์นี้ที่สุด?

- **Prisma 7 & Next.js 16 Compatibility:** ทั้ง Prisma และ Next.js มีการทำงานร่วมกับ Node.js runtime ที่เสถียรมาก pnpm ช่วยให้การจัดการ node_modules สะอาดและลดปัญหาเรื่อง Version conflict ของ Type definitions ใน AI SDK ต่างๆ ได้ดีกว่า npm

- **ความเร็วที่ไว้ใจได้:** pnpm ติดตั้ง package เร็วใกล้เคียงกับ Bun แต่ให้ความมั่นใจเรื่อง "ความถูกต้อง" ของ dependency (Strict mode) ซึ่งสำคัญมากเมื่อคุณมี library หลายตัวที่ทำงานร่วมกัน เช่น better-auth, openai, และ prisma

- **ความปลอดภัยของ Monorepo:** หากในอนาคตคุณขยายโปรเจ็กต์ไปทำ Worker แยกสำหรับประมวลผล Vector, pnpm จัดการโครงสร้างแบบ Monorepo ได้ดีที่สุด

### 2. เมื่อไหร่ที่ควรเลือก Bun?
- **เน้นความเร็วในการพัฒนา (DX):** ถ้าคุณหงุดหงิดกับการรอ next dev หรือ prisma generate นานๆ Bun จะช่วยให้ทุกอย่างเร็วขึ้นอย่างเห็นได้ชัด
- **ไฟล์ขนาดใหญ่ (pdf-parse / csv-parse):** ใน package.json ของคุณมีการประมวลผลไฟล์ (PDF, CSV) หากคุณรันบน Bun Runtime โดยตรง มันจะประมวลผล I/O เหล่านี้ได้เร็วกว่า Node.js
- **ข้อควรระวัง:** Prisma V.7 รองรับ Bun ได้ดีขึ้นมากแล้ว แต่คุณควรทดสอบเรื่อง Connection Pooling กับ PostgreSQL/pgVector ให้ดี เพราะบางครั้ง Bun’s HTTP stack อาจมีพฤติกรรมต่างจาก Node.js เล็กน้อยในระดับ Low-level

### 3. ส่วน npm?
- **ไม่แนะนำ:** สำหรับปี 2026 และโปรเจ็กต์ AI ที่ต้องการความคล่องตัวสูง npm เริ่มช้าเกินไปและจัดการพื้นที่ดิสก์ได้ไม่ดีเท่าสองตัวบน

### สรุปคำแนะนำ:
- **ถ้าเน้นความชัวร์ (Production Ready):** ใช้ pnpm (รันบน Node.js)
- **ถ้าเน้นความเร็วสะใจและลองเทคโนโลยีใหม่:** ใช้ Bun (รันทั้ง Runtime และ Package Manager)
- **ทางสายกลาง:** ใช้ Bun สำหรับการติดตั้ง package (bun install) เพื่อความเร็ว แต่รันโปรเจ็กต์ด้วย Node.js เพื่อความเสถียรของ Prisma และ Next.js ครับ

### ขั้นตอนการย้ายจาก npm ไป pnpm ทำได้ง่ายๆ ดังนี้
#### 1. เตรียมเครื่อง Development
ติดตั้ง pnpm ในเครื่องที่คุณใช้เขียนโค้ดก่อน:
```bash
npm install -g pnpm
```
#### 2. แปลงไฟล์ Lockfile (หัวใจสำคัญ)
แทนที่จะลบแล้วลงใหม่เฉยๆ ให้ใช้คำสั่ง import เพื่อรักษาเวอร์ชันของ library เดิมที่เคย Test แล้วว่าเวิร์ก:
```bash
pnpm import
```
> คำสั่งนี้จะอ่าน package-lock.json แล้วสร้าง pnpm-lock.yaml ให้คุณโดยอัตโนมัติ

#### 3. Cleanup ของเก่า
ลบไฟล์และโฟลเดอร์ที่ไม่จำเป็นออก:
```bash
rm -rf node_modules package-lock.json
```

#### 4. ติดตั้งใหม่ด้วย pnpm
เพื่อให้แน่ใจว่าทุกอย่างถูกต้องและ Prisma Generate ทำงานครบถ้วน:
```bash
pnpm install
pnpm prisma generate
# หรือ
pnpx prisma generate
```

#### 5. ทดสอบรันแอปด้วย:
```bash
pnpm dev
```

### Section 6: Basic Next.js RestAPI

ก่อนที่จะเชื่อมต่อ Better Auth มาทำความเข้าใจพื้นฐาน REST API ใน Next.js 16 กันก่อน

#### 6.1 Route Handlers คืออะไร?

Next.js App Router ใช้ **Route Handlers** สำหรับสร้าง API โดยสร้างไฟล์ `route.ts` ภายในโฟลเดอร์ `app/api/`

```
app/
├── api/
│   ├── hello/
│   │   └── route.ts          ← GET /api/hello
│   ├── users/
│   │   └── route.ts          ← GET, POST /api/users
│   └── users/[id]/
│       └── route.ts          ← GET, PUT, DELETE /api/users/:id
```

#### 6.2 HTTP Methods

Route Handler รองรับ HTTP Methods ต่อไปนี้:

| Method | หน้าที่ | ตัวอย่างการใช้งาน |
|--------|---------|------------------|
| `GET` | ดึงข้อมูล | แสดงรายการสินค้า, ข้อมูล user |
| `POST` | สร้างข้อมูลใหม่ | สมัครสมาชิก, เพิ่มสินค้า |
| `PUT` | อัพเดตทั้งหมด | แก้ไขข้อมูลทั้ง record |
| `PATCH` | อัพเดตบางส่วน | แก้ไขเฉพาะ field |
| `DELETE` | ลบข้อมูล | ลบสินค้า, ยกเลิกบัญชี |

#### 6.3 ตัวอย่าง: GET API

สร้างไฟล์ `app/api/hello/route.ts`:

```typescript
import { NextResponse } from "next/server"

export async function GET() {
    return NextResponse.json({
        message: "Hello from Next.js API!",
        timestamp: new Date().toISOString(),
    })
}
```

**ทดสอบ:** เปิด browser แล้วไปที่ http://localhost:3000/api/hello

#### 6.4 ตัวอย่าง: POST API พร้อม Request Body

```typescript
// app/api/users/route.ts
import { NextRequest, NextResponse } from "next/server"

// GET /api/users
export async function GET() {
    // ตัวอย่าง: ดึงข้อมูลจาก Prisma
    // const users = await prisma.user.findMany()
    return NextResponse.json({
        users: [
            { id: 1, name: "John", email: "john@example.com" },
            { id: 2, name: "Jane", email: "jane@example.com" },
        ],
    })
}

// POST /api/users
export async function POST(request: NextRequest) {
    const body = await request.json()
    const { name, email } = body

    if (!name || !email) {
        return NextResponse.json(
            { error: "Name and email are required" },
            { status: 400 }
        )
    }

    // ตัวอย่าง: สร้าง user ใน Prisma
    // const user = await prisma.user.create({ data: { name, email } })
    return NextResponse.json(
        { message: "User created", user: { name, email } },
        { status: 201 }
    )
}
```
> ทดสอบด้วย Postman หรือ `curl`:
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com"}'
```

#### 6.5 Dynamic Route Parameters

```typescript
// app/api/users/[id]/route.ts
import { NextRequest, NextResponse } from "next/server"

// GET /api/users/:id
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params

    // ตัวอย่าง: ดึง user จาก Prisma
    // const user = await prisma.user.findUnique({ where: { id } })
    return NextResponse.json({
        user: { id, name: "John Doe", email: "john@example.com" },
    })
}

// DELETE /api/users/:id
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params

    // ตัวอย่าง: ลบ user ใน Prisma
    // await prisma.user.delete({ where: { id } })
    return NextResponse.json({ message: `User ${id} deleted` })
}
```

> **สำคัญ (Next.js 16):** `params` เป็น `Promise` ต้องใช้ `await` คำสั่ง `await params` ก่อนเข้าถึงค่า (`const { id } = await params`)

#### 6.6 Query Parameters & Headers

```typescript
// ตัวอย่างการอ่าน Query Parameters
// GET /api/users?page=1&limit=10
export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams
    const page = searchParams.get("page") || "1"
    const limit = searchParams.get("limit") || "10"

    return NextResponse.json({
        page: parseInt(page),
        limit: parseInt(limit),
        data: [],
    })
}
```

#### 6.7 Catch-all Routes

Route Handler พิเศษที่จับทุก path ที่ขึ้นต้นด้วย prefix ที่กำหนด:

```typescript
// app/api/auth/[...all]/route.ts
// จับทุก request: /api/auth/signin, /api/auth/callback/google, etc.
import { auth } from "@/lib/auth"
import { toNextJsHandler } from "better-auth/next-js"

export const { POST, GET } = toNextJsHandler(auth)
```

> **นี่คือ pattern ที่ Better Auth ใช้!** ไฟล์ `[...all]/route.ts` จะรับ request ทั้งหมดที่เริ่มต้นด้วย `/api/auth/` และส่งต่อให้ Better Auth จัดการ

#### 6.8 ทดสอบ API ด้วย Postman

ใช้ Postman ทดสอบ API ที่สร้าง:

| Method | URL | Body (JSON) | Expected Status |
|--------|-----|------------|----------------|
| GET | `http://localhost:3000/api/hello` | - | 200 |
| GET | `http://localhost:3000/api/users` | - | 200 |
| POST | `http://localhost:3000/api/users` | `{"name":"John","email":"john@example.com"}` | 201 |
| GET | `http://localhost:3000/api/users/1` | - | 200 |
| DELETE | `http://localhost:3000/api/users/1` | - | 200 |

> **Tips:** สามารถใช้ `curl` ใน terminal แทน Postman ได้:
> ```bash
> curl -X POST http://localhost:3000/api/users \
>   -H "Content-Type: application/json" \
>   -d '{"name":"John","email":"john@example.com"}'
> ```
---

### Section 7: Better Auth Integration

#### 7.1 ติดตั้ง Dependencies ที่จำเป็น สำหรับ Better Auth
```bash
pnpm install better-auth
# หรือระบุเวอร์ชัน
pnpm install better-auth@^1.5.5
```

#### 7.2 ตั้งค่า Better Auth ฝั่ง Server 
สร้างไฟล์ `lib/auth.ts`:

```typescript
import { betterAuth } from "better-auth"
import { prismaAdapter } from "better-auth/adapters/prisma"
import { admin } from "better-auth/plugins"
import { prisma } from "@/lib/prisma"

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    emailAndPassword: {
        enabled: true,
    },
    plugins: [admin()],
    session: {
        expiresIn: 60 * 60 * 24 * 7, // 7 days
        updateAge: 60 * 60 * 24, // 1 day
    },
})
```

> **จุดสังเกตุ:**
> - ใช้ `admin()` plugin จาก Better Auth สำหรับจัดการ role, ban/unban users
> - `session.expiresIn` กำหนด session หมดอายุใน 7 วัน
> - `session.updateAge` อัพเดต session ทุก 24 ชั่วโมง

#### 7.3 สร้าง API Route Handler

สร้างไฟล์ `app/api/auth/[...all]/route.ts`:

```typescript
import { auth } from "@/lib/auth"
import { toNextJsHandler } from "better-auth/next-js"

export const { POST, GET } = toNextJsHandler(auth)
```

> **อธิบาย:** ไฟล์นี้เป็น catch-all route ที่จะรับ request ทั้งหมดที่เริ่มต้นด้วย `/api/auth/` และส่งต่อให้ Better Auth จัดการ

#### 7.4 ตั้งค่า Client Helper

สร้างไฟล์ `lib/auth-client.ts`:

```typescript
import { createAuthClient } from "better-auth/react"

export const authClient = createAuthClient({
    baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:3000",
})

export const {
    signIn,
    signUp,
    signOut,
    useSession,
} = authClient
```
> **อธิบาย:** `createAuthClient` สร้าง client helper สำหรับเรียก API ของ Better Auth จากฝั่ง client (เช่น signIn, signUp, signOut, useSession)


#### 7.5 อัพเดท LoginForm
แก้ไขไฟล์ `app/(auth)/auth/signin/LoginForm.tsx`:

```tsx
... (imports เดิม)
import { signIn } from "@/lib/auth-client"
...
try {
    const result = await signIn.email({
        email,
        password,
    });

    if (result.error) {
        if(result.error.message === "Invalid email or password") {
            setError("อีเมลหรือรหัสผ่านไม่ถูกต้อง")
        } else {
            setError(result.error.message || "เข้าสู่ระบบไม่สำเร็จ")
        }
    } else {
        router.push("/dashboard");
    }

} catch {
    setError("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง")
} finally {
    setIsLoading(false)
}
...
```

#### 7.6 อัพเดท SignUpForm
แก้ไขไฟล์ `app/(auth)/auth/signup/SignUpForm.tsx`
```tsx
... (imports เดิม)
import { signUp } from "@/lib/auth-client"
...
try {
    const result = await signUp.email({
        name,
        email,
        password,
    });

    if (result.error) {
        setError(result.error.message || "สมัครสมาชิกไม่สำเร็จ");
    } else {
        router.push("/dashboard");
    }
} catch {
    setError("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง");
} finally {
    setIsLoading(false);
}
...
```

#### 7.7 อัพเดท DashboardContent เพื่อแสดงข้อมูล user และปุ่ม sign out:
แก้ไขไฟล์ `app/(main)/dashboard/DashboardContent.tsx`:
ใน Next.js คุณสามารถเช็ค Session ได้โดยตรงในหน้า Page:

```tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Bot, Database, Sparkles } from "lucide-react"

import { auth } from "@/lib/auth"
import { headers } from "next/headers"

export default async function DashboardContent() {
    
    const session = await auth.api.getSession({
        headers: await headers(),
    })

    if (!session) {
        return null
    }

    const stats = [
        {
            title: "สถานะ",
            value: session.user.role === "admin" ? "Admin" : "User",
            icon: Shield,
            description: `Role: ${session.user.role}`,
        },
        {
            title: "Knowledge Docs",
            value: "0",
            icon: Database,
            description: "เอกสารในฐานข้อมูล",
        },
        {
            title: "AI Chats",
            value: "0",
            icon: Bot,
            description: "การสนทนาทั้งหมด",
        },
        {
            title: "สถานะระบบ",
            value: "Active",
            icon: Sparkles,
            description: "ระบบทำงานปกติ",
        },
    ]

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">
                        สวัสดี, {session.user.name} 👋
                    </h2>
                    <p className="text-muted-foreground">
                        ยินดีต้อนรับสู่ AI Native App Dashboard
                    </p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {stat.title}
                            </CardTitle>
                            <stat.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground">
                                {stat.description}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Quick Actions */}
            <Card>
                <CardHeader>
                    <CardTitle>Quick Start</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                    <p>
                        เริ่มต้นด้วยการเพิ่มเอกสารใน{" "}
                        <a href="/knowledge" className="text-purple-500 dark:text-purple-400 underline">
                            Knowledge Base
                        </a>{" "}
                        หรือทดสอบ{" "}
                        <a href="/chat" className="text-purple-500 dark:text-purple-400 underline">
                            AI Chat
                        </a>
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}
```

#### 7.8 อัพเดท SignOutButton ให้เรียกใช้ `signOut` จาก auth-client:
แก้ไขไฟล์ `app/(main)/dashboard/SignOutButton.tsx`:

```tsx
"use client"

import { useRouter } from "next/navigation"
import { signOut } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"

export function SignOutButton() {
    const router = useRouter()

    return (
        <Button
            variant="ghost"
            size="sm"
            onClick={async () => {
                await signOut()
                router.push("/auth/signin")
            }}
            className="gap-2"
        >
            <LogOut className="h-4 w-4" />
            ออกจากระบบ
        </Button>
    )
}
```

#### 7.9 สร้าง UserMenu Component สำหรับแสดงข้อมูล user และปุ่ม sign out ใน Navbar
สร้างไฟล์ `app/(main)/_components/header/UserMenu.tsx`:

```tsx
"use client"

import { useState, useRef, useEffect } from "react"
import { useSession, signOut } from "@/lib/auth-client"
import Image from "next/image"
import Link from "next/link"

export default function UserMenu() {
    const { data: session, isPending } = useSession()
    const [isOpen, setIsOpen] = useState(false)
    const menuRef = useRef<HTMLDivElement>(null)

    // ปิด dropdown เมื่อคลิกข้างนอก
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    // กำลังโหลด Session
    if (isPending) {
        return <div className="animate-pulse w-9 h-9 bg-gray-200 rounded-full" />
    }

    // ยังไม่ได้ Login
    if (!session) {
        return null
    }

    // สร้าง Avatar Initials จากชื่อผู้ใช้
    const initials = (session.user?.name || "U")
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)

    return (
        <div className="relative" ref={menuRef}>
            {/* Avatar Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2.5 rounded-full hover:bg-gray-100 transition pl-3 pr-1.5 py-1.5"
            >
                <span className="text-sm font-medium text-gray-700 hidden sm:block">
                    {session.user?.name}
                </span>

                {session.user?.image ? (
                    <Image
                        src={session.user.image}
                        alt="Avatar"
                        className="w-9 h-9 rounded-full ring-2 ring-gray-100"
                        width={36}
                        height={36}
                    />
                ) : (
                    <div className="w-9 h-9 rounded-full bg-linear-to-br from-purple-500 to-indigo-600 flex items-center justify-center ring-2 ring-purple-100">
                        <span className="text-xs font-bold text-white">{initials}</span>
                    </div>
                )}

                {/* Chevron */}
                <svg
                    className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    {/* User Info */}
                    <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-semibold text-gray-900">{session.user?.name}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{session.user?.email}</p>
                        <span className="inline-block mt-2 px-2 py-0.5 rounded-full text-[10px] font-medium bg-purple-100 text-purple-700">
                            {(session.user as { role?: string })?.role?.toUpperCase() || "USER"}
                        </span>
                    </div>

                    {/* Profile Link */}
                    <div className="px-2 pt-2">
                        <Link
                            href="/profile"
                            onClick={() => setIsOpen(false)}
                            className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 rounded-xl transition font-medium"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            โปรไฟล์ของฉัน
                        </Link>
                    </div>

                    {/* Logout */}
                    <div className="px-2 pt-1 pb-1">
                        <button
                            onClick={async () => {
                                await signOut({
                                    fetchOptions: {
                                        onSuccess: () => {
                                            window.location.href = "/auth/signin"
                                        },
                                    },
                                })
                            }}
                            className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-xl transition font-medium"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                            ออกจากระบบ
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}
```

#### 7.10 อัพเดท Layout ให้แสดงข้อมูล user และปุ่ม sign out ในทุกหน้า (ถ้าล็อกอินอยู่)
แก้ไขไฟล์ `app/(main)/layout.tsx`:

```tsx
import Link from "next/link"
import { Sparkles } from "lucide-react"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import UserMenu from "./UserMenu"

export default async function MainLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await auth.api.getSession({
        headers: await headers(),
    })

    // ถ้าไม่ได้ Login → Redirect ไปหน้า Login
    if (!session) {
        redirect("/auth/signin")
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
            {/* Fixed Top Navbar */}
            <header className="fixed top-0 left-0 right-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200/60 dark:border-gray-800/60">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        {/* Left: Logo + Nav */}
                        <div className="flex items-center gap-8">
                            {/* Logo */}
                            <Link href="/dashboard" className="flex items-center gap-2.5 group">
                                <div className="w-9 h-9 bg-linear-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-600/20 group-hover:shadow-purple-600/40 transition">
                                    <Sparkles className="w-5 h-5 text-white" />
                                </div>
                                <span className="text-lg font-bold text-gray-900 dark:text-gray-100 hidden sm:block">
                                    AI Native<span className="text-purple-600 dark:text-purple-400"> App</span>
                                </span>
                            </Link>

                            {/* Navigation */}
                            <nav className="flex items-center gap-1">
                                <NavLink href="/dashboard" icon="📊">Dashboard</NavLink>
                            </nav>
                        </div>

                        {/* Right: User Menu */}
                        <UserMenu />
                    </div>
                </div>
            </header>

            {/* Main Content (with top padding for fixed header) */}
            <main className="pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">{children}</main>
        </div>
    )
}

// Nav Link Component
function NavLink({
    href,
    icon,
    children,
}: {
    href: string
    icon: string
    children: React.ReactNode
}) {
    return (
        <Link
            href={href}
            className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-lg transition"
        >
            <span className="text-base">{icon}</span>
            <span className="hidden sm:inline">{children}</span>
        </Link>
    )
}
```

#### 7.11 แยก `themeStore` ออกมาเป็น shared module ให้ทั้ง Navbar และ UserMenu ใช้ร่วมกัน
สร้างไฟล์ `lib/theme-store.ts`:

```typescript
// Shared theme store for managing dark mode across the app
// Uses useSyncExternalStore pattern for React 18+ compatibility

export const themeStore = {
    getSnapshot: (): boolean => {
        if (typeof window === 'undefined') return false
        return document.documentElement.classList.contains('dark')
    },
    getServerSnapshot: (): boolean => false,
    subscribe: (callback: () => void): (() => void) => {
        const observer = new MutationObserver(callback)
        if (typeof window !== 'undefined') {
            observer.observe(document.documentElement, {
                attributes: true,
                attributeFilter: ['class']
            })
        }
        return () => observer.disconnect()
    },
    setTheme: (isDark: boolean): void => {
        if (isDark) {
            document.documentElement.classList.add('dark')
            localStorage.setItem('theme', 'dark')
        } else {
            document.documentElement.classList.remove('dark')
            localStorage.setItem('theme', 'light')
        }
    },
    initTheme: (): void => {
        if (typeof window === 'undefined') return
        const savedTheme = localStorage.getItem('theme')
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
    }
}
```
> **อธิบาย:** `themeStore` เป็น shared module สำหรับจัดการ dark mode ในแอป ใช้ `useSyncExternalStore` pattern เพื่อให้ React รู้ว่าเมื่อไหร่ที่ theme เปลี่ยนแปลง และสามารถเรียกใช้ `setTheme` จากทุกที่ในแอปได้

#### 7.12 อัพเดท UserMenu ให้ใช้ `themeStore` แทนการจัดการ theme เอง
แก้ไขไฟล์ `app/(main)/_components/header/UserMenu.tsx`:

```tsx
"use client"

import { useState, useRef, useEffect, useCallback, useSyncExternalStore } from "react"
import { useSession, signOut } from "@/lib/auth-client"
import { themeStore } from "@/lib/theme-store"
import Image from "next/image"
import Link from "next/link"

export default function UserMenu() {
    const { data: session, isPending } = useSession()
    const [isOpen, setIsOpen] = useState(false)
    const menuRef = useRef<HTMLDivElement>(null)

    // Dark mode
    const isDarkMode = useSyncExternalStore(
        themeStore.subscribe,
        themeStore.getSnapshot,
        themeStore.getServerSnapshot
    )

    useEffect(() => {
        themeStore.initTheme()
    }, [])

    const toggleDarkMode = useCallback(() => {
        themeStore.setTheme(!isDarkMode)
    }, [isDarkMode])

    // ปิด dropdown เมื่อคลิกข้างนอก
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    // กำลังโหลด Session
    if (isPending) {
        return <div className="animate-pulse w-9 h-9 bg-gray-200 dark:bg-gray-700 rounded-full" />
    }

    // ยังไม่ได้ Login
    if (!session) {
        return null
    }

    // สร้าง Avatar Initials จากชื่อผู้ใช้
    const initials = (session.user?.name || "U")
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)

    return (
        <div className="relative flex items-center gap-2" ref={menuRef}>
            {/* Theme Toggle Button */}
            <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition"
                aria-label="Toggle theme"
            >
                {isDarkMode ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                )}
            </button>

            {/* Avatar Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition pl-3 pr-1.5 py-1.5"
            >
                <span className="text-sm font-medium text-gray-700 dark:text-gray-200 hidden sm:block">
                    {session.user?.name}
                </span>

                {session.user?.image ? (
                    <Image
                        src={session.user.image}
                        alt="Avatar"
                        className="w-9 h-9 rounded-full ring-2 ring-gray-100 dark:ring-gray-700"
                        width={36}
                        height={36}
                    />
                ) : (
                    <div className="w-9 h-9 rounded-full bg-linear-to-br from-purple-500 to-indigo-600 flex items-center justify-center ring-2 ring-purple-100 dark:ring-purple-900">
                        <span className="text-xs font-bold text-white">{initials}</span>
                    </div>
                )}

                {/* Chevron */}
                <svg
                    className={`w-4 h-4 text-gray-400 dark:text-gray-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    {/* User Info */}
                    <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{session.user?.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{session.user?.email}</p>
                        <span className="inline-block mt-2 px-2 py-0.5 rounded-full text-[10px] font-medium bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300">
                            {(session.user as { role?: string })?.role?.toUpperCase() || "USER"}
                        </span>
                    </div>

                    {/* Profile Link */}
                    <div className="px-2 pt-2">
                        <Link
                            href="/profile"
                            onClick={() => setIsOpen(false)}
                            className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/30 hover:text-purple-600 dark:hover:text-purple-400 rounded-xl transition font-medium"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            โปรไฟล์ของฉัน
                        </Link>
                    </div>

                    {/* Logout */}
                    <div className="px-2 pt-1 pb-1">
                        <button
                            onClick={async () => {
                                await signOut({
                                    fetchOptions: {
                                        onSuccess: () => {
                                            window.location.href = "/auth/signin"
                                        },
                                    },
                                })
                            }}
                            className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-xl transition font-medium"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                            ออกจากระบบ
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}
```
> **อธิบาย:** ใน `UserMenu` เราใช้ `useSyncExternalStore` เพื่อ subscribe กับ `themeStore` และอัพเดท UI เมื่อ theme เปลี่ยนแปลง นอกจากนี้ยังมีปุ่ม toggle สำหรับสลับระหว่าง dark mode และ light mode ได้อย่างง่ายดาย

#### 7.13 อัพเดท Navbar ให้ใช้ `themeStore` แทนการจัดการ theme เอง
แก้ไขไฟล์ `app/(landing)/Navbar.tsx`:

```tsx
"use client"

import Link from "next/link"
import { useState, useEffect, useCallback, useSyncExternalStore } from "react"
import { Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { themeStore } from "@/lib/theme-store"

const navLinks = [
    { href: "/#home", label: "หน้าแรก" },
    { href: "/#features", label: "ฟีเจอร์" },
    { href: "/#about", label: "เกี่ยวกับเรา" },
    { href: "/#team", label: "ทีมงาน" },
    { href: "/#testimonial", label: "รีวิว" },
]

function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    const isDarkMode = useSyncExternalStore(
        themeStore.subscribe,
        themeStore.getSnapshot,
        themeStore.getServerSnapshot
    )

    useEffect(() => {
        themeStore.initTheme()
    }, [])

    const toggleDarkMode = useCallback(() => {
        themeStore.setTheme(!isDarkMode)
    }, [isDarkMode])

    return (
        <header className="fixed left-0 top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
            <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
                {/* Logo */}
                <Link href="/#home" className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-purple-600" />
                    <span className="text-lg font-bold">AI Native App</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Right Side Actions */}
                <div className="flex items-center gap-3">
                    {/* Theme Toggle */}
                    <button
                        onClick={toggleDarkMode}
                        className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
                        aria-label="Toggle theme"
                    >
                        {/* Moon icon (light mode) */}
                        <svg
                            viewBox="0 0 24 24"
                            className={`h-4.5 w-4.5 transition-all ${isDarkMode ? 'hidden' : 'block'}`}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                        </svg>
                        {/* Sun icon (dark mode) */}
                        <svg
                            viewBox="0 0 24 24"
                            className={`h-4.5 w-4.5 transition-all ${isDarkMode ? 'block' : 'hidden'}`}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <circle cx="12" cy="12" r="5" />
                            <line x1="12" y1="1" x2="12" y2="3" />
                            <line x1="12" y1="21" x2="12" y2="23" />
                            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                            <line x1="1" y1="12" x2="3" y2="12" />
                            <line x1="21" y1="12" x2="23" y2="12" />
                            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                        </svg>
                    </button>

                    <Link href="/auth/signin">
                        <Button variant="ghost" size="sm">
                            เข้าสู่ระบบ
                        </Button>
                    </Link>
                    <Link href="/auth/signup">
                        <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white">
                            เริ่มต้นใช้งาน
                        </Button>
                    </Link>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="text-muted-foreground flex h-9 w-9 items-center justify-center lg:hidden"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? (
                            <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
                                <path d="M16.5 5.5L5.5 16.5M5.5 5.5L16.5 16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        ) : (
                            <svg width="20" height="20" viewBox="0 0 22 22" className="fill-current">
                                <path d="M2.75 3.66666H19.25V5.49999H2.75V3.66666ZM2.75 10.0833H19.25V11.9167H2.75V10.0833ZM2.75 16.5H19.25V18.3333H2.75V16.5Z" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden border-t bg-background/95 backdrop-blur-md">
                    <nav className="mx-auto max-w-7xl px-6 py-4 space-y-3">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-1"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    )
}

export default Navbar
```
> **อธิบาย:** ใน `Navbar` เราใช้ `useSyncExternalStore` เพื่อ subscribe กับ `themeStore` และอัพเดท UI เมื่อ theme เปลี่ยนแปลง นอกจากนี้ยังมีปุ่ม toggle สำหรับสลับระหว่าง dark mode และ light mode ได้อย่างง่ายดาย

#### 7.14 อัพเดท Root Layout
แก้ไขไฟล์ `app/layout.tsx`:

```tsx
import type { Metadata } from "next"
import { Inter, Anuphan } from "next/font/google"
import "./globals.css"

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
})

const anuphan = Anuphan({
    variable: "--font-anuphan",
    subsets: ["thai", "latin"],
})

export const metadata: Metadata = {
    title: {
        default: "AI Native App",
        template: "%s | AI Native App",
    },
    description: "AI-Native Application with Next.js 16 & Better Auth",
    keywords: ["Next.js", "AI", "Authentication", "Better Auth", "RAG"],
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="th" suppressHydrationWarning>
            <head>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
                            (function() {
                                try {
                                    var t = localStorage.getItem('theme');
                                    if (t === 'dark' || (!t && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                                        document.documentElement.classList.add('dark');
                                    }
                                } catch(e) {}
                            })();
                        `,
                    }}
                />
            </head>
            <body className={`${inter.variable} ${anuphan.variable} font-sans antialiased`}>
                {children}
            </body>
        </html>
    )
}
```
**อธิบาย:* ใน `RootLayout` เราเพิ่ม script ที่จะรันก่อนที่ React จะ hydrate เพื่อเช็ค theme ที่ผู้ใช้ตั้งค่าไว้ใน localStorage และปรับ class ของ document ตามนั้น เพื่อให้แน่ใจว่า theme ถูกต้องตั้งแต่แรกโหลดหน้า และไม่มีปัญหา FOUC (Flash of Unstyled Content)


---

## Next.js 16: The AI-Native Developer Masterclass - Day 4

8. [Section 8: Social Login (Google, GitHub, LINE, Facebook)](#section-8-social-login-google-github-line-facebook)
    - ตั้งค่า GitHub OAuth App
    - ตั้งค่า Google OAuth 2.0 Client
    - ตั้งค่า LINE Login Channel
    - ตั้งค่า Facebook Login App
    - เพิ่มปุ่ม Social Login ใน UI

9. [Section 9: Update Main Layout & Dashboard](#section-9-update-main-layout--dashboard)
    - เพิ่ม Sidebar ใน Main Layout
    - ปรับปรุง Main Layout ให้รองรับการแสดงผลที่ดีขึ้น

---

### Section 8: Social Login (Google, GitHub, LINE)

#### ตั้งค่า Better Auth ให้ทำการ "เชื่อมโยงบัญชีอัตโนมัติ"

**ปัญหาคลาสสิกของระบบที่มีทั้งระบบ Login ด้วย Social และ Email/Password ผสมกัน**

**กรณีที่ 1: ผู้ใช้เคยสมัครด้วย Email/Password ไว้ก่อน แล้ววันนึงมากด "Login ด้วย Google/GitHub/LINE"**
- **ผลลัพธ์:** ระบบจะเด้ง Error account_not_linked ขึ้นมา
- **สาเหตุ:** เพราะระบบเจออีเมลในฐานข้อมูล แต่เห็นว่ามาจากคนละ Provider (อันเก่าเป็น Credential/Password แต่อันใหม่เป็น LINE) ระบบจึงบล็อกไว้เพื่อป้องกันคนอื่นเนียนใช้บัญชี LINE มาสวมรอยอีเมลเรา

**กรณีที่ 2: ผู้ใช้เคย Login ด้วย Google/GitHub/LINE ไว้ก่อน แล้วมา "สมัครสมาชิกใหม่" ด้วย Email/Password**
- **ผลลัพธ์:** ระบบจะ Error (มักจะแจ้งเตือนว่า Email already in use หรือ User already exists)
- **สาเหตุ:** เพราะระบบเจออีเมลในฐานข้อมูล แต่เห็นว่ามาจากคนละ Provider (อันเก่าเป็น Credential/Password แต่อันใหม่เป็น Google/GitHub/LINE) ระบบจึงบล็อกไว้เพื่อป้องกันคนอื่นเนียนใช้บัญชี Google/GitHub/LINE มาสวมรอยอีเมลเรา

> หากพบ ข้อผิดพลาด `account_not_linked` เป็นระบบรักษาความปลอดภัยพื้นฐานของไลบรารีจัดการ Authentication (เช่น Better Auth, NextAuth) เพื่อป้องกันไม่ให้บัญชีโซเชียลที่ไม่ได้รับอนุญาตเชื่อมโยงกับบัญชีผู้ใช้ที่มีอยู่แล้วโดยไม่ได้ตั้งใจ แต่เราสามารถตั้งค่าให้ระบบทำการ "เชื่อมโยงบัญชีอัตโนมัติ" ได้เมื่อพบว่าบัญชีโซเชียลที่พยายามเข้าสู่ระบบมีอีเมลตรงกับบัญชีผู้ใช้ที่มีอยู่แล้วในระบบของเรา โดยไม่ต้องแสดงข้อผิดพลาด account_not_linked และให้ผู้ใช้สามารถเข้าสู่ระบบได้ทันที

แก้ไขไฟล์ `lib/auth.ts` เพิ่ม Option การทำ Account Linking:

```typescript
import { betterAuth } from "better-auth"
import { prismaAdapter } from "better-auth/adapters/prisma"
import { admin } from "better-auth/plugins"
import { prisma } from "@/lib/prisma"

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    emailAndPassword: {
        enabled: true,
    },
    // เพิ่มส่วนนี้เพื่ออนุญาตให้เชื่อมบัญชีอัตโนมัติเมื่ออีเมลตรงกัน
    account: {
      accountLinking: {
          enabled: true, 
          trustedProviders: ["google", "github", "line"], // ยอมรับให้อีเมลจาก 3 เจ้านี้ผูกกับบัญชีหลักได้
      }
    },
    plugins: [admin()],
    session: {
        expiresIn: 60 * 60 * 24 * 7, // 7 days
        updateAge: 60 * 60 * 24, // 1 day
    },
})
```

#### 8.1 ตั้งค่า GitHub OAuth

1. ไปที่ [GitHub Settings → Developer Settings → OAuth Apps](https://github.com/settings/developers)
2. คลิก **New OAuth App**
3. กรอกข้อมูล:
   - **Application name:** AI Native App
   - **Homepage URL:** http://localhost:3000
   - **Application description:** (ไม่จำเป็น)
   - **Authorization callback URL:**
```
http://localhost:3000/api/auth/callback/github
```
4. คัดลอก **Client ID** และ **Client Secret** ไปใส่ในไฟล์ `.env`
```env
# GitHub OAuth
GITHUB_CLIENT_ID="your-github-client-id"
GITHUB_CLIENT_SECRET="your-github-client-secret"
```
5. แก้ไข `lib/auth.ts` เพิ่ม GitHub เป็น Social Provider
```typescript
socialProviders: {
    google: {
        clientId: process.env.GOOGLE_CLIENT_ID as string,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
    github: {
        clientId: process.env.GITHUB_CLIENT_ID as string,
        clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },
},
```
6. แก้ไขหน้า LoginForm เพื่อเพิ่มปุ่มเข้าสู่ระบบด้วย GitHub
แก้ไขไฟล์ `app/(auth)/auth/signin/LoginForm.tsx`:

```tsx
export default function LoginForm() {
  // Sign in with Social Providers
    const loginWithSocial = async (provider: "google" | "github" | "line") => {
        setIsLoading(true)
        setError("")
        try {
            const result = await signIn.social({
                provider,
                callbackURL: "/dashboard",
            })
            if (result.error) {
                setError(result.error.message || "เข้าสู่ระบบไม่สำเร็จ")
            } else {
                router.push("/dashboard")
            }
        } catch {
            setError("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="space-y-3">
               <Button
                    variant="outline"
                    className="w-full justify-center gap-3 py-5"
                    onClick={() => loginWithSocial("github")}
                >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                    Sign in with GitHub
                </Button>
        </div>
    )
}
```

7. แก้ไขไฟล์ next.config.js แสดงรูป avatar จาก GitHub ได้
```javascript
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
}

export default nextConfig
```

#### 8.2 ตั้งค่า Google OAuth 2.0

1. ไปที่ [Google Cloud Console](https://console.cloud.google.com)
2. สร้าง Project ใหม่ หรือเลือก Project ที่มีอยู่
3. ไปที่ **APIs & Services → Credentials**
4. คลิก **Create Credentials → OAuth 2.0 Client ID**
5. เลือก **Web application**
6. กรอกข้อมูล:
   - **Name:** AI Native App Google OAuth
   - **Authorized JavaScript origins:**
```http://localhost:3000
```
   - **Authorized redirect URIs:**
```http://localhost:3000/api/auth/callback/google
```
7. คัดลอก **Client ID** และ **Client Secret** ไปใส่ในไฟล์ `.env`
```env
# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```
8. แก้ไข `lib/auth.ts` เพิ่ม Google เป็น Social Provider
```typescript
socialProviders: {
    google: {
        clientId: process.env.GOOGLE_CLIENT_ID as string,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
}
```
9. แก้ไขหน้า LoginForm เพื่อเพิ่มปุ่มเข้าสู่ระบบด้วย Google
แก้ไขไฟล์ `app/(auth)/auth/signin/LoginForm.tsx`:

```tsx
export default function LoginForm() {
  // Sign in with Social Providers
    const loginWithSocial = async (provider: "google" | "github" | "line") => {
        setIsLoading(true)
        setError("")
        try {
            const result = await signIn.social({
                provider,
                callbackURL: "/dashboard",
            })
            if (result.error) {
                setError(result.error.message || "เข้าสู่ระบบไม่สำเร็จ")
            } else {
                router.push("/dashboard")
            }
        } catch {
            setError("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="space-y-3">
                <Button
                    variant="outline"
                    className="w-full justify-center gap-3 py-5"
                    onClick={() => loginWithSocial("google")}
                >
                    <svg className="h-5 w-5" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                        <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Sign in with Google
                </Button>
        </div>
    )
}
```


10. แก้ไขไฟล์ next.config.js แสดงรูป avatar จาก Google ได้
```javascript
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        port: "",
        pathname: "/**",
      }
    ],
  },
}
```

#### 8.3 ตั้งค่า LINE Login

1. ไปที่ [LINE Developers Console](https://developers.line.biz)
2. สร้าง Provider ใหม่ (ถ้ายังไม่มี) ตัวอย่างชื่อ Provider: AI Native App
3. สร้าง **LINE Login Channel**
   - กรอกข้อมูล:
   - **Channel type:** LINE Login
   - **Provider:** เลือก Provider ที่สร้างไว้
   - **Region to provide the service:** Thailand
   - **Company or owner's country or region:** Thailand
   - **Chanel icon:** (ไม่จำเป็น)
   - **Channel name:** AI Native App Login
   - **Channel description:** LINE Login for AI Native App
   - **App types:** Web app
   - **Require two-factor authentication:** No
   - **Email address:** (กรอกอีเมลของคุณ)
   - **Privacy policy URL:** (ถ้ามี)
   - **Terms of use URL:** (ถ้ามี)
4. ไปที่ Tab **LINE Login** → ตั้งค่า **Callback URL:**
```
http://localhost:3000/api/auth/callback/line
```
5. คัดลอก **Channel ID** และ **Channel Secret** ไปใส่ในไฟล์ `.env`
```env
# LINE Login
LINE_CLIENT_ID="your-line-channel-id"
LINE_CLIENT_SECRET="your-line-channel-secret"
```

6. แก้ไข `lib/auth.ts` เพิ่ม LINE เป็น Social Provider
```typescript
socialProviders: {
    google: {
        clientId: process.env.GOOGLE_CLIENT_ID as string,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
    github: {
        clientId: process.env.GITHUB_CLIENT_ID as string,
        clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },
    line: {
        clientId: process.env.LINE_CLIENT_ID as string,
        clientSecret: process.env.LINE_CLIENT_SECRET as string,
    },
},
```

7. แก้ไขหน้า LoginForm เพื่อเพิ่มปุ่มเข้าสู่ระบบด้วย LINE
แก้ไขไฟล์ `app/(auth)/auth/signin/LoginForm.tsx`:

```tsx
export default function LoginForm() {
  // Sign in with Social Providers
    const loginWithSocial = async (provider: "google" | "github" | "line") => {
        setIsLoading(true)
        setError("")
        try {
            const result = await signIn.social({
                provider,
                callbackURL: "/dashboard",
            })
            if (result.error) {
                setError(result.error.message || "เข้าสู่ระบบไม่สำเร็จ")
            } else {
                router.push("/dashboard")
            }
        } catch {
            setError("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="space-y-3">
               <Button
                    variant="outline"
                    className="w-full justify-center gap-3 py-5"
                    onClick={() => loginWithSocial("line")}
                >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 10.304c0-5.231-5.381-9.486-12-9.486S0 5.073 0 10.304c0 4.689 4.269 8.621 10.044 9.358.391.084.922.258 1.056.594.12.302.079.775.038 1.08l-.164 1.02c-.05.303-.24 1.186 1.037.647 1.278-.54 6.889-4.059 9.39-6.953.011-.01.011-.01.022-.02 1.625-1.897 2.577-4.133 2.577-6.63zM8.332 13.911H6.04a.5.5 0 01-.5-.5V7.126a.5.5 0 01.5-.5h.352a.5.5 0 01.5.5v5.88h1.44a.5.5 0 01.5.5v.352a.5.5 0 01-.51.5zm2.744 0h-.352a.5.5 0 01-.5-.5V7.126a.5.5 0 01.5-.5h.352a.5.5 0 01.5.5v6.285a.5.5 0 01-.5.5zm5.176 0h-.35a.5.5 0 01-.502-.429l-1.828-4.992v4.921a.5.5 0 01-.5.5h-.352a.5.5 0 01-.5-.5V7.126a.5.5 0 01.5-.5h.364a.5.5 0 01.5.39l1.823 4.978V7.126a.5.5 0 01.5-.5h.352a.5.5 0 01.5.5v6.285a.5.5 0 01-.5.5zm4.004-3.344h-.942v.8h.942a.5.5 0 01.5.5v.352a.5.5 0 01-.5.5h-1.8a.5.5 0 01-.5-.5V7.126a.5.5 0 01.5-.5h1.8a.5.5 0 01.5.5v.352a.5.5 0 01-.5.5h-.942v.8h.942a.5.5 0 01.5.5v.352a.5.5 0 01-.5.5z"/>
                    </svg>
                    Sign in with LINE
                </Button>
        </div>
    )
}
```

8. แก้ไขไฟล์ next.config.js แสดงรูป avatar จาก LINE ได้
```javascript
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "profile.line-scdn.net",
        port: "",
        pathname: "/**",
      },
    ],
  },
}

```

#### 8.4 ตั้งค่า Facebook Login

1. เข้าสู่ระบบ Meta for Developers
   - ไปที่ [Meta for Developers](https://developers.facebook.com)
   - ล็อกอินด้วยบัญชี Facebook ส่วนตัวของคุณ (แนะนำให้ใช้บัญชีที่มีการยืนยันตัวตนหรือผูกเบอร์โทรศัพท์แล้ว เพื่อป้องกันการโดนบล็อกระหว่างการพัฒนา)
2. สร้างแอปใหม่
   - คลิกที่ "My Apps (แอพของฉัน)" บนเมนูด้านบนซ้าย
   - คลิก "Create App (สร้างแอพ)" ตั้งชื่อแอพ เช่น "AI Native App" กำหนดอีเมลติดต่อ
   - กรณีการใช้งาน: เลือก "ยืนตัวตนด้วย Facebook" (หรือ "Consumer" ถ้าไม่มีตัวเลือกนี้)
   - ธุรกิจ: เลือก "ฉันยังไม่ต้องการเชื่อมต่อพอร์ตโฟิโอของฉันกับธุรกิจ"
3. คัดลอก App ID และ App Secret ไปใส่ในไฟล์ `.env`
```env
# Facebook Login
FACEBOOK_CLIENT_ID="your-facebook-app-id"
FACEBOOK_CLIENT_SECRET="your-facebook-app-secret"
```
4. แก้ไข `lib/auth.ts` เพิ่ม Facebook เป็น Social Provider
```typescript
socialProviders: {
    google: {
        clientId: process.env.GOOGLE_CLIENT_ID as string,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
    github: {
        clientId: process.env.GITHUB_CLIENT_ID as string,
        clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },
    line: {
        clientId: process.env.LINE_CLIENT_ID as string,
        clientSecret: process.env.LINE_CLIENT_SECRET as string,
    },
    facebook: {
        clientId: process.env.FACEBOOK_CLIENT_ID as string,
        clientSecret: process.env.FACEBOOK_CLIENT_SECRET as string,
    },
},
// เพิ่มส่วนนี้เพื่ออนุญาตให้เชื่อมบัญชีอัตโนมัติเมื่ออีเมลตรงกัน
account: {
  accountLinking: {
      enabled: true, 
      trustedProviders: ["google", "github", "line", "facebook"], // ยอมรับให้อีเมลจาก 4 เจ้านี้ผูกกับบัญชีหลักได้
  }
},
```
5. แก้ไขหน้า LoginForm เพื่อเพิ่มปุ่มเข้าสู่ระบบด้วย Facebook
แก้ไขไฟล์ `app/(auth)/auth/signin/LoginForm.tsx`:

```tsx
export default function LoginForm() {
  // Sign in with Social Providers
    const loginWithSocial = async (provider: "google" | "github" | "line" | "facebook") => {
        setIsLoading(true)
        setError("")
        try {
            const result = await signIn.social({
                provider,
                callbackURL: "/dashboard",
            })
            if (result.error) {
                setError(result.error.message || "เข้าสู่ระบบไม่สำเร็จ")
            } else {
                router.push("/dashboard")
            }
        } catch {
            setError("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="space-y-3">
               <Button
                    variant="outline"
                    className="w-full justify-center gap-3 py-5"
                    onClick={() => loginWithSocial("facebook")}
                >
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M22.675 0H1.325C.593 0 0 .593 0 1.326v21.348C0 23.407.593 24 1.325 24h11.495v-9.294H9.691v-3.622h3.129V8.413c0-3.1 1.894-4.788 4.659-4.788 1.325 0 2.464.099 2.794.143v3.24l-1.918.001c-1.504 0-1.796.715-1.796 1.763v2.312h3.591l-.467 3.622h-3.124V24h6.116C23.407 24 24 23.407 24 22.674V1.326C24 .593 23.407 0 22.675 0z"/>
                    </svg>
                    Sign in with Facebook
                </Button>
        </div>
    )
}
```
6. แก้ไขไฟล์ next.config.js แสดงรูป avatar จาก Facebook ได้
```javascript
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "graph.facebook.com",
                port: "",
                pathname: "/**",
            },
        ],
    },
}

export default nextConfig
```

#### 8.5 ดักจับ Error แจ้งเตือนผู้ใช้ (ฝั่ง Frontend / หน้า Sign Up)
สำหรับกรณีที่เคยใช้ Social Login แล้วมากดสมัครสมาชิกใหม่ ระบบ Account Linking มักจะไม่ทำงานย้อนกลับในจังหวะ Sign up ครับ สิ่งที่คุณต้องทำคือฝั่งหน้าเว็บ (React/Next.js) ต้องดัก Error จาก Better Auth แล้วขึ้นข้อความบอกผู้ใช้ตรงๆ

แก้ไขไฟล์ `app/(auth)/auth/signup/SignUpForm.tsx`:

```tsx
...
try {
    const result = await signUp.email({
        name,
        email,
        password,
    })

    if(result.error?.code === 'USER_ALREADY_EXISTS' || result.error?.message?.includes('already exists')) {
        setError("อีเมลนี้มีอยู่ในระบบแล้ว กรุณาเข้าสู่ระบบด้วยรหัสผ่าน หรือใช้ Google/GitHub/LINE Login แทน")
    } 
    else {
        router.push("/dashboard")
    }
} catch {
    setError("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง");
} finally {
    setIsLoading(false);
}

...
```

#### 8.6 ทำ Redirect ไม่ให้ผู้ใช้ที่ Login แล้วเข้ามาเห็นหน้า Login/Register ซ้ำ
แก้ไขไฟล์ `app/(auth)/auth/layout.tsx`:

```tsx
...

import { redirect } from "next/navigation"
import { headers } from "next/headers"
import { auth } from "@/lib/auth"

export default async function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {

    // ดึงข้อมูล Session จากฝั่ง Server
    const session = await auth.api.getSession({
        headers: await headers() 
    });

    // ถ้ามี Session (Login แล้ว) ให้เตะไปหน้า Dashboard ทันที
    if (session) {
        redirect("/dashboard");
    }
}

...
```
---

### Section 9: Update Main Layout & Dashboard

#### 9.1 เพิ่ม Sidebar ใน Main Layout
สร้าง ข้อมูลเมนูใน Sidebar ใหม่ใน `app/(main)/_components/sidebar/sidebar-data.ts`:

```typescript
import {
    LayoutDashboard,
    PanelsTopLeft,
    LibraryBig,
    Users,
    Component,
    Settings,
    MessageCircle,
    MessagesSquare,
    HelpCircle,
    ClipboardList,
    type LucideIcon,
} from "lucide-react"

export interface NavItemType {
    title: string
    href: string
    icon: LucideIcon
    badge?: string
}

export interface NavSectionType {
    title?: string
    items: NavItemType[]
}

export const sidebarData: NavSectionType[] = [
    {
        items: [
            { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
        ],
    },
    {
        title: "AI & Data",
        items: [
            { title: "Chat", href: "/chat", icon: MessageCircle },
        ],
    },
    {
        title: "Management",
        items: [
            { title: "Projects", href: "/management/projects", icon: PanelsTopLeft },
            { title: "Teams", href: "/management/teams", icon: Component },
            { title: "Leads", href: "/management/lead", icon: ClipboardList },
        ],
    },
    {
        title: "Admin",
        items: [
            { title: "Users", href: "/admin/users", icon: Users },
            { title: "Knowledge", href: "/admin/knowledge", icon: LibraryBig },
            { title: "LINE Groups", href: "/admin/line-groups", icon: MessagesSquare },
            { title: "Settings", href: "/admin/settings", icon: Settings },
        ],
    },
]

export const bottomNavItems: NavItemType[] = [
    { title: "Help", href: "/help", icon: HelpCircle },
]
```

#### 9.2 สร้าง nav-item component ใน `app/(main)/_components/sidebar/nav-item.tsx`:

```tsx
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import type { NavItemType } from "./sidebar-data"

interface NavItemProps {
    item: NavItemType
    collapsed?: boolean
}

export function NavItem({ item, collapsed }: NavItemProps) {
    const pathname = usePathname()
    const isActive = pathname === item.href
    const Icon = item.icon

    return (
        <Link
            href={item.href}
            title={collapsed ? item.title : undefined}
            className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                "hover:bg-accent hover:text-accent-foreground",
                isActive
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground",
                collapsed && "justify-center px-2"
            )}
        >
            <Icon className="h-5 w-5 shrink-0" />
            {!collapsed && <span>{item.title}</span>}
            {!collapsed && item.badge && (
                <span className="ml-auto rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                    {item.badge}
                </span>
            )}
        </Link>
    )
}
```

#### 9.3 สร้าง nav-section component ใน `app/(main)/_components/sidebar/nav-section.tsx`:

```tsx
"use client"

import { useState } from "react"
import { ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"
import type { NavSectionType } from "./sidebar-data"
import { NavItem } from "./nav-item"

interface NavSectionProps {
    section: NavSectionType
    collapsed?: boolean
    defaultOpen?: boolean
}

export function NavSection({ section, collapsed, defaultOpen = true }: NavSectionProps) {
    const [open, setOpen] = useState(defaultOpen)

    // ถ้าไม่มี title (เช่น Dashboard) แสดง items ปกติ
    if (!section.title) {
        return (
            <nav className="space-y-1">
                {section.items.map((item) => (
                    <NavItem key={item.href} item={item} collapsed={collapsed} />
                ))}
            </nav>
        )
    }

    // ถ้า collapsed แสดงเฉพาะ icons
    if (collapsed) {
        return (
            <nav className="space-y-1">
                {section.items.map((item) => (
                    <NavItem key={item.href} item={item} collapsed={collapsed} />
                ))}
            </nav>
        )
    }

    // แสดงเป็น collapsible section
    return (
        <div>
            <button
                onClick={() => setOpen(!open)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
            >
                <span>{section.title}</span>
                <ChevronUp
                    className={cn(
                        "h-4 w-4 transition-transform duration-200",
                        !open && "rotate-180"
                    )}
                />
            </button>
            {open && (
                <nav className="mt-1 space-y-1">
                    {section.items.map((item) => (
                        <NavItem key={item.href} item={item} collapsed={collapsed} />
                    ))}
                </nav>
            )}
        </div>
    )
}
```

#### 9.4 สร้าง sidebar component ใน `app/(main)/_components/sidebar/sidebar.tsx`:

```tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { PanelLeftClose, PanelLeft, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import { sidebarData, bottomNavItems } from "./sidebar-data"
import { NavSection } from "./nav-section"
import { NavItem } from "./nav-item"

interface SidebarProps {
    className?: string
}

export function Sidebar({ className }: SidebarProps) {
    const [collapsed, setCollapsed] = useState(false)

    return (
        <aside
            className={cn(
                "flex h-screen flex-col border-r border-border bg-background transition-all duration-300 overflow-hidden",
                collapsed ? "w-13" : "w-64",
                className
            )}
        >
            {/* Header: Logo + Collapse Toggle */}
            <div
                className={cn(
                    "flex h-14 shrink-0 items-center border-b border-border",
                    collapsed ? "justify-center px-2" : "justify-between px-4"
                )}
            >
                {!collapsed && (
                    <Link href="/dashboard" className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-purple-600 to-indigo-600 shadow-md">
                            <Sparkles className="h-4 w-4 text-white" />
                        </div>
                        <span className="text-lg font-bold tracking-tight text-foreground">
                            AI Native
                        </span>
                    </Link>
                )}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
                    aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                >
                    {collapsed ? (
                        <PanelLeft className="h-4 w-4" />
                    ) : (
                        <PanelLeftClose className="h-4 w-4" />
                    )}
                </button>
            </div>

            {/* Main Navigation */}
            <div className="flex-1 overflow-y-auto">
                <div className={cn("py-4", collapsed ? "px-1" : "px-3")}>
                    <div className="space-y-2">
                        {sidebarData.map((section, index) => (
                            <NavSection
                                key={index}
                                section={section}
                                collapsed={collapsed}
                                defaultOpen={true}
                            />
                        ))}
                    </div>

                    {/* Bottom Navigation */}
                    <div className="mt-6 border-t border-border pt-4">
                        <nav className="space-y-1">
                            {bottomNavItems.map((item) => (
                                <NavItem key={item.href} item={item} collapsed={collapsed} />
                            ))}
                        </nav>
                    </div>
                </div>
            </div>
        </aside>
    )
}
```

#### 9.5 สร้าง index.ts สำหรับ export component ใน `app/(main)/_components/sidebar/index.ts`:

```typescript
export { Sidebar } from "./sidebar"
export { NavItem } from "./nav-item"
export { NavSection } from "./nav-section"
export { sidebarData, bottomNavItems } from "./sidebar-data"
export type { NavItemType, NavSectionType } from "./sidebar-data"
```

#### 9.6 สร้าง Header Component ใน `app/(main)/_components/header/header.tsx`:

รวม PageTitle (dynamic title จาก pathname) กับ UserMenu ไว้ใน Header component เดียว:

```tsx
"use client"

import { usePathname } from "next/navigation"
import { sidebarData, bottomNavItems } from "../sidebar/sidebar-data"
import { UserMenu } from "./user-menu"

export function Header() {
    const pathname = usePathname()

    // รวม items ทั้งหมดจาก sidebar แล้วหา title ที่ตรงกับ pathname
    const allItems = [
        ...sidebarData.flatMap((section) => section.items),
        ...bottomNavItems,
    ]
    const matched = allItems.find((item) => pathname === item.href)
    const title = matched?.title ?? "Dashboard"

    return (
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-background/80 backdrop-blur-xl px-6">
            <div className="flex items-center gap-4">
                <h1 className="text-lg font-semibold text-foreground">
                    {title}
                </h1>
            </div>

            <div className="flex items-center gap-3">
                <UserMenu />
            </div>
        </header>
    )
}
```

> **อธิบาย:** `Header` ใช้ `usePathname()` เทียบกับข้อมูลเมนูใน sidebar เพื่อแสดง title ให้ตรงกับหน้าที่ผู้ใช้อยู่ และรวม `UserMenu` ไว้ด้านขวา

#### 9.7 สร้าง index.ts สำหรับ export component ใน `app/(main)/_components/header/index.ts`:

```typescript
export { Header } from "./header"
export { UserMenu } from "./user-menu"
```

#### 9.8 ปรับปรุง Main Layout ใน `app/(main)/layout.tsx`:

```tsx
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { Sidebar } from "@/app/(main)/_components/sidebar"
import { Header } from "@/app/(main)/_components/header"

export default async function MainLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await auth.api.getSession({
        headers: await headers(),
    })

    // ถ้าไม่ได้ Login → Redirect ไปหน้า Login
    if (!session) {
        redirect("/auth/signin")
    }

    return (
        <div className="flex h-screen bg-background">
            {/* Sidebar */}
            <Sidebar />

            {/* Main Area */}
            <div className="flex flex-1 flex-col overflow-hidden">
                {/* Top Header */}
                <Header />

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-6">{children}</main>
            </div>
        </div>
    )
}
```

> **อธิบาย:** Layout ตอนนี้ใช้ `<Header />` แทนการเขียน `<header>` inline — ทำให้โค้ดสะอาดขึ้น และ Header จะแสดง title แบบ dynamic ตาม pathname อัตโนมัติ โดยไม่ต้อง hardcode ชื่อหน้า

---
## Next.js 16: The AI-Native Developer Masterclass - Day 5

10. [Section 10: Role-Based Access Control (RBAC)](#section-10-role-based-access-control-rbac)
    - Role-based Access Control (Admin/User)
    - Better Auth Admin Plugin APIs
    - สร้าง Seed Script สำหรับ Admin เริ่มต้น
    - สร้าง Custom API Route สำหรับเปลี่ยน Role
    - ตรวจสอบสิทธิ์ใน Server Component
    - สรุป Better Auth Admin Plugin APIs
    - ทดสอบ RBAC ด้วย curl
    - Access Control ของ Better Auth
    - การออกแบบระบบ Access Control ด้วย Better Auth
    - Global Impersonation Banner
    - Update User Profile

11. [Section 11: Multi-Factor Authentication (MFA) & Email Features](#section-11-multi-factor-authentication-mfa--email-features)
    - อัปเดต Prisma Schema สำหรับ 2FA และ Email Verification
    - ตั้งค่า Two-Factor Plugin (Server & Client)
    - เพิ่ม TOTP UI ในหน้า Profile
    - สร้างหน้า Verify 2FA (Sign-in Flow)
    - Verify Email ผ่าน Gmail (Email Provider)
    - สร้างหน้า Verify Email
    - Forgot Password ผ่าน Gmail
    - สร้างหน้า Forgot Password
    - สร้างหน้า Reset Password

🎁 [Bonus: Audit Log — แนวคิดและโครงสร้างสำหรับต่อยอด](#bonus-audit-log--แนวคิดและโครงสร้างสำหรับต่อยอด)

### Section 10: Role-Based Access Control (RBAC)

#### 10.1 ทำความเข้าใจ Better Auth Admin Plugin

Better Auth มี **Admin Plugin** ในตัว (`better-auth/plugins`) ที่จัดการ RBAC ให้ครบวงจร:

| ฟีเจอร์ | API Endpoint | คำอธิบาย |
|---------|-------------|----------|
| สร้าง User | `POST /api/auth/admin/create-user` | Admin สร้าง user ใหม่พร้อมกำหนด role |
| ดู Users ทั้งหมด | `GET /api/auth/admin/list-users` | แสดงรายการ user พร้อม pagination |
| เปลี่ยน Role | `POST /api/auth/admin/set-role` | เปลี่ยน role ของ user |
| Ban/Unban | `POST /api/auth/admin/ban-user` | แบน/ปลดแบน user |
| Impersonate | `POST /api/auth/admin/impersonate-user` | เข้าใช้งานในนามของ user อื่น |
| ลบ User | `POST /api/auth/admin/remove-user` | ลบ user ออกจากระบบ |

**Roles เริ่มต้น:**
- `admin` — ควบคุมทุกอย่างได้
- `user` — ไม่มีสิทธิ์จัดการ user อื่น

**Schema ที่ต้องมี (เราตั้งค่าไว้แล้วใน Prisma):**
- `user` table: `role`, `banned`, `banReason`, `banExpires`
- `session` table: `impersonatedBy` (สำหรับ impersonate feature)

#### 10.2 ตรวจสอบ Server Config (`lib/auth.ts`)

ไฟล์ `lib/auth.ts` ของเราได้เพิ่ม `admin()` plugin ไว้แล้ว:

```typescript
import { betterAuth } from "better-auth"
import { prismaAdapter } from "better-auth/adapters/prisma"
import { admin } from "better-auth/plugins"
import { prisma } from "@/lib/prisma"

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    emailAndPassword: {
        enabled: true,
    },
    plugins: [admin()],
    session: {
        expiresIn: 60 * 60 * 24 * 7, // 7 days
        updateAge: 60 * 60 * 24, // 1 day
    },
})
```

> **หมายเหตุ:** `admin()` plugin จะเปิด API endpoints ทั้งหมดที่อยู่ภายใต้ `/api/auth/admin/...` ให้อัตโนมัติ

#### 10.3 เพิ่ม Admin Client Plugin (`lib/auth-client.ts`)

เพื่อให้ฝั่ง Client เรียกใช้ API ของ admin ได้ ต้องเพิ่ม `adminClient` plugin:

```typescript
import { createAuthClient } from "better-auth/react"
import { adminClient } from "better-auth/client/plugins"

export const authClient = createAuthClient({
    baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:3000",
    plugins: [adminClient()],
})

export const {
    signIn,
    signUp,
    signOut,
    useSession,
} = authClient
```

หลังจากเพิ่ม `adminClient()` แล้ว สามารถเรียกใช้ผ่าน `authClient.admin.*` ได้:

```typescript
// ตัวอย่างการใช้งานฝั่ง Client
await authClient.admin.listUsers({ query: { limit: 10 } })
await authClient.admin.setRole({ userId: "xxx", role: "admin" })
await authClient.admin.banUser({ userId: "xxx", banReason: "Spam" })
await authClient.admin.createUser({ email: "...", password: "...", name: "...", role: "user" })
```

#### 10.4 สร้าง Seed Script — ตั้งค่า Admin เริ่มต้น

ขั้นตอนนี้สำคัญมาก: ระบบ RBAC ต้องมี Admin คนแรกเพื่อจัดการ user อื่นได้

**ขั้นตอน:**
1. สมัครสมาชิกปกติผ่านหน้า `/auth/signup`
2. เพิ่ม `ADMIN_EMAIL` ใน `.env`:
   ```
   ADMIN_EMAIL="admin@ainative.com"
   ```
3. รัน seed script เพื่ออัปเดต role เป็น admin

**สร้างไฟล์ `prisma/seed.ts`:**

```typescript
// Seed script: สร้าง Admin เริ่มต้น
// ใช้: pnpx tsx --env-file=.env prisma/seed.ts

import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "../app/generated/prisma/client"

const connectionString = process.env.DATABASE_URL!

async function main() {
    const adapter = new PrismaPg({ connectionString })
    const prisma = new PrismaClient({ adapter })

    const adminEmail = process.env.ADMIN_EMAIL || "admin@ainative.com"

    console.log(`\n🔍 Looking for user with email: ${adminEmail}`)

    // ค้นหา user ที่มีอีเมลตรงกัน
    const existingUser = await prisma.user.findUnique({
        where: { email: adminEmail },
    })

    if (existingUser) {
        // ถ้า user มีอยู่แล้ว → อัปเดต role เป็น admin
        if (existingUser.role === "admin") {
            console.log(`✅ User "${existingUser.name}" is already an admin.`)
        } else {
            const updated = await prisma.user.update({
                where: { email: adminEmail },
                data: { role: "admin" },
            })
            console.log(`✅ Updated "${updated.name}" (${updated.email}) role to "admin"`)
        }
    } else {
        console.log(`⚠️  No user found with email: ${adminEmail}`)
        console.log(``)
        console.log(`   Please do one of the following:`)
        console.log(`   1. Sign up at http://localhost:3000/auth/signup with this email`)
        console.log(`   2. Or set ADMIN_EMAIL in .env to an existing user's email`)
        console.log(`   Then run this seed script again: npx tsx prisma/seed.ts`)
    }

    await prisma.$disconnect()
}

main().catch((e) => {
    console.error("❌ Seed failed:", e)
    process.exit(1)
})
```

**วิธีรัน:**

```bash
# รัน seed script
pnpx tsx --env-file=.env prisma/seed.ts
```

#### 10.5 สร้าง Admin API Route (Custom) สำหรับเปลี่ยน Role

นอกจาก Better Auth จะมี `/api/auth/admin/set-role` ให้แล้ว เราสามารถสร้าง custom route เพิ่มเพื่อ validation เพิ่มเติมได้:

สร้างไฟล์ `app/api/admin/change-role/route.ts`:

```typescript
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { headers } from "next/headers"
import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
    // 1. ตรวจสอบว่าผู้ใช้ล็อกอินอยู่
    const session = await auth.api.getSession({
        headers: await headers(),
    })

    if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // 2. ตรวจสอบว่าเป็น Admin
    if (session.user.role !== "admin") {
        return NextResponse.json(
            { error: "Forbidden: Admin access required" },
            { status: 403 }
        )
    }

    // 3. อ่านข้อมูลจาก request body
    const { userId, newRole } = await request.json()

    if (!userId || !newRole) {
        return NextResponse.json(
            { error: "Missing userId or newRole" },
            { status: 400 }
        )
    }

    // 4. ตรวจสอบว่า role ที่ส่งมาถูกต้อง
    const validRoles = ["user", "manager", "admin"]
    if (!validRoles.includes(newRole)) {
        return NextResponse.json(
            { error: "Invalid role. Must be 'user', 'manager', or 'admin'" },
            { status: 400 }
        )
    }

    // 5. อัปเดต role ใน database
    try {
        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: { role: newRole },
        })

        return NextResponse.json({
            message: `Role updated to ${newRole}`,
            user: {
                id: updatedUser.id,
                name: updatedUser.name,
                email: updatedUser.email,
                role: updatedUser.role,
            },
        })
    } catch {
        return NextResponse.json(
            { error: "User not found or update failed" },
            { status: 404 }
        )
    }
}
```

#### 10.6 การตรวจสอบสิทธิ์ใน Server Component

```tsx
// ตัวอย่างหน้า Admin Only
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

export default async function AdminPage() {
    const session = await auth.api.getSession({
        headers: await headers(),
    })

    if (!session || session.user.role !== "admin") {
        redirect("/dashboard") // redirect กลับไป Dashboard ถ้าไม่ใช่ Admin
    }

    return (
        <div>
            <h1>Admin Panel</h1>
            <p>Welcome, {session.user.name} (Admin)</p>
        </div>
    )
}
```

#### 10.7 สรุป Better Auth Admin Plugin APIs

| Method | Endpoint | Client Function | คำอธิบาย |
|--------|----------|-----------------|----------|
| POST | `/api/auth/admin/create-user` | `authClient.admin.createUser()` | สร้าง user ใหม่ |
| GET | `/api/auth/admin/list-users` | `authClient.admin.listUsers()` | ดู users ทั้งหมด (pagination) |
| POST | `/api/auth/admin/update-user` | `authClient.admin.updateUser()` | อัปเดตข้อมูล user (ชื่อ ฯลฯ) |
| POST | `/api/auth/admin/set-role` | `authClient.admin.setRole()` | เปลี่ยน role |
| POST | `/api/auth/admin/ban-user` | `authClient.admin.banUser()` | แบน user |
| POST | `/api/auth/admin/unban-user` | `authClient.admin.unbanUser()` | ปลดแบน user |
| POST | `/api/auth/admin/impersonate-user` | `authClient.admin.impersonateUser()` | เข้าใช้ในนาม user อื่น |
| POST | `/api/auth/admin/stop-impersonating` | `authClient.admin.stopImpersonating()` | หยุด impersonate |
| POST | `/api/auth/admin/remove-user` | `authClient.admin.removeUser()` | ลบ user |
| POST | `/api/auth/admin/set-user-password` | `authClient.admin.setUserPassword()` | เปลี่ยนรหัสผ่าน user |

> **ข้อสังเกต:**  
> - ทุก Admin API ต้อง login เป็น user ที่มี `role: "admin"` ก่อนถึงจะเรียกได้  
> - ถ้า role ไม่ใช่ admin จะได้ `403 Forbidden`  
> - เมื่อเรียกผ่าน `curl` ต้องส่ง `Origin` header เสมอ (Browser ส่งให้อัตโนมัติ)

#### 10.8 ทดสอบ RBAC ด้วย curl

> ติดตั้ง jq สำหรับอ่าน JSON ใน terminal:
```bash
# สำหรับ macOS
brew install jq

# สำหรับ Ubuntu/Debian
sudo apt install jq

# สำหรับ Windows (ผ่าน winget)
winget install jqlang.jq
```

> ⚠️ **สำคัญ:** ทุก curl command ที่เรียก Better Auth API ต้องเพิ่ม **`Origin` header** ด้วย
> เพราะ Better Auth บังคับตรวจสอบ Origin เพื่อป้องกัน CSRF attack
> ถ้าไม่ส่ง จะได้ error: `{"code":"MISSING_OR_NULL_ORIGIN","message":"Missing or null Origin"}`

**ทดสอบ list users (ต้อง login เป็น admin ก่อน):**

```bash
# 1. Login เพื่อเอา cookie
curl -c cookies.txt -X POST http://localhost:3000/api/auth/sign-in/email \
  -H "Content-Type: application/json" \
  -H "Origin: http://localhost:3000" \
  -d "{\"email\":\"admin@ainative.com\",\"password\":\"your-password\"}"

# 2. List users (ใช้ cookie ที่ได้)
curl -b cookies.txt \
  -H "Origin: http://localhost:3000" \
  http://localhost:3000/api/auth/admin/list-users | jq

# 3. เปลี่ยน role (ผ่าน Better Auth built-in API)
curl -b cookies.txt -X POST http://localhost:3000/api/auth/admin/set-role \
  -H "Content-Type: application/json" \
  -H "Origin: http://localhost:3000" \
  -d "{\"userId\":\"TARGET_USER_ID\",\"role\":\"admin\"}"

# 4. เปลี่ยน role (ผ่าน custom API — ไม่ต้องมี Origin เพราะเป็น Next.js Route Handler ไม่ใช่ Better Auth)
curl -b cookies.txt -X POST http://localhost:3000/api/admin/change-role \
  -H "Content-Type: application/json" \
  -d "{\"userId\":\"TARGET_USER_ID\",\"newRole\":\"admin\"}"

# 5. Ban user
curl -b cookies.txt -X POST http://localhost:3000/api/auth/admin/ban-user \
  -H "Content-Type: application/json" \
  -H "Origin: http://localhost:3000" \
  -d "{\"userId\":\"TARGET_USER_ID\",\"banReason\":\"Spam\",\"banExpiresIn\":3600}"

# 6. Unban user
curl -b cookies.txt -X POST http://localhost:3000/api/auth/admin/unban-user \
  -H "Content-Type: application/json" \
  -H "Origin: http://localhost:3000" \
  -d "{\"userId\":\"TARGET_USER_ID\"}"

# 7. Remove user
curl -b cookies.txt -X POST http://localhost:3000/api/auth/admin/remove-user \
  -H "Content-Type: application/json" \
  -H "Origin: http://localhost:3000" \
  -d "{\"userId\":\"TARGET_USER_ID\"}"

# 8. Set user password
curl -b cookies.txt -X POST http://localhost:3000/api/auth/admin/set-user-password \
  -H "Content-Type: application/json" \
  -H "Origin: http://localhost:3000" \
  -d "{\"userId\":\"TARGET_USER_ID\",\"newPassword\":\"new-secure-password\"}"
```

> **หมายเหตุ Windows CMD/PowerShell:**
> - **CMD:** ใช้ `\"` สำหรับ escape double-quotes ใน JSON (เหมือนตัวอย่างด้านบน)
> - **PowerShell:** ใช้ `Invoke-RestMethod` หรือ escape ด้วย backtick `` ` ``
> - แนะนำใช้ **Git Bash** หรือ **WSL** เพื่อให้ใช้ curl ได้เหมือน Linux/macOS

#### 10.9 Access Control ของ Better Auth

Access Control ในระบบของ Better Auth คือระบบควบคุมสิทธิ์การเข้าถึงที่ช่วยให้คุณจัดการได้ว่า ผู้ใช้คนไหนสามารถทำอะไรในระบบได้บ้าง โดยอ้างอิงจาก Role (บทบาท) ที่พวกเขาถืออยู่ เช่น `admin` หรือ `user` ซึ่งแต่ละ Role จะมีสิทธิ์ที่แตกต่างกันไปตามที่คุณกำหนดไว้ในระบบ RBAC (Role-Based Access Control) ของ Better Auth 

#### Access Control มีไว้เพื่ออะไร ?

มีไว้เพื่อบริหารจัดการความปลอดภัยและกำหนดขอบเขตการใช้งานของผู้ใช้แต่ละกลุ่ม เช่น:
- **จัดการสิทธิ์ตามบทบาท:** เพื่อระบุว่ากลุ่มผู้ใช้ เช่น admin หรือ user มีสิทธิ์เข้าถึงทรัพยากร (Resources) ต่างกัน.
- **ป้องกันการเข้าถึงที่ไม่ได้รับอนุญาต:** เช่น ป้องกันไม่ให้ผู้ใช้ทั่วไป (user) ลบข้อมูลผู้ใช้คนอื่น หรือเปลี่ยนรหัสผ่านของผู้อื่น
- **ความยืดหยุ่นในการขยายระบบ:** คุณสามารถสร้างบทบาทใหม่ ๆ (Custom Roles) ที่มีชุดสิทธิ์เฉพาะตัวตามความต้องการของธุรกิจได้

#### Access Control ทำหน้าที่อย่างไร ?
ระบบนี้ทำงานผ่านองค์ประกอบหลัก 3 ส่วน ดังนี้:

1. **การกำหนด Role และ Permission (การตั้งกฎ):**
คุณต้องสร้าง **Access Controller** เพื่อกำหนดว่าในระบบมีทรัพยากร (Resource) อะไรบ้าง และแต่ละทรัพยากรทำอะไร (Action) ได้บ้าง:
   - **Statement:** คือการประกาศชุดสิทธิ์ เช่น `project` สามารถทำ `create`, `share`, `update`, `delete` ได้
    - **Role:** คือการนำสิทธิ์เหล่านั้นมามอบให้บทบาทต่าง ๆ  เช่น `user` อาจได้สิทธิ์แค่ `create` ในขณะที่ `admin` ได้สิทธิ์ทั้ง `create` และ `update`

2. **การเชื่อมต่อกับระบบ (Integration):**
เมื่อกำหนดสิทธิ์เสร็จแล้ว คุณต้องส่งค่าบทบาทเหล่านั้นเข้าไปใน Admin Plugin ทั้งฝั่ง Server และ Client:
    - **Server:** ใช้ตรวจสอบสิทธิ์ก่อนทำรายการผ่าน API ใน `lib/auth.ts` คุณจะต้องเพิ่ม `admin()` plugin เพื่อให้ระบบรู้จักบทบาทและสิทธิ์ที่คุณกำหนด
    - **Client:** ใช้สำหรับควบคุมการแสดงผล UI เช่น ซ่อนปุ่ม "ลบ" หากผู้ใช้ไม่มีสิทธิ์ ใน `lib/auth-client.ts` คุณต้องเพิ่ม `adminClient()` plugin เพื่อให้สามารถเรียกใช้ API ที่เกี่ยวข้องกับการจัดการผู้ใช้และบทบาทได้

3. **การตรวจสอบสิทธิ์ (Execution):**
ะบบจะทำหน้าที่ตรวจสอบความถูกต้องผ่านฟังก์ชันต่าง ๆ:
    - **การเช็คจากตัวผู้ใช้** (`hasPermission`): ตรวจสอบว่า `userId` นั้น ๆ มีสิทธิ์ตามที่ระบุหรือไม่
    - **การเช็คจากบทบาท** (`checkRolePermission`): ตรวจสอบว่าบทบาทนั้น ๆ (เช่น `admin`) มีสิทธิ์ทำ Action ที่ต้องการหรือไม่ โดยไม่ต้องติดต่อ Server (ทำงานแบบ Synchronous)

#### 10.10 การออกแบบระบบ Access Control ด้วย Better Auth
การออกแบบระบบ **Access Control** ด้วย **Better Auth** สำหรับ Next.js โดยใช้ Prisma และ PostgreSQL นั้น จะเริ่มต้นจากการนิยามสิทธิ์ (Permissions) และสร้างบทบาท (Roles) ในไฟล์แยกต่างหากเพื่อให้เรียกใช้งานได้ทั้งฝั่ง Server และ Client

กำหนดขั้นตอนการเขียนโค้ดแบ่งตามสิทธิ์:
- **Admin:** มีสิทธิ์เต็มที่ในการจัดการผู้ใช้และบทบาท เช่น สร้างผู้ใช้ใหม่, เปลี่ยนบทบาท, แบนผู้ใช้ และ (Create, Read, Update, Delete)
- **Manager:** เรียกดู (Read), เพิ่ม (Create), แก้ไข (Update) แต่ ลบ (Delete) ไม่ได้ และไม่มีสิทธิ์จัดการผู้ใช้คนอื่น
- **User:** มีสิทธิ์จำกัด เช่น แก้ไขข้อมูลตัวเองได้ (Update) เพิ่ม (Create) และเรียกดู (Read) ได้เท่านั้น

#####  10.10.1 สร้างไฟล์นิยามสิทธิ์ (`lib/permissions.ts`)
เราจะใช้ `createAccessControl` เพื่อกำหนดทรัพยากร (เช่น project หรือ content) และสร้างบทบาททั้ง 3 ระดับ

สร้างไฟล์ `lib/permissions.ts`:

```typescript
import { createAccessControl } from "better-auth/plugins/access"
import { defaultStatements, adminAc } from "better-auth/plugins/admin/access"

// 1. กำหนด Actions ที่ทำได้ในระบบ
export const statement = {
    ...defaultStatements, 
    project: ["create", "read", "update", "delete"], 
} as const 

export const ac = createAccessControl(statement) 

// 2. สร้าง Role ตามเงื่อนไขของคุณ
export const user = ac.newRole({ 
    project: ["create", "read"], 
}) 

export const manager = ac.newRole({ 
    project: ["create", "read", "update"], 
}) 

export const admin = ac.newRole({
    project: ["create", "read", "update", "delete"],
    ...adminAc.statements, // ให้สิทธิ์จัดการ User/Session มาตรฐานของ Admin ด้วย
})
```

##### 10.10.2 ตั้งค่าใน Better Auth Server (`lib/auth.ts`)

แก้ไข `lib/auth.ts` เพื่อเพิ่ม Access Control Plugin และส่งค่า Role ที่เราสร้างขึ้นไป:

```typescript
...

import { admin as adminPlugin } from "better-auth/plugins"
import { ac, admin, manager, user } from "@/lib/permissions"

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    ...
    plugins: [
        adminPlugin({
            ac,
            roles: {
                admin,
                manager,
                user
            }
        })
    ],
    ...
})
```

##### 10.10.3 ตั้งค่าที่ Client (`lib/auth-client.ts`)
เพื่อให้ฝั่ง Frontend สามารถเช็คสิทธิ์เพื่อซ่อน/แสดงปุ่มได้ทันที
```typescript
import { createAuthClient } from "better-auth/react"
import { adminClient } from "better-auth/client/plugins"
import { ac, admin, manager, user } from "./permissions"

export const authClient = createAuthClient({
    baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:3000",
    plugins: [
        adminClient({
            ac,
            roles: {
                admin,
                manager,
                user
            }
        })
    ],
})

export const {
    signIn,
    signUp,
    signOut,
    useSession,
} = authClient
```

##### 10.10.4 นำ RBAC ไปใช้กับ Sidebar — จำกัดเมนูตาม Role

เราจะนำ role ของผู้ใช้จาก `useSession()` มากรองเมนู Sidebar ให้แสดงเฉพาะที่ role นั้นมีสิทธิ์เห็น:

| Role | เมนูที่เห็น |
|------|------------|
| `admin` | Dashboard, AI & Data, Management, Admin, Help |
| `manager` | Dashboard, AI & Data, Management, Help |
| `user` | Dashboard, AI & Data, Help |

**ขั้นตอนที่ 1: เพิ่ม `allowedRoles` ใน sidebar-data.ts**

```typescript
// app/(main)/_components/sidebar/sidebar-data.ts
import {
    LayoutDashboard,
    PanelsTopLeft,
    LibraryBig,
    Users,
    Component,
    Settings,
    MessageCircle,
    MessagesSquare,
    HelpCircle,
    ClipboardList,
    type LucideIcon,
} from "lucide-react"

export interface NavItemType {
    title: string
    href: string
    icon: LucideIcon
    badge?: string
}

export interface NavSectionType {
    title?: string
    items: NavItemType[]
    allowedRoles?: string[]  // ถ้าไม่กำหนด = ทุก role เห็น
}

export const sidebarData: NavSectionType[] = [
    {
        // Dashboard — ทุก role เห็น (ไม่มี allowedRoles)
        items: [
            { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
        ],
    },
    {
        // AI & Data — ทุก role เห็น
        title: "AI & Data",
        items: [
            { title: "Chat", href: "/chat", icon: MessageCircle },
        ],
    },
    {
        // Management — เฉพาะ admin และ manager
        title: "Management",
        items: [
            { title: "Projects", href: "/management/projects", icon: PanelsTopLeft },
            { title: "Teams", href: "/management/teams", icon: Component },
            { title: "Leads", href: "/management/lead", icon: ClipboardList },
        ],
        allowedRoles: ["admin", "manager"],
    },
    {
        // Admin — เฉพาะ admin เท่านั้น
        title: "Admin",
        items: [
            { title: "Users", href: "/admin/users", icon: Users },
            { title: "Knowledge", href: "/admin/knowledge", icon: LibraryBig },
            { title: "LINE Groups", href: "/admin/line-groups", icon: MessagesSquare },
            { title: "Settings", href: "/admin/settings", icon: Settings },
        ],
        allowedRoles: ["admin"],
    },
]

// Help — ทุก role เห็น (bottom nav แยกจาก sidebarData)
export const bottomNavItems: NavItemType[] = [
    { title: "Help", href: "/help", icon: HelpCircle },
]
```

**ขั้นตอนที่ 2: กรอง section ตาม role ใน sidebar.tsx**

```tsx
// app/(main)/_components/sidebar/sidebar.tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { PanelLeftClose, PanelLeft, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import { useSession } from "@/lib/auth-client"
import { sidebarData, bottomNavItems } from "./sidebar-data"
import { NavSection } from "./nav-section"
import { NavItem } from "./nav-item"

interface SidebarProps {
    className?: string
}

export function Sidebar({ className }: SidebarProps) {
    const [collapsed, setCollapsed] = useState(false)
    const { data: session } = useSession()
    const userRoles = ((session?.user as { role?: string })?.role || "user").split(",").map((r) => r.trim())

    // กรอง section ตาม role ของผู้ใช้ (รองรับ multi-role)
    const filteredSections = sidebarData.filter(
        (section) => !section.allowedRoles || section.allowedRoles.some((r) => userRoles.includes(r))
    )

    return (
        <aside ...>
            {/* ... header ... */}

            {/* Main Navigation — ใช้ filteredSections แทน sidebarData */}
            <div className="flex-1 overflow-y-auto">
                <div className={cn("py-4", collapsed ? "px-1" : "px-3")}>
                    <div className="space-y-2">
                        {filteredSections.map((section, index) => (
                            <NavSection
                                key={index}
                                section={section}
                                collapsed={collapsed}
                                defaultOpen={true}
                            />
                        ))}
                    </div>

                    {/* Bottom Navigation — ทุก role เห็น */}
                    <div className="mt-6 border-t border-border pt-4">
                        <nav className="space-y-1">
                            {bottomNavItems.map((item) => (
                                <NavItem key={item.href} item={item} collapsed={collapsed} />
                            ))}
                        </nav>
                    </div>
                </div>
            </div>
        </aside>
    )
}
```

**หลักการทำงาน:**
1. `useSession()` ดึง session ปัจจุบันที่มี `user.role` (เก็บเป็น comma-separated string เช่น `"user,manager"`)
2. `userRoles` แยก role string ออกเป็น array เช่น `["user", "manager"]`
3. `filteredSections` กรอง `sidebarData` — ถ้า section ไม่มี `allowedRoles` จะแสดงทุก role, ถ้ามีจะเช็คว่า role ใดก็ตามของผู้ใช้อยู่ใน `allowedRoles` หรือไม่ (ใช้ `.some()`)
4. `bottomNavItems` (Help) ไม่ผ่าน filter จึงแสดงทุก role เสมอ

> **หมายเหตุ:** การซ่อนเมนูฝั่ง UI เป็นเพียง **UI-level protection** เท่านั้น ต้องมี **Server-side protection** (ตรวจ role ใน API Route / Server Component) ด้วยเสมอ เพื่อป้องกันการเข้าถึงผ่าน URL โดยตรง

##### 10.10.5 สร้างหน้าจัดการผู้ใช้ (Admin Only)

> **📌 Multi-Role Support:** Better Auth รองรับการกำหนดหลาย role ให้ผู้ใช้คนเดียว โดยเก็บเป็น comma-separated string เช่น `"user,manager"` 
> ตัวอย่าง: ผู้ใช้คนหนึ่งสามารถเป็นทั้ง `user` และ `manager` พร้อมกันได้ ทำให้เห็นเมนูทั้งของ user และ manager ใน sidebar

สร้างหน้า Admin Users Management ที่ครอบคลุมทุก API ของ Better Auth Admin Plugin:

| ฟีเจอร์ | API ที่ใช้ | UI |
|---------|----------|-----|
| สร้างผู้ใช้ | `authClient.admin.createUser()` | Modal form (ชื่อ, อีเมล, รหัสผ่าน, role) |
| แสดงรายการผู้ใช้ | `authClient.admin.listUsers()` | ตาราง + pagination + ค้นหาด้วยอีเมล |
| แก้ไขข้อมูลผู้ใช้ | `authClient.admin.updateUser()` | Modal แก้ไขชื่อ |
| เปลี่ยน Role | `authClient.admin.setRole()` | Modal เลือก role แบบ checkbox (เลือกได้หลาย role) |
| แบน/ปลดแบน | `authClient.admin.banUser()` / `unbanUser()` | Modal ระบุเหตุผล + ระยะเวลา / ปุ่ม unban ใน dropdown |
| Impersonate | `authClient.admin.impersonateUser()` | เข้าใช้ในนาม user อื่น + banner บอกสถานะ |
| ลบผู้ใช้ | `authClient.admin.removeUser()` | Modal ยืนยันก่อนลบ |
| เปลี่ยนรหัสผ่าน | `authClient.admin.setUserPassword()` | Modal กรอกรหัสผ่านใหม่ |

**โครงสร้างไฟล์:**

```
app/(main)/admin/users/
├── page.tsx              ← Server Component (ตรวจ admin role → redirect)
└── UsersManagement.tsx   ← Client Component (UI ทั้งหมด)
```

**ขั้นตอนที่ 1: สร้าง Server Page พร้อม Role Guard**

สร้างไฟล์ `app/(main)/admin/users/page.tsx`:

```tsx
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import UsersManagement from "./UsersManagement"

export const metadata = {
    title: "User Management | Admin",
}

export default async function AdminUsersPage() {
    const session = await auth.api.getSession({
        headers: await headers(),
    })

    // ถ้าไม่ใช่ Admin → redirect กลับ Dashboard (รองรับ multi-role)
    if (!session) {
        redirect("/dashboard")
    }

    const userRoles = (session.user.role ?? "user").split(",").map((r: string) => r.trim())
    if (!userRoles.includes("admin")) {
        redirect("/dashboard")
    }

    return <UsersManagement />
}
```

**ขั้นตอนที่ 2: สร้าง Client Component**

สร้างไฟล์ `app/(main)/admin/users/UsersManagement.tsx`:

```tsx
"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { authClient, useSession } from "@/lib/auth-client"
import {
    Users,
    Plus,
    Shield,
    ShieldAlert,
    Ban,
    Trash2,
    Key,
    Pencil,
    UserCheck,
    UserX,
    Search,
    ChevronLeft,
    ChevronRight,
    MoreHorizontal,
    X,
    Loader2,
} from "lucide-react"
import { cn } from "@/lib/utils"

// ============================================================
// Types
// ============================================================
interface User {
    id: string
    name: string
    email: string
    image: string | null
    role: string
    banned: boolean
    banReason: string | null
    banExpires: string | null
    createdAt: string
}

const ALL_ROLES = ["user", "manager", "admin"] as const
type RoleType = (typeof ALL_ROLES)[number]

type ModalType =
    | "create"
    | "editUser"
    | "setRole"
    | "ban"
    | "setPassword"
    | "delete"
    | null

// ============================================================
// Main Component
// ============================================================
export default function UsersManagement() {
    const { data: session } = useSession()

    // ── State ────────────────────────────────────────────────
    const [users, setUsers] = useState<User[]>([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState("")
    const [page, setPage] = useState(1)
    const [totalUsers, setTotalUsers] = useState(0)
    const limit = 10

    // Modal
    const [modal, setModal] = useState<ModalType>(null)
    const [selectedUser, setSelectedUser] = useState<User | null>(null)
    const [actionLoading, setActionLoading] = useState(false)
    const [actionError, setActionError] = useState("")
    const [actionSuccess, setActionSuccess] = useState("")

    // Dropdown
    const [openDropdown, setOpenDropdown] = useState<string | null>(null)
    const [dropdownPos, setDropdownPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 })
    const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({})

    // Form fields
    const [formName, setFormName] = useState("")
    const [formEmail, setFormEmail] = useState("")
    const [formPassword, setFormPassword] = useState("")
    const [formRoles, setFormRoles] = useState<RoleType[]>(["user"])
    const [formBanReason, setFormBanReason] = useState("")
    const [formBanDuration, setFormBanDuration] = useState<number>(0) // 0 = ถาวร, อื่นๆ = วินาที

    // ── Fetch Users ──────────────────────────────────────────
    const fetchUsers = useCallback(async () => {
        setLoading(true)
        try {
            const res = await authClient.admin.listUsers({
                query: {
                    limit,
                    offset: (page - 1) * limit,
                    ...(search
                        ? {
                              searchField: "email",
                              searchValue: search,
                              searchOperator: "contains" as const,
                          }
                        : {}),
                },
            })

            if (res.data) {
                setUsers(res.data.users as unknown as User[])
                setTotalUsers(res.data.total)
            }
        } catch {
            console.error("Failed to fetch users")
        } finally {
            setLoading(false)
        }
    }, [page, search])

    useEffect(() => {
        fetchUsers()
    }, [fetchUsers])

    const totalPages = Math.ceil(totalUsers / limit)

    // ── Helpers ──────────────────────────────────────────────
    const resetForm = () => {
        setFormName("")
        setFormEmail("")
        setFormPassword("")
        setFormRoles(["user"])
        setFormBanReason("")
        setFormBanDuration(0)
        setActionError("")
        setActionSuccess("")
    }

    const openModal = (type: ModalType, user?: User) => {
        resetForm()
        setModal(type)
        if (user) {
            setSelectedUser(user)
            setFormRoles(user.role.split(",").map((r) => r.trim()) as RoleType[])
            if (type === "editUser") {
                setFormName(user.name)
            }
        }
    }

    const closeModal = () => {
        setModal(null)
        setSelectedUser(null)
        resetForm()
    }

    const showSuccess = (msg: string) => {
        setActionSuccess(msg)
        setTimeout(() => setActionSuccess(""), 3000)
    }

    // ── Actions ──────────────────────────────────────────────
    const handleCreateUser = async () => {
        setActionLoading(true)
        setActionError("")
        try {
            const res = await authClient.admin.createUser({
                name: formName,
                email: formEmail,
                password: formPassword,
                role: formRoles.length === 1 ? formRoles[0] : formRoles,
            })
            if (res.error) throw new Error(res.error.message ?? "Create failed")
            closeModal()
            showSuccess("สร้างผู้ใช้ใหม่สำเร็จ")
            fetchUsers()
        } catch (err: unknown) {
            setActionError(err instanceof Error ? err.message : "เกิดข้อผิดพลาด")
        } finally {
            setActionLoading(false)
        }
    }

    const handleUpdateUser = async () => {
        if (!selectedUser) return
        setActionLoading(true)
        setActionError("")
        try {
            const res = await authClient.admin.updateUser({
                userId: selectedUser.id,
                data: { name: formName },
            })
            if (res.error) throw new Error(res.error.message ?? "Update failed")
            closeModal()
            showSuccess("อัปเดตข้อมูลผู้ใช้สำเร็จ")
            fetchUsers()
        } catch (err: unknown) {
            setActionError(err instanceof Error ? err.message : "เกิดข้อผิดพลาด")
        } finally {
            setActionLoading(false)
        }
    }

    const handleSetRole = async () => {
        if (!selectedUser) return
        setActionLoading(true)
        setActionError("")
        try {
            const res = await authClient.admin.setRole({
                userId: selectedUser.id,
                role: formRoles.length === 1 ? formRoles[0] : formRoles,
            })
            if (res.error) throw new Error(res.error.message ?? "Set role failed")
            closeModal()
            showSuccess(`เปลี่ยน role เป็น "${formRoles.join(", ")}" สำเร็จ`)
            fetchUsers()
        } catch (err: unknown) {
            setActionError(err instanceof Error ? err.message : "เกิดข้อผิดพลาด")
        } finally {
            setActionLoading(false)
        }
    }

    const handleBanUser = async () => {
        if (!selectedUser) return
        setActionLoading(true)
        setActionError("")
        try {
            const res = await authClient.admin.banUser({
                userId: selectedUser.id,
                banReason: formBanReason || undefined,
                ...(formBanDuration > 0 ? { banExpiresIn: formBanDuration } : {}),
            })
            if (res.error) throw new Error(res.error.message ?? "Ban failed")
            closeModal()
            showSuccess("แบนผู้ใช้สำเร็จ")
            fetchUsers()
        } catch (err: unknown) {
            setActionError(err instanceof Error ? err.message : "เกิดข้อผิดพลาด")
        } finally {
            setActionLoading(false)
        }
    }

    const handleUnbanUser = async (user: User) => {
        try {
            const res = await authClient.admin.unbanUser({
                userId: user.id,
            })
            if (res.error) throw new Error(res.error.message ?? "Unban failed")
            showSuccess("ปลดแบนผู้ใช้สำเร็จ")
            fetchUsers()
        } catch {
            console.error("Unban failed")
        }
    }

    const handleSetPassword = async () => {
        if (!selectedUser) return
        setActionLoading(true)
        setActionError("")
        try {
            const res = await authClient.admin.setUserPassword({
                userId: selectedUser.id,
                newPassword: formPassword,
            })
            if (res.error) throw new Error(res.error.message ?? "Set password failed")
            closeModal()
            showSuccess("เปลี่ยนรหัสผ่านสำเร็จ")
        } catch (err: unknown) {
            setActionError(err instanceof Error ? err.message : "เกิดข้อผิดพลาด")
        } finally {
            setActionLoading(false)
        }
    }

    const handleDeleteUser = async () => {
        if (!selectedUser) return
        setActionLoading(true)
        setActionError("")
        try {
            const res = await authClient.admin.removeUser({
                userId: selectedUser.id,
            })
            if (res.error) throw new Error(res.error.message ?? "Delete failed")
            closeModal()
            showSuccess("ลบผู้ใช้สำเร็จ")
            fetchUsers()
        } catch (err: unknown) {
            setActionError(err instanceof Error ? err.message : "เกิดข้อผิดพลาด")
        } finally {
            setActionLoading(false)
        }
    }

    const handleImpersonate = async (user: User) => {
        try {
            const res = await authClient.admin.impersonateUser({
                userId: user.id,
            })
            if (res.error) throw new Error(res.error.message ?? "Impersonate failed")
            window.location.href = "/dashboard"
        } catch {
            console.error("Impersonate failed")
        }
    }

    const handleStopImpersonating = async () => {
        try {
            await authClient.admin.stopImpersonating()
            window.location.href = "/admin/users"
        } catch {
            console.error("Stop impersonating failed")
        }
    }

    // ── Role badge ───────────────────────────────────────────
    const RoleBadge = ({ role }: { role: string }) => {
        const colors: Record<string, string> = {
            admin: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
            manager:
                "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
            user: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
        }
        const iconMap: Record<string, React.ReactNode> = {
            admin: <ShieldAlert className="h-3 w-3" />,
            manager: <Shield className="h-3 w-3" />,
            user: <UserCheck className="h-3 w-3" />,
        }
        const roles = role.split(",").map((r) => r.trim())
        return (
            <div className="flex flex-wrap gap-1">
                {roles.map((r) => (
                    <span
                        key={r}
                        className={cn(
                            "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
                            colors[r] ?? "bg-gray-100 text-gray-700"
                        )}
                    >
                        {iconMap[r]}
                        {r}
                    </span>
                ))}
            </div>
        )
    }

    // ── Role Checkbox Toggle ─────────────────────────────────
    const toggleRole = (role: RoleType) => {
        setFormRoles((prev) => {
            if (prev.includes(role)) {
                // ต้องเหลืออย่างน้อย 1 role
                if (prev.length <= 1) return prev
                return prev.filter((r) => r !== role)
            }
            return [...prev, role]
        })
    }

    const RoleCheckboxes = () => (
        <div className="flex flex-col gap-2">
            {ALL_ROLES.map((role) => (
                <label
                    key={role}
                    className="flex items-center gap-2 cursor-pointer rounded-lg border border-gray-200 dark:border-gray-600 px-3 py-2 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                    <input
                        type="checkbox"
                        checked={formRoles.includes(role)}
                        onChange={() => toggleRole(role)}
                        className="h-4 w-4 rounded border-gray-300 dark:border-gray-600 text-primary accent-primary"
                    />
                    <RoleBadge role={role} />
                </label>
            ))}
        </div>
    )

    // ── Impersonation Banner ─────────────────────────────────
    // impersonatedBy อยู่ใน session object (ไม่ใช่ user)
    const isImpersonating = !!(session?.session as { impersonatedBy?: string } | undefined)?.impersonatedBy

    // ══════════════════════════════════════════════════════════
    // RENDER
    // ══════════════════════════════════════════════════════════
    return (
        <div className="space-y-6">
            {/* Impersonation Banner */}
            {isImpersonating && (
                <div className="flex items-center justify-between rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 dark:border-amber-700 dark:bg-amber-900/20">
                    <div className="flex items-center gap-2 text-sm text-amber-800 dark:text-amber-300">
                        <UserX className="h-4 w-4" />
                        <span>
                            กำลังเข้าใช้งานในนามผู้ใช้คนอื่น (Impersonating)
                        </span>
                    </div>
                    <button
                        onClick={handleStopImpersonating}
                        className="rounded-md bg-amber-600 px-3 py-1 text-xs font-medium text-white hover:bg-amber-700 transition-colors cursor-pointer"
                    >
                        หยุด Impersonate
                    </button>
                </div>
            )}

            {/* Success Message */}
            {actionSuccess && (
                <div className="rounded-lg border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-700 dark:bg-green-900/20 dark:text-green-300">
                    ✅ {actionSuccess}
                </div>
            )}

            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                        <Users className="h-6 w-6" />
                        จัดการผู้ใช้
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        ทั้งหมด {totalUsers} คน
                    </p>
                </div>
                <button
                    onClick={() => openModal("create")}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-blue-700 transition-colors cursor-pointer"
                >
                    <Plus className="h-4 w-4" />
                    สร้างผู้ใช้ใหม่
                </button>
            </div>

            {/* Search */}
            <div className="relative max-w-sm">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                    type="text"
                    placeholder="ค้นหาด้วยอีเมล..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value)
                        setPage(1)
                    }}
                    className="h-9 w-full rounded-md border border-input bg-transparent pl-9 pr-3 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                />
            </div>

            {/* Table */}
            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-border bg-muted/50">
                                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                                    ผู้ใช้
                                </th>
                                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                                    Role
                                </th>
                                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                                    สถานะ
                                </th>
                                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                                    สมัครเมื่อ
                                </th>
                                <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                                    จัดการ
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="px-4 py-12 text-center text-muted-foreground"
                                    >
                                        <Loader2 className="mx-auto h-6 w-6 animate-spin" />
                                    </td>
                                </tr>
                            ) : users.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="px-4 py-12 text-center text-muted-foreground"
                                    >
                                        ไม่พบผู้ใช้
                                    </td>
                                </tr>
                            ) : (
                                users.map((user) => (
                                    <tr
                                        key={user.id}
                                        className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                                    >
                                        {/* User info */}
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-3">
                                                {user.image ? (
                                                    <img
                                                        src={user.image}
                                                        alt={user.name}
                                                        className="h-8 w-8 rounded-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-purple-500 to-indigo-600 text-xs font-bold text-white">
                                                        {user.name
                                                            ?.split(" ")
                                                            .map((w) => w[0])
                                                            .join("")
                                                            .toUpperCase()
                                                            .slice(0, 2) || "?"}
                                                    </div>
                                                )}
                                                <div>
                                                    <p className="font-medium text-foreground">
                                                        {user.name}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {user.email}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Role */}
                                        <td className="px-4 py-3">
                                            <RoleBadge role={user.role} />
                                        </td>

                                        {/* Status */}
                                        <td className="px-4 py-3">
                                            {user.banned ? (
                                                <div>
                                                    <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-700 dark:bg-red-900/30 dark:text-red-400">
                                                        <Ban className="h-3 w-3" />
                                                        Banned
                                                    </span>
                                                    {user.banExpires && (
                                                        <p className="mt-1 text-[10px] text-muted-foreground">
                                                            หมดเวลา: {new Date(user.banExpires).toLocaleString("th-TH", { dateStyle: "short", timeStyle: "short" })}
                                                        </p>
                                                    )}
                                                </div>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700 dark:bg-green-900/30 dark:text-green-400">
                                                    <UserCheck className="h-3 w-3" />
                                                    Active
                                                </span>
                                            )}
                                        </td>

                                        {/* Created  */}
                                        <td className="px-4 py-3 text-muted-foreground">
                                            {new Date(
                                                user.createdAt
                                            ).toLocaleDateString("th-TH", {
                                                year: "numeric",
                                                month: "short",
                                                day: "numeric",
                                            })}
                                        </td>

                                        {/* Actions dropdown */}
                                        <td className="px-4 py-3 text-right">
                                            <div className="relative inline-block">
                                                <button
                                                    ref={(el) => { btnRefs.current[user.id] = el }}
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        if (openDropdown === user.id) {
                                                            setOpenDropdown(null)
                                                        } else {
                                                            const rect = btnRefs.current[user.id]?.getBoundingClientRect()
                                                            if (rect) {
                                                                setDropdownPos({
                                                                    top: rect.bottom + 4,
                                                                    left: rect.right - 192, // w-48 = 12rem = 192px
                                                                })
                                                            }
                                                            setOpenDropdown(user.id)
                                                        }
                                                    }}
                                                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
                                                >
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-between border-t border-border px-4 py-3">
                        <p className="text-xs text-muted-foreground">
                            หน้า {page} จาก {totalPages}
                        </p>
                        <div className="flex gap-1">
                            <button
                                disabled={page <= 1}
                                onClick={() => setPage(page - 1)}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-input text-muted-foreground hover:bg-accent disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                            >
                                <ChevronLeft className="h-4 w-4" />
                            </button>
                            <button
                                disabled={page >= totalPages}
                                onClick={() => setPage(page + 1)}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-input text-muted-foreground hover:bg-accent disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                            >
                                <ChevronRight className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Actions Dropdown (rendered outside table to avoid overflow clipping) */}
            {openDropdown && (() => {
                const user = users.find((u) => u.id === openDropdown)
                if (!user) return null
                return (
                    <>
                        {/* Invisible backdrop — click to close */}
                        <div
                            className="fixed inset-0 z-40"
                            onClick={() => setOpenDropdown(null)}
                        />
                        <div
                            className="fixed z-50 w-48 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-1 text-left shadow-lg"
                            style={{ top: dropdownPos.top, left: dropdownPos.left }}
                        >
                                                        <DropdownItem
                                                            icon={Pencil}
                                                            label="แก้ไขข้อมูล"
                                                            onClick={() => {
                                                                setOpenDropdown(
                                                                    null
                                                                )
                                                                openModal(
                                                                    "editUser",
                                                                    user
                                                                )
                                                            }}
                                                        />
                                                        <DropdownItem
                                                            icon={Shield}
                                                            label="เปลี่ยน Role"
                                                            onClick={() => {
                                                                setOpenDropdown(
                                                                    null
                                                                )
                                                                openModal(
                                                                    "setRole",
                                                                    user
                                                                )
                                                            }}
                                                        />
                                                        <DropdownItem
                                                            icon={Key}
                                                            label="เปลี่ยนรหัสผ่าน"
                                                            onClick={() => {
                                                                setOpenDropdown(
                                                                    null
                                                                )
                                                                openModal(
                                                                    "setPassword",
                                                                    user
                                                                )
                                                            }}
                                                        />
                                                        {user.banned ? (
                                                            <DropdownItem
                                                                icon={UserCheck}
                                                                label="ปลดแบน"
                                                                onClick={() => {
                                                                    setOpenDropdown(
                                                                        null
                                                                    )
                                                                    handleUnbanUser(
                                                                        user
                                                                    )
                                                                }}
                                                            />
                                                        ) : (
                                                            <DropdownItem
                                                                icon={Ban}
                                                                label="แบนผู้ใช้"
                                                                className="text-amber-600 dark:text-amber-400"
                                                                onClick={() => {
                                                                    setOpenDropdown(
                                                                        null
                                                                    )
                                                                    openModal(
                                                                        "ban",
                                                                        user
                                                                    )
                                                                }}
                                                            />
                                                        )}
                                                        <DropdownItem
                                                            icon={UserX}
                                                            label="Impersonate"
                                                            onClick={() => {
                                                                setOpenDropdown(
                                                                    null
                                                                )
                                                                handleImpersonate(
                                                                    user
                                                                )
                                                            }}
                                                        />
                                                        <div className="my-1 border-t border-border" />
                                                        <DropdownItem
                                                            icon={Trash2}
                                                            label="ลบผู้ใช้"
                                                            className="text-red-600 dark:text-red-400"
                                                            onClick={() => {
                                                                setOpenDropdown(
                                                                    null
                                                                )
                                                                openModal(
                                                                    "delete",
                                                                    user
                                                                )
                                                            }}
                                                        />
                        </div>
                    </>
                )
            })()}

            {/* ═══════ MODALS ═══════ */}

            {/* Create User Modal */}
            {modal === "create" && (
                <Modal title="สร้างผู้ใช้ใหม่" onClose={closeModal}>
                    <div className="space-y-4">
                        <FormField
                            label="ชื่อ"
                            value={formName}
                            onChange={setFormName}
                            placeholder="ชื่อผู้ใช้"
                        />
                        <FormField
                            label="อีเมล"
                            type="email"
                            value={formEmail}
                            onChange={setFormEmail}
                            placeholder="email@example.com"
                        />
                        <FormField
                            label="รหัสผ่าน"
                            type="password"
                            value={formPassword}
                            onChange={setFormPassword}
                            placeholder="อย่างน้อย 8 ตัวอักษร"
                        />
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-foreground">
                                Role (เลือกได้หลาย role)
                            </label>
                            <RoleCheckboxes />
                        </div>
                        {actionError && <ErrorMsg msg={actionError} />}
                        <ModalActions
                            loading={actionLoading}
                            confirmLabel="สร้างผู้ใช้"
                            onCancel={closeModal}
                            onConfirm={handleCreateUser}
                        />
                    </div>
                </Modal>
            )}

            {/* Edit User Modal */}
            {modal === "editUser" && selectedUser && (
                <Modal
                    title={`แก้ไขข้อมูล — ${selectedUser.name}`}
                    onClose={closeModal}
                >
                    <div className="space-y-4">
                        <div className="text-sm text-muted-foreground">
                            อีเมล: <strong>{selectedUser.email}</strong>
                        </div>
                        <FormField
                            label="ชื่อ"
                            value={formName}
                            onChange={setFormName}
                            placeholder="ชื่อผู้ใช้"
                        />
                        {actionError && <ErrorMsg msg={actionError} />}
                        <ModalActions
                            loading={actionLoading}
                            confirmLabel="บันทึก"
                            onCancel={closeModal}
                            onConfirm={handleUpdateUser}
                        />
                    </div>
                </Modal>
            )}

            {/* Set Role Modal */}
            {modal === "setRole" && selectedUser && (
                <Modal
                    title={`เปลี่ยน Role — ${selectedUser.name}`}
                    onClose={closeModal}
                >
                    <div className="space-y-4">
                        <div className="text-sm text-muted-foreground">
                            Role ปัจจุบัน:{" "}
                            <RoleBadge role={selectedUser.role} />
                        </div>
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-foreground">
                                Role (เลือกได้หลาย role)
                            </label>
                            <RoleCheckboxes />
                        </div>
                        {actionError && <ErrorMsg msg={actionError} />}
                        <ModalActions
                            loading={actionLoading}
                            confirmLabel="บันทึก"
                            onCancel={closeModal}
                            onConfirm={handleSetRole}
                        />
                    </div>
                </Modal>
            )}

            {/* Ban User Modal */}
            {modal === "ban" && selectedUser && (
                <Modal
                    title={`แบนผู้ใช้ — ${selectedUser.name}`}
                    onClose={closeModal}
                >
                    <div className="space-y-4">
                        <p className="text-sm text-muted-foreground">
                            ผู้ใช้ที่ถูกแบนจะไม่สามารถเข้าสู่ระบบได้
                        </p>
                        <FormField
                            label="เหตุผล (ไม่บังคับ)"
                            value={formBanReason}
                            onChange={setFormBanReason}
                            placeholder="เช่น Spam, ละเมิดกฎ"
                        />
                        <div>
                            <label className="block text-sm font-medium mb-1.5 text-foreground">
                                ระยะเวลาแบน
                            </label>
                            <select
                                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 [&>option]:bg-white [&>option]:dark:bg-gray-900 [&>option]:text-gray-900 [&>option]:dark:text-gray-100"
                                value={formBanDuration}
                                onChange={(e) => setFormBanDuration(Number(e.target.value))}
                            >
                                <option value={0}>ถาวร (ไม่มีกำหนด)</option>
                                <option value={3600}>1 ชั่วโมง</option>
                                <option value={86400}>1 วัน</option>
                                <option value={259200}>3 วัน</option>
                                <option value={604800}>7 วัน</option>
                                <option value={2592000}>30 วัน</option>
                                <option value={7776000}>90 วัน</option>
                            </select>
                        </div>
                        {actionError && <ErrorMsg msg={actionError} />}
                        <ModalActions
                            loading={actionLoading}
                            confirmLabel="แบนผู้ใช้"
                            variant="destructive"
                            onCancel={closeModal}
                            onConfirm={handleBanUser}
                        />
                    </div>
                </Modal>
            )}

            {/* Set Password Modal */}
            {modal === "setPassword" && selectedUser && (
                <Modal
                    title={`เปลี่ยนรหัสผ่าน — ${selectedUser.name}`}
                    onClose={closeModal}
                >
                    <div className="space-y-4">
                        <FormField
                            label="รหัสผ่านใหม่"
                            type="password"
                            value={formPassword}
                            onChange={setFormPassword}
                            placeholder="อย่างน้อย 8 ตัวอักษร"
                        />
                        {actionError && <ErrorMsg msg={actionError} />}
                        <ModalActions
                            loading={actionLoading}
                            confirmLabel="เปลี่ยนรหัสผ่าน"
                            onCancel={closeModal}
                            onConfirm={handleSetPassword}
                        />
                    </div>
                </Modal>
            )}

            {/* Delete User Modal */}
            {modal === "delete" && selectedUser && (
                <Modal
                    title={`ลบผู้ใช้ — ${selectedUser.name}`}
                    onClose={closeModal}
                >
                    <div className="space-y-4">
                        <div className="rounded-lg border border-red-200 bg-red-50 p-3 dark:border-red-800 dark:bg-red-900/20">
                            <p className="text-sm text-red-700 dark:text-red-400">
                                ⚠️ การลบผู้ใช้จะไม่สามารถกู้คืนได้
                                ข้อมูลทั้งหมดของผู้ใช้นี้จะถูกลบถาวร
                            </p>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            คุณแน่ใจหรือไม่ที่จะลบ{" "}
                            <strong>{selectedUser.email}</strong>?
                        </p>
                        {actionError && <ErrorMsg msg={actionError} />}
                        <ModalActions
                            loading={actionLoading}
                            confirmLabel="ลบผู้ใช้"
                            variant="destructive"
                            onCancel={closeModal}
                            onConfirm={handleDeleteUser}
                        />
                    </div>
                </Modal>
            )}
        </div>
    )
}

// ============================================================
// Sub-components
// ============================================================

function DropdownItem({
    icon: Icon,
    label,
    onClick,
    className,
}: {
    icon: React.ComponentType<{ className?: string }>
    label: string
    onClick: () => void
    className?: string
}) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer",
                className
            )}
        >
            <Icon className="h-4 w-4" />
            {label}
        </button>
    )
}

function Modal({
    title,
    onClose,
    children,
}: {
    title: string
    onClose: () => void
    children: React.ReactNode
}) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
                className="absolute inset-0 bg-black/50"
                onClick={onClose}
            />
            <div className="relative w-full max-w-md rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 p-6 shadow-2xl mx-4">
                <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {title}
                    </h3>
                    <button
                        onClick={onClose}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-600 dark:hover:text-gray-200 transition-colors cursor-pointer"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>
                {children}
            </div>
        </div>
    )
}

function FormField({
    label,
    type = "text",
    value,
    onChange,
    placeholder,
}: {
    label: string
    type?: string
    value: string
    onChange: (v: string) => void
    placeholder?: string
}) {
    return (
        <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                {label}
            </label>
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="h-9 w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 px-3 text-sm shadow-sm placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>
    )
}

function ErrorMsg({ msg }: { msg: string }) {
    return (
        <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
            {msg}
        </div>
    )
}

function ModalActions({
    loading,
    confirmLabel,
    variant = "default",
    onCancel,
    onConfirm,
}: {
    loading: boolean
    confirmLabel: string
    variant?: "default" | "destructive"
    onCancel: () => void
    onConfirm: () => void
}) {
    return (
        <div className="flex justify-end gap-2 pt-2">
            <button
                onClick={onCancel}
                disabled={loading}
                className="h-9 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 text-sm font-medium shadow-sm hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors cursor-pointer disabled:opacity-50"
            >
                ยกเลิก
            </button>
            <button
                onClick={onConfirm}
                disabled={loading}
                className={cn(
                    "inline-flex h-9 items-center gap-2 rounded-md px-4 text-sm font-medium text-white shadow transition-colors cursor-pointer disabled:opacity-50",
                    variant === "destructive"
                        ? "bg-red-600 hover:bg-red-700"
                        : "bg-blue-600 hover:bg-blue-700"
                )}
            >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                {confirmLabel}
            </button>
        </div>
    )
}

```

**ขั้นตอนที่ 3: อัปเดต Sidebar ให้ /admin/users**

ใน `sidebar-data.ts` เปลี่ยน href จาก `/users` เป็น `/admin/users`:

```typescript
{
    title: "Admin",
    items: [
        { title: "Users", href: "/admin/users", icon: Users },  // ← อัปเดตตรงนี้
        { title: "Settings", href: "/settings", icon: Settings },
    ],
    allowedRoles: ["admin"],
},
```

**ฟีเจอร์หลักของ UsersManagement:**

1. **ตาราง Users** — แสดงชื่อ, อีเมล, avatar, role badge (แสดงหลาย badge สำหรับ multi-role เช่น `user,manager`), สถานะ (Active/Banned + วันหมดอายุแบน), วันที่สมัคร
2. **ค้นหา** — ค้นหาด้วยอีเมลผ่าน `searchField: "email"` + `searchOperator: "contains"`
3. **Pagination** — แสดงหน้าละ 10 คน, ปุ่มเลื่อนหน้า
4. **Dropdown Actions** — แต่ละ row มีปุ่ม `⋮` เปิด dropdown menu: แก้ไขข้อมูล, เปลี่ยน Role, เปลี่ยนรหัสผ่าน, แบน/ปลดแบน, Impersonate, ลบ
5. **Modal forms** — กรอก/ยืนยันข้อมูลก่อนทำ action ต่าง ๆ
6. **Multi-Role** — เลือก role ได้หลาย role ผ่าน checkbox (ทั้งตอนสร้างและเปลี่ยน role) เก็บเป็น comma-separated เช่น `"user,manager"`
7. **Ban Expiration** — กำหนดระยะเวลาแบนได้ (1 ชั่วโมง ถึง 90 วัน หรือถาวร) พร้อมแสดงวันหมดอายุในตาราง
8. **Impersonation Banner** — เมื่อ impersonate จะมีแถบสีเหลืองด้านบนแจ้งสถานะ + ปุ่ม "หยุด Impersonate"

> **หมายเหตุ:** โค้ดตัวอย่างด้านบนเป็นแบบย่อ ตัวเต็มมี Modal, error handling, loading states ครบ ดูได้ที่ `app/(main)/admin/users/UsersManagement.tsx`

> **⚠️ ข้อสังเกตสำคัญเกี่ยวกับ `impersonatedBy`:**  
> ฟิลด์ `impersonatedBy` อยู่ใน **Session model** (ไม่ใช่ User model)  
> ดังนั้นต้องอ่านจาก `session.session.impersonatedBy` ไม่ใช่ `session.user.impersonatedBy`

##### 10.10.6 Global Impersonation Banner — แจ้งสถานะ Impersonate ทุกหน้า

ปัญหา: Impersonation Banner ใน `UsersManagement.tsx` แสดงเฉพาะหน้า `/admin/users` เท่านั้น แต่เมื่อกด Impersonate แล้ว redirect ไปหน้า `/dashboard` จะไม่เห็น Banner และไม่รู้จะกด "หยุด Impersonate" ได้อย่างไร

แก้ไข: สร้าง Global Impersonation Banner ที่แสดงใน **Header ของทุกหน้า** เมื่อกำลัง Impersonate

**โครงสร้างไฟล์ที่อัปเดต:**

```
app/(main)/_components/header/
├── header.tsx                ← เพิ่ม <ImpersonationBanner />
├── impersonation-banner.tsx  ← 🆕 Global Banner
├── user-menu.tsx
└── index.ts                  ← เพิ่ม export ImpersonationBanner
```

**ขั้นตอนที่ 1: สร้าง `impersonation-banner.tsx`**

สร้างไฟล์ `app/(main)/_components/header/impersonation-banner.tsx`:

```tsx
"use client"

import { useSession, authClient } from "@/lib/auth-client"

export function ImpersonationBanner() {
    const { data: session } = useSession()

    // impersonatedBy อยู่ใน session object (ไม่ใช่ user)
    const isImpersonating = !!(
        session?.session as { impersonatedBy?: string } | undefined
    )?.impersonatedBy

    if (!isImpersonating) return null

    const handleStopImpersonating = async () => {
        try {
            await authClient.admin.stopImpersonating()
            window.location.href = "/admin/users"
        } catch {
            console.error("Stop impersonating failed")
        }
    }

    return (
        <div className="flex items-center justify-between bg-amber-500 dark:bg-amber-600 px-4 py-2">
            <div className="flex items-center gap-2 text-sm font-medium text-amber-950 dark:text-amber-50">
                <svg
                    className="h-4 w-4 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                </svg>
                <span>
                    กำลังเข้าใช้งานในนามของ{" "}
                    <strong>{session?.user?.name}</strong> (Impersonating)
                </span>
            </div>
            <button
                onClick={handleStopImpersonating}
                className="rounded-md bg-amber-950 px-3 py-1.5 text-xs font-semibold text-amber-100 hover:bg-amber-900 transition-colors cursor-pointer"
            >
                หยุด Impersonate
            </button>
        </div>
    )
}
```

**จุดสำคัญ:**
- ตรวจจับ impersonation จาก `session.session.impersonatedBy` (Session model) ไม่ใช่ `session.user.impersonatedBy`
- ถ้าไม่ได้ impersonate → return `null` (ไม่แสดงอะไร)
- แถบสีเหลืองเด่นชัด (`bg-amber-500`) แสดงชื่อ user ที่กำลังถูก impersonate
- ปุ่ม "หยุด Impersonate" เรียก `authClient.admin.stopImpersonating()` แล้ว redirect กลับไปหน้า admin

**ขั้นตอนที่ 2: อัปเดต `header.tsx` — เพิ่ม Banner เหนือ Header**

```tsx
// app/(main)/_components/header/header.tsx
"use client"

import { usePathname } from "next/navigation"
import { sidebarData, bottomNavItems } from "../sidebar/sidebar-data"
import { UserMenu } from "./user-menu"
import { ImpersonationBanner } from "./impersonation-banner"

export function Header() {
    const pathname = usePathname()

    // หน้าที่ไม่อยู่ใน sidebar แต่ต้องแสดง title
    const pageTitles: Record<string, string> = {
        "/profile": "โปรไฟล์ของฉัน",
    }

    // รวม items ทั้งหมดจาก sidebar แล้วหา title ที่ตรงกับ pathname
    const allItems = [
        ...sidebarData.flatMap((section) => section.items),
        ...bottomNavItems,
    ]
    const matched = allItems.find((item) => pathname === item.href)
    const title = pageTitles[pathname] ?? matched?.title ?? "Dashboard"

    return (
        <>
        {/* Impersonation Banner — แสดงเมื่อ Admin กำลัง Impersonate */}
        <ImpersonationBanner />

        <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-background/80 backdrop-blur-xl px-6">
            <div className="flex items-center gap-4">
                <h1 className="text-lg font-semibold text-foreground">
                    {title}
                </h1>
            </div>

            <div className="flex items-center gap-3">
                <UserMenu />
            </div>
        </header>
        </>
    )
}
```

**การเปลี่ยนแปลง:**
- import `ImpersonationBanner` จากไฟล์ใหม่
- ใช้ `<> ... </>` (Fragment) ครอบทั้ง Banner และ Header
- `<ImpersonationBanner />` อยู่เหนือ `<header>` → แสดงแถบเหลืองด้านบนสุดทุกหน้าเมื่อ impersonate

**ขั้นตอนที่ 3: อัปเดต `index.ts` — เพิ่ม barrel export**

```typescript
// app/(main)/_components/header/index.ts
export { Header } from "./header"
export { UserMenu } from "./user-menu"
export { ImpersonationBanner } from "./impersonation-banner"
```

**ผลลัพธ์:**
- เมื่อ Admin กด **Impersonate** ที่หน้า `/admin/users` → redirect ไป `/dashboard`
- แถบสีเหลืองจะปรากฏด้านบนทุกหน้า แสดงชื่อ user ที่กำลังถูก impersonate
- กดปุ่ม **"หยุด Impersonate"** → เรียก `stopImpersonating()` แล้วกลับไปหน้า `/admin/users`
- Banner แสดงทุกหน้าภายใน `(main)` layout เพราะอยู่ใน `<Header />` ซึ่งอยู่ใน `layout.tsx`

##### 10.10.7 Update User Profile — แก้ไขโปรไฟล์ของตัวเอง

ผู้ใช้ทุก role สามารถแก้ไขโปรไฟล์ของตัวเองได้ (ชื่อ + เปลี่ยนรหัสผ่าน) ผ่านหน้า `/profile` ที่มีลิงก์จาก **User Menu → โปรไฟล์ของฉัน**

| ฟีเจอร์ | API ที่ใช้ | คำอธิบาย |
|---------|----------|----------|
| แก้ไขชื่อ | `authClient.updateUser({ name })` | อัปเดตชื่อผู้ใช้ (Better Auth built-in) |
| เปลี่ยนรหัสผ่าน | `authClient.changePassword({ currentPassword, newPassword })` | เปลี่ยนรหัสผ่านตัวเอง + revoke session อื่น |

> **หมายเหตุ:** `updateUser()` และ `changePassword()` เป็น API ของ **Better Auth core** (ไม่ใช่ Admin Plugin) ผู้ใช้ทุก role เรียกใช้ได้โดยไม่ต้องมีสิทธิ์ admin

**โครงสร้างไฟล์:**

```
app/(main)/profile/
├── page.tsx          ← Server Component (auth guard)
└── ProfileForm.tsx   ← Client Component (UI ทั้งหมด)
```

**ขั้นตอนที่ 1: สร้าง Server Page**

สร้างไฟล์ `app/(main)/profile/page.tsx`:

```tsx
import ProfileForm from "./ProfileForm"

export const metadata = {
    title: "โปรไฟล์ของฉัน",
}

export default function ProfilePage() {
    return <ProfileForm />
}
```

**ขั้นตอนที่ 2: สร้าง Client Component**

สร้างไฟล์ `app/(main)/profile/ProfileForm.tsx`:

```tsx
"use client"

import { useState } from "react"
import { authClient, useSession } from "@/lib/auth-client"
import { User, Mail, Save, Loader2, CheckCircle, AlertCircle, Lock, Eye, EyeOff } from "lucide-react"
import Image from "next/image"

export default function ProfileForm() {
    const { data: session, isPending } = useSession()

    // ── Profile State ──────────────────────────────────────
    const [name, setName] = useState("")
    const [nameInitialized, setNameInitialized] = useState(false)
    const [saving, setSaving] = useState(false)
    const [success, setSuccess] = useState("")
    const [error, setError] = useState("")

    // ── Password State ─────────────────────────────────────
    const [currentPassword, setCurrentPassword] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [showCurrentPassword, setShowCurrentPassword] = useState(false)
    const [showNewPassword, setShowNewPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [passwordSaving, setPasswordSaving] = useState(false)
    const [passwordSuccess, setPasswordSuccess] = useState("")
    const [passwordError, setPasswordError] = useState("")

    // ── Initialize name from session ───────────────────────
    if (session && !nameInitialized) {
        setName(session.user?.name || "")
        setNameInitialized(true)
    }

    // ── Update Profile Handler ─────────────────────────────
    const handleUpdateProfile = async () => {
        if (!name.trim()) {
            setError("กรุณากรอกชื่อ")
            return
        }

        setSaving(true)
        setError("")
        setSuccess("")

        try {
            const res = await authClient.updateUser({
                name: name.trim(),
            })

            if (res.error) {
                setError(res.error.message || "เกิดข้อผิดพลาด")
            } else {
                setSuccess("อัปเดตโปรไฟล์สำเร็จ!")
                setTimeout(() => setSuccess(""), 3000)
            }
        } catch {
            setError("เกิดข้อผิดพลาดในการอัปเดต")
        } finally {
            setSaving(false)
        }
    }

    // ── Change Password Handler ────────────────────────────
    const handleChangePassword = async () => {
        setPasswordError("")
        setPasswordSuccess("")

        if (!currentPassword) {
            setPasswordError("กรุณากรอกรหัสผ่านปัจจุบัน")
            return
        }
        if (!newPassword || newPassword.length < 8) {
            setPasswordError("รหัสผ่านใหม่ต้องมีอย่างน้อย 8 ตัวอักษร")
            return
        }
        if (newPassword !== confirmPassword) {
            setPasswordError("รหัสผ่านใหม่ไม่ตรงกัน")
            return
        }

        setPasswordSaving(true)

        try {
            const res = await authClient.changePassword({
                currentPassword,
                newPassword,
                revokeOtherSessions: true, // ล้าง session อื่นทั้งหมด
            })

            if (res.error) {
                setPasswordError(res.error.message || "เกิดข้อผิดพลาด")
            } else {
                setPasswordSuccess("เปลี่ยนรหัสผ่านสำเร็จ!")
                setCurrentPassword("")
                setNewPassword("")
                setConfirmPassword("")
                setTimeout(() => setPasswordSuccess(""), 3000)
            }
        } catch {
            setPasswordError("เกิดข้อผิดพลาดในการเปลี่ยนรหัสผ่าน")
        } finally {
            setPasswordSaving(false)
        }
    }

    if (isPending) {
        return (
            <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
            </div>
        )
    }

    if (!session) return null

    const initials = (session.user?.name || "U")
        .split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    const userRole = (session.user as { role?: string })?.role || "user"

    return (
        <div className="mx-auto max-w-2xl space-y-6">
            {/* ── Profile Card ── */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                    <User className="w-5 h-5 text-purple-500" />
                    ข้อมูลโปรไฟล์
                </h2>

                {/* Avatar + Info */}
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border">
                    {session.user?.image ? (
                        <Image src={session.user.image} alt="Avatar" width={64} height={64}
                            className="w-16 h-16 rounded-full ring-2 ring-purple-200 dark:ring-purple-800" />
                    ) : (
                        <div className="w-16 h-16 rounded-full bg-linear-to-br from-purple-500 to-indigo-600
                            flex items-center justify-center ring-2 ring-purple-200 dark:ring-purple-800">
                            <span className="text-xl font-bold text-white">{initials}</span>
                        </div>
                    )}
                    <div>
                        <p className="text-base font-semibold text-foreground">{session.user?.name}</p>
                        <p className="text-sm text-muted-foreground">{session.user?.email}</p>
                        <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-medium
                            bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300">
                            {userRole.toUpperCase()}
                        </span>
                    </div>
                </div>

                {/* Email (read-only) */}
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">
                            <Mail className="w-4 h-4 inline mr-1.5 text-muted-foreground" />อีเมล
                        </label>
                        <input type="email" value={session.user?.email || ""} disabled
                            className="w-full px-3 py-2 rounded-lg border border-border bg-muted
                                text-muted-foreground text-sm cursor-not-allowed" />
                        <p className="text-xs text-muted-foreground mt-1">อีเมลไม่สามารถเปลี่ยนได้</p>
                    </div>

                    {/* Name */}
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">
                            <User className="w-4 h-4 inline mr-1.5 text-muted-foreground" />ชื่อ
                        </label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                            placeholder="กรอกชื่อของคุณ"
                            className="w-full px-3 py-2 rounded-lg border border-border bg-background
                                text-foreground text-sm focus:outline-none focus:ring-2
                                focus:ring-purple-500/50 focus:border-purple-500 transition" />
                    </div>

                    {/* Messages */}
                    {error && (
                        <div className="flex items-center gap-2 text-sm text-red-600 ... px-3 py-2 rounded-lg">
                            <AlertCircle className="w-4 h-4 shrink-0" />{error}
                        </div>
                    )}
                    {success && (
                        <div className="flex items-center gap-2 text-sm text-green-600 ... px-3 py-2 rounded-lg">
                            <CheckCircle className="w-4 h-4 shrink-0" />{success}
                        </div>
                    )}

                    {/* Save Button */}
                    <div className="flex justify-end">
                        <button onClick={handleUpdateProfile} disabled={saving}
                            className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700
                                disabled:opacity-50 text-white text-sm font-medium rounded-lg transition">
                            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                            {saving ? "กำลังบันทึก..." : "บันทึก"}
                        </button>
                    </div>
                </div>
            </div>

            {/* ── Change Password Card ── */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                    <Lock className="w-5 h-5 text-purple-500" />
                    เปลี่ยนรหัสผ่าน
                </h2>

                <div className="relative">
                    <input
                        type={showCurrentPassword ? "text" : "password"}
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        placeholder="กรอกรหัสผ่านปัจจุบัน"
                        className="w-full px-3 py-2 pr-10 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition"
                    />
                    <button
                        type="button"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition"
                    >
                        {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                </div>
            </div>
        </div>
    )
}
```

> **หมายเหตุ:** โค้ดตัวอย่างด้านบนเป็นแบบย่อ ตัวเต็มมี Password toggle (Eye/EyeOff), error handling, loading states ครบ ดูได้ที่ `app/(main)/profile/ProfileForm.tsx`

**จุดสำคัญ:**

1. **`authClient.updateUser()`** — Better Auth core API สำหรับอัปเดตข้อมูลตัวเอง (ไม่ใช่ `admin.updateUser()` ที่ใช้สำหรับ Admin แก้ไขคนอื่น)
2. **`authClient.changePassword()`** — รับ `currentPassword` + `newPassword` + `revokeOtherSessions`
   - `revokeOtherSessions: true` → ล้าง session อื่นทั้งหมด (เหลือเฉพาะ session ปัจจุบัน) เพื่อความปลอดภัย
3. **Email read-only** — อีเมลเปลี่ยนไม่ได้ (ต้องมีระบบ email verification แยก)
4. **Session auto-update** — หลัง `updateUser()` สำเร็จ `useSession()` จะ re-fetch ข้อมูลใหม่อัตโนมัติ ทำให้ UserMenu แสดงชื่อใหม่ทันที

**ความแตกต่าง `updateUser()` vs `admin.updateUser()`:**

| | `authClient.updateUser()` | `authClient.admin.updateUser()` |
|---|---|---|
| **ใครเรียก** | ผู้ใช้ทุก role | Admin เท่านั้น |
| **แก้ไขใคร** | ตัวเองเท่านั้น | user คนไหนก็ได้ |
| **ต้องส่ง userId** | ไม่ (ใช้ session ปัจจุบัน) | ใช่ (`userId`) |
| **Endpoint** | `POST /api/auth/update-user` | `POST /api/auth/admin/update-user` |

---

### 🎁 Bonus: Audit Log — แนวคิดและโครงสร้างสำหรับต่อยอด

ในระบบ Production จริง การบันทึก **Audit Log** (บันทึกการกระทำ) เป็นสิ่งจำเป็นสำหรับ:
- **ความปลอดภัย** — ตรวจสอบย้อนหลังว่าใครทำอะไร เมื่อไหร่
- **Compliance** — ปฏิบัติตามข้อกำหนดของ GDPR, SOC 2, HIPAA ฯลฯ
- **การ Debug** — ติดตามปัญหาที่เกิดขึ้นจากการกระทำของผู้ใช้หรือ Admin
- **Accountability** — ทุกคนรับผิดชอบต่อการกระทำของตัวเอง

> **⚠️ หมายเหตุ:** Section นี้เป็น **Bonus** สำหรับศึกษาเพิ่มเติม ไม่ได้ implement ใน Workshop นี้ แต่ให้แนวคิดและโครงสร้างพร้อมนำไปต่อยอดได้ทันที

#### B.1 ทำไมต้อง Audit Log ทุก Role?

หลายคนอาจคิดว่า Audit Log เก็บแค่การกระทำของ Admin ก็พอ แต่จริงๆ แล้วควรเก็บ **ทุก Role** เพราะ:

| เหตุผล | ตัวอย่าง |
|--------|----------|
| **Security Forensics** | ถ้าบัญชี user ถูก hack ต้องดูย้อนหลังว่ามี action อะไรผิดปกติ |
| **Business Analytics** | รู้ว่า user ใช้ฟีเจอร์อะไรบ่อย เพื่อปรับปรุง UX |
| **Legal Protection** | พิสูจน์ได้ว่าผู้ใช้ทำอะไรจริง (เช่น ลบข้อมูลตัวเอง) |
| **Debugging** | user แจ้งว่า "ข้อมูลหาย" → ตรวจสอบ log ได้ว่าใครลบ เมื่อไหร่ |
| **Admin Accountability** | ป้องกัน Admin ใช้อำนาจเกินไป (เช่น แอบ ban user โดยไม่มีเหตุผล) |

#### B.2 ประเภท Action ที่ควรเก็บ แบ่งตาม Role

##### Admin Actions (Critical — ต้องเก็บทุก action)

| Action | คำอธิบาย | Severity |
|--------|----------|----------|
| `admin.create_user` | สร้าง user ใหม่ | HIGH |
| `admin.update_user` | แก้ไขข้อมูล user | HIGH |
| `admin.delete_user` | ลบ user | CRITICAL |
| `admin.set_role` | เปลี่ยน role | CRITICAL |
| `admin.ban_user` | แบน user | HIGH |
| `admin.unban_user` | ปลดแบน user | HIGH |
| `admin.impersonate_start` | เริ่ม impersonate | CRITICAL |
| `admin.impersonate_stop` | หยุด impersonate | HIGH |
| `admin.set_password` | เปลี่ยนรหัสผ่าน user | CRITICAL |

##### Manager Actions (Important — ควรเก็บ)

| Action | คำอธิบาย | Severity |
|--------|----------|----------|
| `manager.update_project` | แก้ไข project | MEDIUM |
| `manager.create_project` | สร้าง project | MEDIUM |
| `manager.assign_member` | เพิ่มสมาชิกใน project | MEDIUM |

##### User Actions (Standard — เก็บเพื่อ analytics & security)

| Action | คำอธิบาย | Severity |
|--------|----------|----------|
| `user.login` | เข้าสู่ระบบ | LOW |
| `user.logout` | ออกจากระบบ | LOW |
| `user.login_failed` | เข้าสู่ระบบไม่สำเร็จ | MEDIUM |
| `user.update_profile` | แก้ไขข้อมูลส่วนตัว | LOW |
| `user.change_password` | เปลี่ยนรหัสผ่าน | MEDIUM |
| `user.create_project` | สร้าง project | LOW |
| `user.delete_project` | ลบ project | MEDIUM |

#### B.3 โครงสร้างตาราง Prisma สำหรับ Audit Log

เพิ่ม model ใน `prisma/schema.prisma`:

```prisma
// ============================================================
// Audit Log — บันทึกการกระทำทั้งหมดในระบบ
// ============================================================
model AuditLog {
    id          String   @id @default(cuid())
    
    // ── ใครทำ ──────────────────────────────────────────────
    userId      String               // ID ของผู้กระทำ
    user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
    userRole    String               // role ณ ขณะกระทำ (เก็บไว้เพราะ role อาจเปลี่ยนภายหลัง)
    
    // ── ทำอะไร ─────────────────────────────────────────────
    action      String               // เช่น "admin.ban_user", "user.login"
    severity    String   @default("LOW") // CRITICAL, HIGH, MEDIUM, LOW
    
    // ── กับใคร/อะไร ────────────────────────────────────────
    targetType  String?              // "user", "project", "session" ฯลฯ
    targetId    String?              // ID ของ target
    
    // ── รายละเอียดเพิ่มเติม ─────────────────────────────────
    metadata    Json?                // ข้อมูลเพิ่มเติม เช่น { oldRole: "user", newRole: "admin" }
    ipAddress   String?              // IP ของผู้กระทำ
    userAgent   String?              // Browser/Device info
    
    // ── เวลา ───────────────────────────────────────────────
    createdAt   DateTime @default(now())

    @@index([userId])
    @@index([action])
    @@index([severity])
    @@index([targetType, targetId])
    @@index([createdAt])
    @@map("audit_log")
}
```

> **ข้อสังเกต:**
> - `userRole` เก็บ role ตอนที่ทำ action (ไม่ใช่ role ปัจจุบัน) เพราะ role อาจถูกเปลี่ยนภายหลัง
> - `metadata` เป็น `Json` เพื่อเก็บข้อมูลที่แตกต่างกันตาม action เช่น ban เก็บ reason, set-role เก็บ old/new role
> - `@@index` สร้าง index สำหรับ query ที่ใช้บ่อย (ค้นตาม user, action, severity, target, วันที่)
> - ใช้ `@@map("audit_log")` เพื่อกำหนดชื่อตารางใน database เป็น snake_case

**อย่าลืมเพิ่ม relation ใน User model:**

```prisma
model User {
    // ... fields เดิม ...
    auditLogs   AuditLog[]
}
```

#### B.4 ตัวอย่าง Audit Logger Utility

สร้างไฟล์ `lib/audit.ts` สำหรับเรียกใช้ง่ายๆ:

```typescript
// lib/audit.ts
import { prisma } from "@/lib/prisma"

type Severity = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW"

interface AuditLogInput {
    userId: string
    userRole: string
    action: string
    severity?: Severity
    targetType?: string
    targetId?: string
    metadata?: Record<string, unknown>
    ipAddress?: string
    userAgent?: string
}

export async function logAudit(input: AuditLogInput) {
    try {
        await prisma.auditLog.create({
            data: {
                userId: input.userId,
                userRole: input.userRole,
                action: input.action,
                severity: input.severity ?? "LOW",
                targetType: input.targetType,
                targetId: input.targetId,
                metadata: input.metadata ?? undefined,
                ipAddress: input.ipAddress,
                userAgent: input.userAgent,
            },
        })
    } catch (error) {
        // Audit log ไม่ควร throw error ที่ทำให้ main flow พัง
        console.error("[AuditLog] Failed to write:", error)
    }
}
```

> **Best Practice:** `logAudit()` ใช้ `try/catch` เพราะ Audit Log ไม่ควรทำให้ action หลักล้มเหลว — ถ้าเขียน log ไม่ได้ก็แค่ print error แล้วไปต่อ

#### B.5 ตัวอย่างการเรียกใช้ใน API Route

```typescript
// ตัวอย่าง: เก็บ log เมื่อ Admin เปลี่ยน role ของ user
import { logAudit } from "@/lib/audit"

// ... ภายใน API handler หลังจาก set-role สำเร็จ ...
await logAudit({
    userId: session.user.id,
    userRole: session.user.role ?? "admin",
    action: "admin.set_role",
    severity: "CRITICAL",
    targetType: "user",
    targetId: targetUserId,
    metadata: {
        oldRole: previousRole,
        newRole: newRole,
    },
    ipAddress: request.headers.get("x-forwarded-for") ?? "unknown",
    userAgent: request.headers.get("user-agent") ?? "unknown",
})
```

```typescript
// ตัวอย่าง: เก็บ log เมื่อ Admin เริ่ม Impersonate
await logAudit({
    userId: session.user.id,
    userRole: "admin",
    action: "admin.impersonate_start",
    severity: "CRITICAL",
    targetType: "user",
    targetId: impersonatedUserId,
    metadata: {
        impersonatedUserName: targetUser.name,
        impersonatedUserEmail: targetUser.email,
    },
})
```

```typescript
// ตัวอย่าง: เก็บ log เมื่อ User login สำเร็จ
await logAudit({
    userId: user.id,
    userRole: user.role ?? "user",
    action: "user.login",
    severity: "LOW",
    ipAddress: request.headers.get("x-forwarded-for") ?? "unknown",
    userAgent: request.headers.get("user-agent") ?? "unknown",
})
```

#### B.6 แนวทางการต่อยอด

เมื่อนำ Audit Log ไปใช้จริง ควรพิจารณาเพิ่มเติม:

| หัวข้อ | รายละเอียด |
|--------|------------|
| **Admin Dashboard** | สร้างหน้า `/admin/audit-logs` แสดงตาราง log พร้อม filter ตาม action, severity, user, ช่วงวันที่ |
| **Retention Policy** | กำหนดนโยบายลบ log เก่า เช่น เก็บ CRITICAL 1 ปี, LOW 30 วัน — ใช้ cron job |
| **Export** | รองรับ export เป็น CSV/JSON สำหรับ compliance report |
| **Real-time Alert** | ใช้ webhook/email แจ้งเตือนเมื่อเกิด CRITICAL action (เช่น delete user, impersonate) |
| **Immutability** | Audit log ควรเป็น **append-only** — ไม่ควรมี UPDATE หรือ DELETE (ยกเว้น retention cleanup) |
| **External Service** | ส่ง log ไปยัง external service เช่น Datadog, Sentry, AWS CloudWatch เพื่อ centralized logging |
| **Performance** | ใช้ queue (BullMQ, Inngest) สำหรับ write log แบบ async เพื่อไม่ให้กระทบ response time |

#### B.7 ER Diagram — AuditLog

```
┌──────────────────────────────────────────────────────────┐
│                        AuditLog                          │
├──────────────────────────────────────────────────────────┤
│ id          : String       (PK, cuid)                    │
│ userId      : String       (FK → User.id)                │
│ userRole    : String       (role ณ ขณะกระทำ)             │
│ action      : String       (เช่น "admin.ban_user")         │
│ severity    : String       (CRITICAL/HIGH/MEDIUM/LOW)    │
│ targetType  : String?      ("user", "project" ฯลฯ)       │
│ targetId    : String?      (ID ของ target)               │
│ metadata    : Json?        (ข้อมูลเพิ่มเติม)                   │
│ ipAddress   : String?      (IP ผู้กระทำ)                   │
│ userAgent   : String?      (Browser/Device)              │
│ createdAt   : DateTime     (auto)                        │
├──────────────────────────────────────────────────────────┤
│ @@index: userId, action, severity,                       │
│          (targetType + targetId), createdAt              │
└──────────────────────────────────────────────────────────┘
          │
          │ userId (FK)
          ▼
┌──────────────────────┐
│        User          │
├──────────────────────┤
│ id    : String (PK)  │
│ name  : String       │
│ email : String       │
│ role  : String       │
│ ...                  │
│ auditLogs: AuditLog[]│
└──────────────────────┘
```

> **สรุป:** Audit Log เป็นพื้นฐานสำคัญของระบบ Production ที่ช่วยให้ทีมพัฒนาและทีม Security ตรวจสอบการกระทำทั้งหมดในระบบได้ การวางโครงสร้างตั้งแต่เริ่มต้นจะทำให้ขยายระบบในอนาคตได้ง่ายขึ้นมาก

### Section 11: Multi-Factor Authentication (MFA) & Email Features

#### 11.1 อัปเดต Prisma Schema สำหรับ 2FA

Better Auth Two-Factor Plugin ต้องการ field `twoFactorEnabled` บน User model และ model `TwoFactor` สำหรับเก็บ TOTP secret + backup codes

**ติดตั้ง QR Code Library:**
```bash
pnpm install qrcode 
pnpm install -D @types/qrcode
```

**อัปเดต `prisma/schema.prisma`:**

เพิ่ม field ใน User model:
```prisma
model User {
  id            String    @id @default(cuid())
  name          String
  email         String    @unique
  emailVerified Boolean   @default(false)
  image         String?
  role          String    @default("user")
  banned        Boolean?
  banReason     String?
  banExpires    DateTime?
  twoFactorEnabled Boolean? @default(false) // ← เพิ่มใหม่
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  sessions   Session[]
  accounts   Account[]
  twoFactors TwoFactor[] // ← เพิ่มใหม่

  @@map("user")
}
```

สร้าง TwoFactor model ใหม่:
```prisma
// ==========================================
// Better Auth Two-Factor Plugin
// ==========================================

model TwoFactor {
  id          String  @id @default(cuid())
  userId      String
  secret      String
  backupCodes String
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("twoFactor")
}
```

**รัน Migration:**
```bash
npx prisma migrate dev --name add_two_factor
npx prisma generate
```

#### 11.2 ตั้งค่า Two-Factor Plugin (Server & Client)

**อัปเดต `lib/auth.ts` — เพิ่ม twoFactor plugin:**

```typescript
import { betterAuth } from "better-auth"
import { prismaAdapter } from "better-auth/adapters/prisma"
import { prisma } from "@/lib/prisma"
import { admin as adminPlugin, twoFactor } from "better-auth/plugins"
import { ac, admin, manager, user } from "@/lib/permissions"

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
  },
  // ... socialProviders, account linking ...
  appName: "AI Native App", // ← ใช้เป็นชื่อใน Authenticator app
  plugins: [
    adminPlugin({
      ac,
      roles: { admin, manager, user },
    }),
    twoFactor({
      issuer: "AI Native App",         // ← ชื่อที่แสดงใน Authenticator
      skipVerificationOnEnable: false,  // ← บังคับยืนยัน OTP ก่อนเปิดใช้จริง
    }),
  ],
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24,      // 1 day
  },
})
```

> **สำคัญ:** `skipVerificationOnEnable: false` หมายความว่าหลังสร้าง QR Code ผู้ใช้ต้องใส่ OTP 6 หลักจากแอป Authenticator ให้ถูกต้องก่อน 2FA จะเปิดใช้งานจริง

**อัปเดต `lib/auth-client.ts` — เพิ่ม twoFactorClient:**

```typescript
import { createAuthClient } from "better-auth/react"
import { adminClient, twoFactorClient } from "better-auth/client/plugins"
import { ac, admin, manager, user } from "./permissions"

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:3000",
  plugins: [
    adminClient({
      ac,
      roles: { admin, manager, user },
    }),
    twoFactorClient({
      onTwoFactorRedirect() {
        // เมื่อ Sign-in สำเร็จแต่ต้องยืนยัน 2FA → redirect ไปหน้า verify
        window.location.href = "/auth/verify-2fa"
      },
    }),
  ],
})

export const { signIn, signUp, signOut, useSession } = authClient
```

> **Flow:** เมื่อผู้ใช้ที่เปิด 2FA ไว้ทำการ Sign-in → Better Auth จะเรียก `onTwoFactorRedirect()` แทนที่จะให้ session ทันที → ผู้ใช้ต้องยืนยัน TOTP ก่อน

**Better Auth 2FA Client APIs:**
| API | ใช้เมื่อ |
|-----|---------|
| `authClient.twoFactor.enable({ password })` | เปิดใช้งาน 2FA → ได้ `totpURI` + `backupCodes` |
| `authClient.twoFactor.verifyTotp({ code })` | ยืนยัน OTP 6 หลัก (ตอน enable หรือตอน sign-in) |
| `authClient.twoFactor.disable({ password })` | ปิด 2FA |
| `authClient.twoFactor.verifyBackupCode({ code, trustDevice })` | ใช้ Backup Code เข้าสู่ระบบ |

#### 11.3 เพิ่ม TOTP UI ในหน้า Profile

ในไฟล์ `app/(main)/profile/ProfileForm.tsx` เพิ่ม Card ที่ 3 สำหรับจัดการ 2FA:

**เพิ่ม State สำหรับ TOTP:**
```tsx
import { ShieldCheck, ShieldOff, QrCode, Copy, KeyRound } from "lucide-react"
import QRCode from "qrcode"

// ── TOTP State ─────────────────────────────────────────
const [totpStep, setTotpStep] = useState<"idle" | "setup" | "verify" | "done">("idle")
const [totpPassword, setTotpPassword] = useState("")
const [qrDataUrl, setQrDataUrl] = useState("")
const [totpUri, setTotpUri] = useState("")
const [backupCodes, setBackupCodes] = useState<string[]>([])
const [verifyCode, setVerifyCode] = useState("")
const [totpLoading, setTotpLoading] = useState(false)
const [totpError, setTotpError] = useState("")
const [totpSuccess, setTotpSuccess] = useState("")
const [disablePassword, setDisablePassword] = useState("")
const [disableLoading, setDisableLoading] = useState(false)
```

**TOTP Handlers — Enable → Verify → Disable:**
```tsx
// ตรวจสอบสถานะ 2FA จาก session
const isTwoFactorEnabled =
  (session.user as { twoFactorEnabled?: boolean })?.twoFactorEnabled === true

// ── เปิดใช้งาน 2FA ──
const handleEnableTotp = async () => {
  if (!totpPassword) {
    setTotpError("กรุณากรอกรหัสผ่านเพื่อเปิดใช้งาน 2FA")
    return
  }
  setTotpLoading(true)
  setTotpError("")

  try {
    const res = await authClient.twoFactor.enable({
      password: totpPassword,
    })

    if (res.error) {
        if(res.error.code === "INVALID_PASSWORD") {
            setTotpError("รหัสผ่านไม่ถูกต้อง")
            return
        }
        setTotpError(res.error.message || "เกิดข้อผิดพลาด")
        return
    }

    if (res.data?.totpURI) {
      // สร้าง QR Code จาก TOTP URI ด้วย qrcode library
      const dataUrl = await QRCode.toDataURL(res.data.totpURI, {
        width: 200,
        margin: 2,
        color: { dark: "#000000", light: "#ffffff" },
      })
      setQrDataUrl(dataUrl)
      setTotpUri(res.data.totpURI)
      setBackupCodes(res.data.backupCodes ?? [])
      setTotpStep("verify") // ไปขั้นตอนยืนยัน OTP
    }
  } catch {
    setTotpError("เกิดข้อผิดพลาดในการเปิดใช้งาน 2FA")
  } finally {
    setTotpLoading(false)
  }
}

// ── ยืนยัน TOTP Code ──
const handleVerifyTotp = async () => {
  if (!verifyCode || verifyCode.length !== 6) {
    setTotpError("กรุณากรอกรหัส 6 หลักจากแอป Authenticator")
    return
  }
  setTotpLoading(true)
  setTotpError("")

  try {
    const res = await authClient.twoFactor.verifyTotp({
      code: verifyCode,
    })

    if (res.error) {
      setTotpError(res.error.message || "รหัสไม่ถูกต้อง")
      return
    }

    setTotpSuccess("เปิดใช้งาน 2FA สำเร็จ!")
    setTotpStep("done")
    setTimeout(() => {
      setTotpSuccess("")
      setTotpStep("idle")
      setTotpPassword("")
      setVerifyCode("")
      setQrDataUrl("")
      setTotpUri("")
    }, 5000)
  } catch {
    setTotpError("เกิดข้อผิดพลาดในการยืนยัน")
  } finally {
    setTotpLoading(false)
  }
}

// ── ปิด 2FA ──
const handleDisableTotp = async () => {
  if (!disablePassword) {
    setTotpError("กรุณากรอกรหัสผ่านเพื่อปิด 2FA")
    return
  }
  setDisableLoading(true)
  setTotpError("")

  try {
    const res = await authClient.twoFactor.disable({
      password: disablePassword,
    })

    if (res.error) {
      setTotpError(res.error.message || "เกิดข้อผิดพลาด")
      return
    }

    setTotpSuccess("ปิด 2FA สำเร็จ!")
    setDisablePassword("")
    setTimeout(() => setTotpSuccess(""), 3000)
  } catch {
    setTotpError("เกิดข้อผิดพลาดในการปิด 2FA")
  } finally {
    setDisableLoading(false)
  }
}
```

**2FA Card UI — สถานะ + เปิด/ปิด + QR Code + Backup Codes:**
```tsx
{/* ── Two-Factor Authentication Card ── */}
<div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
  <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
    <ShieldCheck className="w-5 h-5 text-purple-500" />
    การยืนยันตัวตนสองขั้นตอน (2FA)
  </h2>

  {/* สถานะ */}
  <div className="flex items-center gap-3 mb-6 p-3 rounded-lg bg-muted/50">
    {isTwoFactorEnabled ? (
      <>
        <ShieldCheck className="w-5 h-5 text-green-500" />
        <div>
          <p className="text-sm font-medium text-green-700 dark:text-green-400">เปิดใช้งานแล้ว</p>
          <p className="text-xs text-muted-foreground">บัญชีของคุณได้รับการปกป้องด้วย 2FA</p>
        </div>
      </>
    ) : (
      <>
        <ShieldOff className="w-5 h-5 text-amber-500" />
        <div>
          <p className="text-sm font-medium text-amber-700 dark:text-amber-400">ยังไม่เปิดใช้งาน</p>
          <p className="text-xs text-muted-foreground">เปิดใช้งาน 2FA เพื่อเพิ่มความปลอดภัย</p>
        </div>
      </>
    )}
  </div>

  {/* ── ยังไม่เปิด 2FA → ฟอร์มกรอก Password เพื่อเริ่มตั้งค่า ── */}
  {!isTwoFactorEnabled && totpStep === "idle" && (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        กรอกรหัสผ่านของคุณเพื่อเริ่มตั้งค่า 2FA ด้วยแอป Authenticator
      </p>
      {/* Password input + ปุ่ม "เปิดใช้งาน 2FA" */}
    </div>
  )}

  {/* ── QR Code + Backup Codes + Verify ── */}
  {totpStep === "verify" && (
    <div className="space-y-4">
      {/* QR Code Image */}
      {qrDataUrl && (
        <div className="inline-block p-3 bg-white rounded-xl shadow-sm border">
          <Image src={qrDataUrl} alt="TOTP QR Code" width={200} height={200} />
        </div>
      )}

      {/* Manual TOTP URI (คัดลอกได้) */}
      {/* Backup Codes (grid + copy all) */}
      {/* OTP 6-digit input + verify button */}
    </div>
  )}

  {/* ── เปิดอยู่แล้ว → ฟอร์มกรอก Password เพื่อปิด 2FA ── */}
  {isTwoFactorEnabled && totpStep === "idle" && (
    <div className="space-y-4">
      {/* Password input + ปุ่มสีแดง "ปิด 2FA" */}
    </div>
  )}
</div>
```

โค้ดเต็มของหน้า ProfileForm พร้อมฟีเจอร์ 2FA จะอยู่ในไฟล์ `app/(main)/profile/ProfileForm.tsx`

```tsx
"use client"

import { useState } from "react"
import { authClient, useSession } from "@/lib/auth-client"
import {
    User, Mail, Save, Loader2, CheckCircle, AlertCircle,
    Lock, Eye, EyeOff, ShieldCheck, ShieldOff, QrCode, Copy, KeyRound
} from "lucide-react"
import Image from "next/image"
import QRCode from "qrcode"

export default function ProfileForm() {
    const { data: session, isPending } = useSession()

    // ── Profile State ──────────────────────────────────────
    const [name, setName] = useState("")
    const [nameInitialized, setNameInitialized] = useState(false)
    const [saving, setSaving] = useState(false)
    const [success, setSuccess] = useState("")
    const [error, setError] = useState("")

    // ── Password State ─────────────────────────────────────
    const [currentPassword, setCurrentPassword] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [showCurrentPassword, setShowCurrentPassword] = useState(false)
    const [showNewPassword, setShowNewPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [passwordSaving, setPasswordSaving] = useState(false)
    const [passwordSuccess, setPasswordSuccess] = useState("")
    const [passwordError, setPasswordError] = useState("")

    // ── TOTP State ─────────────────────────────────────────
    const [totpStep, setTotpStep] = useState<"idle" | "setup" | "verify" | "done">("idle")
    const [totpPassword, setTotpPassword] = useState("")
    const [showTotpPassword, setShowTotpPassword] = useState(false)
    const [qrDataUrl, setQrDataUrl] = useState("")
    const [totpUri, setTotpUri] = useState("")
    const [backupCodes, setBackupCodes] = useState<string[]>([])
    const [verifyCode, setVerifyCode] = useState("")
    const [totpLoading, setTotpLoading] = useState(false)
    const [totpError, setTotpError] = useState("")
    const [totpSuccess, setTotpSuccess] = useState("")
    const [disablePassword, setDisablePassword] = useState("")
    const [showDisablePassword, setShowDisablePassword] = useState(false)
    const [disableLoading, setDisableLoading] = useState(false)

    // ── Initialize name from session ───────────────────────
    if (session && !nameInitialized) {
        setName(session.user?.name || "")
        setNameInitialized(true)
    }

    // ── Handlers ───────────────────────────────────────────
    const handleUpdateProfile = async () => {
        if (!name.trim()) {
            setError("กรุณากรอกชื่อ")
            return
        }

        setSaving(true)
        setError("")
        setSuccess("")

        try {
            const res = await authClient.updateUser({
                name: name.trim(),
            })

            if (res.error) {
                setError(res.error.message || "เกิดข้อผิดพลาด")
            } else {
                setSuccess("อัปเดตโปรไฟล์สำเร็จ!")
                setTimeout(() => setSuccess(""), 3000)
            }
        } catch {
            setError("เกิดข้อผิดพลาดในการอัปเดต")
        } finally {
            setSaving(false)
        }
    }

    const handleChangePassword = async () => {
        setPasswordError("")
        setPasswordSuccess("")

        if (!currentPassword) {
            setPasswordError("กรุณากรอกรหัสผ่านปัจจุบัน")
            return
        }
        if (!newPassword) {
            setPasswordError("กรุณากรอกรหัสผ่านใหม่")
            return
        }
        if (newPassword.length < 8) {
            setPasswordError("รหัสผ่านใหม่ต้องมีอย่างน้อย 8 ตัวอักษร")
            return
        }
        if (newPassword !== confirmPassword) {
            setPasswordError("รหัสผ่านใหม่ไม่ตรงกัน")
            return
        }

        setPasswordSaving(true)

        try {
            const res = await authClient.changePassword({
                currentPassword,
                newPassword,
                revokeOtherSessions: true,
            })

            if (res.error) {
                setPasswordError(res.error.message || "เกิดข้อผิดพลาด")
            } else {
                setPasswordSuccess("เปลี่ยนรหัสผ่านสำเร็จ!")
                setCurrentPassword("")
                setNewPassword("")
                setConfirmPassword("")
                setTimeout(() => setPasswordSuccess(""), 3000)
            }
        } catch {
            setPasswordError("เกิดข้อผิดพลาดในการเปลี่ยนรหัสผ่าน")
        } finally {
            setPasswordSaving(false)
        }
    }

    // ── TOTP Handlers ──────────────────────────────────────
    const handleEnableTotp = async () => {
        if (!totpPassword) {
            setTotpError("กรุณากรอกรหัสผ่านเพื่อเปิดใช้งาน 2FA")
            return
        }

        setTotpLoading(true)
        setTotpError("")

        try {
            const res = await authClient.twoFactor.enable({
                password: totpPassword,
            })

            if (res.error) {
                if(res.error.code === "INVALID_PASSWORD") {
                    setTotpError("รหัสผ่านไม่ถูกต้อง")
                    return
                }
                setTotpError(res.error.message || "เกิดข้อผิดพลาด")
                return
            }

            if (res.data?.totpURI) {
                // สร้าง QR Code จาก TOTP URI
                const dataUrl = await QRCode.toDataURL(res.data.totpURI, {
                    width: 200,
                    margin: 2,
                    color: { dark: "#000000", light: "#ffffff" },
                })
                setQrDataUrl(dataUrl)
                setTotpUri(res.data.totpURI)
                setBackupCodes(res.data.backupCodes ?? [])
                setTotpStep("verify")
            }
        } catch {
            setTotpError("เกิดข้อผิดพลาดในการเปิดใช้งาน 2FA")
        } finally {
            setTotpLoading(false)
        }
    }

    const handleVerifyTotp = async () => {
        if (!verifyCode || verifyCode.length !== 6) {
            setTotpError("กรุณากรอกรหัส 6 หลักจากแอป Authenticator")
            return
        }

        setTotpLoading(true)
        setTotpError("")

        try {
            const res = await authClient.twoFactor.verifyTotp({
                code: verifyCode,
            })

            if (res.error) {
                if(res.error.code === "INVALID_CODE") {
                    setTotpError("รหัส 2FA ไม่ถูกต้อง")
                    return
                }
                setTotpError(res.error.message || "รหัสไม่ถูกต้อง")
                return
            }

            setTotpSuccess("เปิดใช้งาน 2FA สำเร็จ!")
            setTotpStep("done")
            setTimeout(() => {
                setTotpSuccess("")
                setTotpStep("idle")
                setTotpPassword("")
                setVerifyCode("")
                setQrDataUrl("")
                setTotpUri("")
            }, 5000)
        } catch {
            setTotpError("เกิดข้อผิดพลาดในการยืนยัน")
        } finally {
            setTotpLoading(false)
        }
    }

    const handleDisableTotp = async () => {
        if (!disablePassword) {
            setTotpError("กรุณากรอกรหัสผ่านเพื่อปิด 2FA")
            return
        }

        setDisableLoading(true)
        setTotpError("")

        try {
            const res = await authClient.twoFactor.disable({
                password: disablePassword,
            })

            if (res.error) {
                if(res.error.code === "INVALID_PASSWORD") {
                    setTotpError("รหัสผ่านไม่ถูกต้อง")
                    return
                }
                setTotpError(res.error.message || "เกิดข้อผิดพลาด")
                return
            }

            setTotpSuccess("ปิด 2FA สำเร็จ!")
            setDisablePassword("")
            setTimeout(() => setTotpSuccess(""), 3000)
        } catch {
            setTotpError("เกิดข้อผิดพลาดในการปิด 2FA")
        } finally {
            setDisableLoading(false)
        }
    }

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text)
    }

    // ── Loading ────────────────────────────────────────────
    if (isPending) {
        return (
            <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
            </div>
        )
    }

    if (!session) return null

    const initials = (session.user?.name || "U")
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)

    const userRole = (session.user as { role?: string })?.role || "user"
    const isTwoFactorEnabled = (session.user as { twoFactorEnabled?: boolean })?.twoFactorEnabled === true

    // ── Render ─────────────────────────────────────────────
    return (
        <div className="mx-auto max-w-2xl space-y-6">
            {/* ── Profile Card ── */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                    <User className="w-5 h-5 text-purple-500" />
                    ข้อมูลโปรไฟล์
                </h2>

                {/* Avatar + Info */}
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border">
                    {session.user?.image ? (
                        <Image
                            src={session.user.image}
                            alt="Avatar"
                            className="w-16 h-16 rounded-full ring-2 ring-purple-200 dark:ring-purple-800"
                            width={64}
                            height={64}
                        />
                    ) : (
                        <div className="w-16 h-16 rounded-full bg-linear-to-br from-purple-500 to-indigo-600 flex items-center justify-center ring-2 ring-purple-200 dark:ring-purple-800">
                            <span className="text-xl font-bold text-white">{initials}</span>
                        </div>
                    )}
                    <div>
                        <p className="text-base font-semibold text-foreground">{session.user?.name}</p>
                        <p className="text-sm text-muted-foreground">{session.user?.email}</p>
                        <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300">
                            {userRole.toUpperCase()}
                        </span>
                    </div>
                </div>

                {/* Form */}
                <div className="space-y-4">
                    {/* Email (read-only) */}
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">
                            <Mail className="w-4 h-4 inline mr-1.5 text-muted-foreground" />
                            อีเมล
                        </label>
                        <input
                            type="email"
                            value={session.user?.email || ""}
                            disabled
                            className="w-full px-3 py-2 rounded-lg border border-border bg-muted text-muted-foreground text-sm cursor-not-allowed"
                        />
                        <p className="text-xs text-muted-foreground mt-1">อีเมลไม่สามารถเปลี่ยนได้</p>
                    </div>

                    {/* Name */}
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">
                            <User className="w-4 h-4 inline mr-1.5 text-muted-foreground" />
                            ชื่อ
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="กรอกชื่อของคุณ"
                            className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition"
                        />
                    </div>

                    {/* Messages */}
                    {error && (
                        <div className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-lg">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            {error}
                        </div>
                    )}
                    {success && (
                        <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-3 py-2 rounded-lg">
                            <CheckCircle className="w-4 h-4 shrink-0" />
                            {success}
                        </div>
                    )}

                    {/* Save Button */}
                    <div className="flex justify-end">
                        <button
                            onClick={handleUpdateProfile}
                            disabled={saving}
                            className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white text-sm font-medium rounded-lg transition"
                        >
                            {saving ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                <Save className="w-4 h-4" />
                            )}
                            {saving ? "กำลังบันทึก..." : "บันทึก"}
                        </button>
                    </div>
                </div>
            </div>

            {/* ── Change Password Card ── */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                    <Lock className="w-5 h-5 text-purple-500" />
                    เปลี่ยนรหัสผ่าน
                </h2>

                <div className="space-y-4">
                    {/* Current Password */}
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">
                            รหัสผ่านปัจจุบัน
                        </label>
                        <div className="relative">
                            <input
                                type={showCurrentPassword ? "text" : "password"}
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                                placeholder="กรอกรหัสผ่านปัจจุบัน"
                                className="w-full px-3 py-2 pr-10 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition"
                            />
                            <button
                                type="button"
                                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition"
                            >
                                {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    {/* New Password */}
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">
                            รหัสผ่านใหม่
                        </label>
                        <div className="relative">
                            <input
                                type={showNewPassword ? "text" : "password"}
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                placeholder="อย่างน้อย 8 ตัวอักษร"
                                className="w-full px-3 py-2 pr-10 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition"
                            />
                            <button
                                type="button"
                                onClick={() => setShowNewPassword(!showNewPassword)}
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition"
                            >
                                {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">
                            ยืนยันรหัสผ่านใหม่
                        </label>
                        <div className="relative">
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="กรอกรหัสผ่านใหม่อีกครั้ง"
                                className="w-full px-3 py-2 pr-10 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition"
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition"
                            >
                                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    {/* Password Messages */}
                    {passwordError && (
                        <div className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-lg">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            {passwordError}
                        </div>
                    )}
                    {passwordSuccess && (
                        <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-3 py-2 rounded-lg">
                            <CheckCircle className="w-4 h-4 shrink-0" />
                            {passwordSuccess}
                        </div>
                    )}

                    {/* Change Password Button */}
                    <div className="flex justify-end">
                        <button
                            onClick={handleChangePassword}
                            disabled={passwordSaving}
                            className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white text-sm font-medium rounded-lg transition"
                        >
                            {passwordSaving ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                <Lock className="w-4 h-4" />
                            )}
                            {passwordSaving ? "กำลังเปลี่ยน..." : "เปลี่ยนรหัสผ่าน"}
                        </button>
                    </div>
                </div>
            </div>

            {/* ── Two-Factor Authentication Card ── */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-purple-500" />
                    การยืนยันตัวตนสองขั้นตอน (2FA)
                </h2>

                {/* สถานะปัจจุบัน */}
                <div className="flex items-center gap-3 mb-6 p-3 rounded-lg bg-muted/50">
                    {isTwoFactorEnabled ? (
                        <>
                            <ShieldCheck className="w-5 h-5 text-green-500" />
                            <div>
                                <p className="text-sm font-medium text-green-700 dark:text-green-400">เปิดใช้งานแล้ว</p>
                                <p className="text-xs text-muted-foreground">บัญชีของคุณได้รับการปกป้องด้วย 2FA</p>
                            </div>
                        </>
                    ) : (
                        <>
                            <ShieldOff className="w-5 h-5 text-amber-500" />
                            <div>
                                <p className="text-sm font-medium text-amber-700 dark:text-amber-400">ยังไม่เปิดใช้งาน</p>
                                <p className="text-xs text-muted-foreground">เปิดใช้งาน 2FA เพื่อเพิ่มความปลอดภัย</p>
                            </div>
                        </>
                    )}
                </div>

                {/* Messages */}
                {totpError && (
                    <div className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-lg mb-4">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        {totpError}
                    </div>
                )}
                {totpSuccess && (
                    <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-3 py-2 rounded-lg mb-4">
                        <CheckCircle className="w-4 h-4 shrink-0" />
                        {totpSuccess}
                    </div>
                )}

                {/* ── ยังไม่เปิด 2FA → แสดงฟอร์มเปิด ── */}
                {!isTwoFactorEnabled && totpStep === "idle" && (
                    <div className="space-y-4">
                        <p className="text-sm text-muted-foreground">
                            กรอกรหัสผ่านของคุณเพื่อเริ่มตั้งค่า 2FA ด้วยแอป Authenticator (เช่น Google Authenticator, Authy)
                        </p>
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-1.5">รหัสผ่าน</label>
                            <div className="relative">
                                <input
                                    type={showTotpPassword ? "text" : "password"}
                                    value={totpPassword}
                                    onChange={(e) => setTotpPassword(e.target.value)}
                                    placeholder="กรอกรหัสผ่านของคุณ"
                                    className="w-full px-3 py-2 pr-10 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowTotpPassword(!showTotpPassword)}
                                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition"
                                >
                                    {showTotpPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>
                        <div className="flex justify-end">
                            <button
                                onClick={handleEnableTotp}
                                disabled={totpLoading}
                                className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white text-sm font-medium rounded-lg transition"
                            >
                                {totpLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <QrCode className="w-4 h-4" />}
                                {totpLoading ? "กำลังสร้าง QR Code..." : "เปิดใช้งาน 2FA"}
                            </button>
                        </div>
                    </div>
                )}

                {/* ── สแกน QR Code + ยืนยัน ── */}
                {totpStep === "verify" && (
                    <div className="space-y-4">
                        <div className="text-center">
                            <p className="text-sm font-medium text-foreground mb-3">
                                สแกน QR Code ด้วยแอป Authenticator
                            </p>
                            {qrDataUrl && (
                                <div className="inline-block p-3 bg-white rounded-xl shadow-sm border border-border">
                                    <Image src={qrDataUrl} alt="TOTP QR Code" width={200} height={200} />
                                </div>
                            )}
                        </div>

                        {/* Manual URI */}
                        {totpUri && (
                            <div>
                                <p className="text-xs text-muted-foreground mb-1">หรือกรอก Secret Key ด้วยตนเอง:</p>
                                <div className="flex gap-2">
                                    <code className="flex-1 px-2 py-1.5 bg-muted rounded text-xs break-all font-mono">
                                        {totpUri}
                                    </code>
                                    <button
                                        onClick={() => copyToClipboard(totpUri)}
                                        className="px-2 py-1.5 text-muted-foreground hover:text-foreground transition"
                                        title="คัดลอก"
                                    >
                                        <Copy className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Backup Codes */}
                        {backupCodes.length > 0 && (
                            <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
                                <p className="text-sm font-medium text-amber-800 dark:text-amber-300 mb-2 flex items-center gap-1.5">
                                    <KeyRound className="w-4 h-4" />
                                    Backup Codes — บันทึกไว้ในที่ปลอดภัย!
                                </p>
                                <p className="text-xs text-amber-700 dark:text-amber-400 mb-2">
                                    ใช้สำหรับเข้าสู่ระบบเมื่อไม่มีแอป Authenticator แต่ละรหัสใช้ได้ครั้งเดียว
                                </p>
                                <div className="grid grid-cols-2 gap-1.5">
                                    {backupCodes.map((code, i) => (
                                        <code key={i} className="px-2 py-1 bg-white dark:bg-gray-800 rounded text-xs font-mono text-center">
                                            {code}
                                        </code>
                                    ))}
                                </div>
                                <button
                                    onClick={() => copyToClipboard(backupCodes.join("\n"))}
                                    className="mt-2 text-xs text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1"
                                >
                                    <Copy className="w-3 h-3" /> คัดลอกทั้งหมด
                                </button>
                            </div>
                        )}

                        {/* Verify Code */}
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-1.5">
                                กรอกรหัส 6 หลักจากแอป Authenticator
                            </label>
                            <input
                                type="text"
                                value={verifyCode}
                                onChange={(e) => setVerifyCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                                placeholder="000000"
                                maxLength={6}
                                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm text-center tracking-[0.3em] font-mono focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition"
                            />
                        </div>

                        <div className="flex justify-between">
                            <button
                                onClick={() => { setTotpStep("idle"); setTotpError(""); setVerifyCode("") }}
                                className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition"
                            >
                                ยกเลิก
                            </button>
                            <button
                                onClick={handleVerifyTotp}
                                disabled={totpLoading || verifyCode.length !== 6}
                                className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white text-sm font-medium rounded-lg transition"
                            >
                                {totpLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                                {totpLoading ? "กำลังยืนยัน..." : "ยืนยันและเปิดใช้งาน"}
                            </button>
                        </div>
                    </div>
                )}

                {/* ── เปิดอยู่แล้ว → แสดงปุ่มปิด ── */}
                {isTwoFactorEnabled && totpStep === "idle" && (
                    <div className="space-y-4">
                        <p className="text-sm text-muted-foreground">
                            กรอกรหัสผ่านเพื่อปิดการยืนยันตัวตนสองขั้นตอน
                        </p>
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-1.5">รหัสผ่าน</label>
                            <div className="relative">
                                <input
                                    type={showDisablePassword ? "text" : "password"}
                                    value={disablePassword}
                                    onChange={(e) => setDisablePassword(e.target.value)}
                                    placeholder="กรอกรหัสผ่านของคุณ"
                                    className="w-full px-3 py-2 pr-10 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowDisablePassword(!showDisablePassword)}
                                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition"
                                >
                                    {showDisablePassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>
                        <div className="flex justify-end">
                            <button
                                onClick={handleDisableTotp}
                                disabled={disableLoading}
                                className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-sm font-medium rounded-lg transition"
                            >
                                {disableLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldOff className="w-4 h-4" />}
                                {disableLoading ? "กำลังปิด..." : "ปิด 2FA"}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
```

> **Flow สรุป:**
> 1. ผู้ใช้กรอก Password → คลิก "เปิดใช้งาน 2FA"
> 2. ระบบเรียก `twoFactor.enable({ password })` → ได้ TOTP URI + Backup Codes
> 3. สร้าง QR Code ด้วย `QRCode.toDataURL()` → แสดงให้สแกน
> 4. ผู้ใช้สแกน QR ด้วย Google Authenticator / Authy → กรอกรหัส 6 หลัก
> 5. เรียก `twoFactor.verifyTotp({ code })` → เปิดใช้งานสำเร็จ
> 6. Backup Codes แสดงเป็น grid ให้บันทึกไว้ (ใช้ได้ครั้งเดียวต่อรหัส)

#### 11.4 สร้างหน้า Verify 2FA (Sign-in Flow)

เมื่อผู้ใช้ที่เปิด 2FA ทำการ Sign-in → `twoFactorClient` จะเรียก `onTwoFactorRedirect()` → redirect มาที่หน้านี้

สร้างไฟล์ `app/(auth)/auth/verify-2fa/page.tsx`:

```tsx
"use client"

import { useState } from "react"
import { authClient } from "@/lib/auth-client"
import { ShieldCheck, Loader2, AlertCircle, KeyRound } from "lucide-react"
import Link from "next/link"

export default function Verify2FAPage() {
    const [code, setCode] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [useBackupCode, setUseBackupCode] = useState(false)

    const handleVerifyTotp = async () => {
        if (!code) {
            setError("กรุณากรอกรหัส")
            return
        }

        setLoading(true)
        setError("")

        try {
            const res = await authClient.twoFactor.verifyTotp({
                code,
                trustDevice: true,
            })

            if (res.error) {
                if(res.error.code === "INVALID_CODE") {
                    setError("รหัส 2FA ไม่ถูกต้อง")
                    return
                }
                setError(res.error.message || "รหัสไม่ถูกต้อง")
            } else {
                window.location.href = "/dashboard"
            }
        } catch {
            setError("เกิดข้อผิดพลาด")
        } finally {
            setLoading(false)
        }
    }

    const handleVerifyBackupCode = async () => {
        if (!code) {
            setError("กรุณากรอก Backup Code")
            return
        }

        setLoading(true)
        setError("")

        try {
            const res = await authClient.twoFactor.verifyBackupCode({
                code,
                trustDevice: true,
            })

            if (res.error) {
                if(res.error.code === "INVALID_BACKUP_CODE") {
                    setError("Backup Code ไม่ถูกต้อง")
                    return
                }
                setError(res.error.message || "Backup Code ไม่ถูกต้อง")
            } else {
                window.location.href = "/dashboard"
            }
        } catch {
            setError("เกิดข้อผิดพลาด")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 px-4">
            <div className="max-w-md w-full p-8 bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800">
                <div className="text-center mb-6">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center">
                        {useBackupCode ? (
                            <KeyRound className="w-7 h-7 text-purple-600 dark:text-purple-400" />
                        ) : (
                            <ShieldCheck className="w-7 h-7 text-purple-600 dark:text-purple-400" />
                        )}
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                        {useBackupCode ? "Backup Code" : "ยืนยันตัวตน 2FA"}
                    </h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        {useBackupCode
                            ? "กรอก Backup Code ที่คุณบันทึกไว้"
                            : "กรอกรหัส 6 หลักจากแอป Authenticator"
                        }
                    </p>
                </div>

                {error && (
                    <div className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-lg mb-4">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        {error}
                    </div>
                )}

                <div className="space-y-4">
                    <input
                        type="text"
                        value={code}
                        onChange={(e) => {
                            if (useBackupCode) {
                                setCode(e.target.value)
                            } else {
                                setCode(e.target.value.replace(/\D/g, "").slice(0, 6))
                            }
                        }}
                        placeholder={useBackupCode ? "Backup Code" : "000000"}
                        maxLength={useBackupCode ? 20 : 6}
                        autoFocus
                        className="w-full px-3 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-foreground text-center tracking-[0.3em] font-mono text-lg focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition"
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                useBackupCode ? handleVerifyBackupCode() : handleVerifyTotp()
                            }
                        }}
                    />

                    <button
                        onClick={useBackupCode ? handleVerifyBackupCode : handleVerifyTotp}
                        disabled={loading || !code}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-medium rounded-lg transition"
                    >
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                        {loading ? "กำลังตรวจสอบ..." : "ยืนยัน"}
                    </button>

                    <div className="text-center">
                        <button
                            onClick={() => { setUseBackupCode(!useBackupCode); setCode(""); setError("") }}
                            className="text-sm text-purple-600 dark:text-purple-400 hover:underline"
                        >
                            {useBackupCode ? "ใช้รหัสจากแอป Authenticator แทน" : "ใช้ Backup Code แทน"}
                        </button>
                    </div>

                    <div className="text-center">
                        <Link href="/auth/signin" className="text-sm text-muted-foreground hover:text-foreground transition">
                            กลับไปหน้าเข้าสู่ระบบ
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
```

> **`trustDevice: true`** — หลังยืนยัน 2FA สำเร็จ อุปกรณ์นี้จะถูกจดจำไว้ ไม่ต้องยืนยัน 2FA อีกในครั้งถัดไป


#### 11.5 Verify Email ผ่าน Gmail (Email Provider)

**ติดตั้ง Nodemailer:**
```bash
pnpm install nodemailer 
pnpm add -D @types/nodemailer
```

**สร้าง Gmail App Password:**
1. ไปที่ https://myaccount.google.com/security
2. เปิดใช้งาน **2-Step Verification**
3. ไปที่ **App passwords** → สร้าง App Password ใหม่ ไปที่ลิงก์นี้ก็ได้: https://myaccount.google.com/apppasswords
4. คัดลอก Password ที่ได้ไปใส่ใน `.env` (GMAIL_APP_PASSWORD)

**เพิ่มตัวแปรใน `.env`:**
```env
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=465
GMAIL_USER="your@gmail.com"
GMAIL_APP_PASSWORD="xxxx xxxx xxxx xxxx"
```

**อัปเดต `lib/auth.ts` — เพิ่ม Nodemailer + Email Verification:**

เพิ่ม import nodemailer และสร้าง SMTP transporter ที่ด้านบนของไฟล์:

```typescript
import nodemailer from "nodemailer"

// สร้าง SMTP transporter สำหรับ Gmail
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 465,
    secure: true,
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
    },
})
```

จากนั้นเพิ่ม `emailVerification` block ใน Better Auth config:

```typescript
export const auth = betterAuth({
    // ... database, emailAndPassword config ...
    emailVerification: {
        sendOnSignUp: true,
        sendVerificationEmail: async ({ user, url }) => {
            await transporter.sendMail({
                from: `"AI Native App" <${process.env.GMAIL_USER}>`,
                to: user.email,
                subject: "ยืนยันอีเมลของคุณ - AI Native App",
                html: `
                    <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto; padding: 24px;">
                        <h1 style="color: #7c3aed; font-size: 24px;">ยืนยันอีเมล</h1>
                        <p>สวัสดีคุณ ${user.name},</p>
                        <p>คลิกปุ่มด้านล่างเพื่อยืนยันอีเมลของคุณ:</p>
                        <a href="${url}" style="display: inline-block; padding: 12px 24px; background: #10b981; color: white; text-decoration: none; border-radius: 8px; font-weight: 600; margin: 16px 0;">
                            ยืนยันอีเมล
                        </a>
                        <p style="color: #9ca3af; font-size: 12px;">หากคุณไม่ได้สมัครสมาชิก กรุณาเพิกเฉยอีเมลนี้</p>
                    </div>
                `,
            })
        },
    },
    // ... socialProviders, plugins, session ...
})
```

> **`sendOnSignUp: true`** — ส่งอีเมลยืนยันอัตโนมัติเมื่อสมัครสมาชิกใหม่

**เพิ่ม Email Verification Card ใน `ProfileForm.tsx`:**

เพิ่ม import icons:
```tsx
import { MailCheck, MailX, Send } from "lucide-react"
```

เพิ่ม state สำหรับ Email Verification:
```tsx
// ── Email Verification State ───────────────────────────
const [emailVerifySending, setEmailVerifySending] = useState(false)
const [emailVerifySuccess, setEmailVerifySuccess] = useState("")
const [emailVerifyError, setEmailVerifyError] = useState("")
```

เพิ่ม handler สำหรับส่งอีเมลยืนยัน:
```tsx
// ── Email Verification Handler ─────────────────────────
const handleSendVerificationEmail = async () => {
    setEmailVerifySending(true)
    setEmailVerifyError("")
    setEmailVerifySuccess("")

    try {
        const res = await authClient.sendVerificationEmail({
            email: session?.user?.email || "",
            callbackURL: "/auth/verify-email",
        })

        if (res.error) {
            setEmailVerifyError(res.error.message || "เกิดข้อผิดพลาด")
        } else {
            setEmailVerifySuccess("ส่งอีเมลยืนยันสำเร็จ! กรุณาตรวจสอบอีเมลของคุณ")
            setTimeout(() => setEmailVerifySuccess(""), 5000)
        }
    } catch {
        setEmailVerifyError("เกิดข้อผิดพลาดในการส่งอีเมล")
    } finally {
        setEmailVerifySending(false)
    }
}
```

เพิ่ม derived state:
```tsx
const isEmailVerified = session.user?.emailVerified === true
```

เพิ่ม Email Verification Card (ระหว่าง Profile Card กับ Change Password Card):

```tsx
{/* ── Email Verification Card ── */}
<div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
    <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
        <Mail className="w-5 h-5 text-purple-500" />
        สถานะยืนยันอีเมล
    </h2>

    <div className="flex items-center gap-3 mb-4 p-3 rounded-lg bg-muted/50">
        {isEmailVerified ? (
            <>
                <MailCheck className="w-5 h-5 text-green-500" />
                <div>
                    <p className="text-sm font-medium text-green-700 dark:text-green-400">ยืนยันอีเมลแล้ว</p>
                    <p className="text-xs text-muted-foreground">อีเมล {session.user?.email} ได้รับการยืนยันแล้ว</p>
                </div>
            </>
        ) : (
            <>
                <MailX className="w-5 h-5 text-amber-500" />
                <div>
                    <p className="text-sm font-medium text-amber-700 dark:text-amber-400">ยังไม่ได้ยืนยันอีเมล</p>
                    <p className="text-xs text-muted-foreground">กรุณายืนยันอีเมลเพื่อเปิดใช้งานฟีเจอร์ทั้งหมด</p>
                </div>
            </>
        )}
    </div>

    {/* ถ้ายังไม่ verify → แสดงปุ่มส่งอีเมลยืนยัน */}
    {!isEmailVerified && (
        <div className="flex justify-end">
            <button
                onClick={handleSendVerificationEmail}
                disabled={emailVerifySending}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white text-sm font-medium rounded-lg transition"
            >
                {emailVerifySending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                {emailVerifySending ? "กำลังส่ง..." : "ส่งอีเมลยืนยัน"}
            </button>
        </div>
    )}
</div>
```

> **Flow:** กดปุ่ม "ส่งอีเมลยืนยัน" → `authClient.sendVerificationEmail()` → เซิร์ฟเวอร์เรียก `sendVerificationEmail` ใน auth.ts → ส่ง Gmail พร้อมลิงก์ verify → ผู้ใช้คลิกลิงก์ → redirect ไปหน้า `/auth/verify-email?token=xxx`

---

#### 11.6 สร้างหน้า Verify Email

สร้างไฟล์ `app/(auth)/auth/verify-email/page.tsx`:

```tsx
"use client"

import { useEffect, useState } from "react"
import { authClient } from "@/lib/auth-client"
import { MailCheck, Loader2, AlertCircle, Sparkles } from "lucide-react"
import Link from "next/link"

export default function VerifyEmailPage() {
    const [status, setStatus] = useState<"loading" | "success" | "error">("loading")
    const [errorMessage, setErrorMessage] = useState("")

    useEffect(() => {
        // อ่าน token จาก URL query parameter
        const params = new URLSearchParams(window.location.search)
        const token = params.get("token")

        if (!token) {
            setStatus("error")
            setErrorMessage("ไม่พบ Token สำหรับยืนยันอีเมล")
            return
        }

        // เรียก Better Auth verify email
        authClient.verifyEmail({ query: { token } }).then((res) => {
            if (res.error) {
                setStatus("error")
                setErrorMessage(res.error.message || "ไม่สามารถยืนยันอีเมลได้")
            } else {
                setStatus("success")
            }
        }).catch(() => {
            setStatus("error")
            setErrorMessage("เกิดข้อผิดพลาดในการยืนยันอีเมล")
        })
    }, [])

    return (
        <div className="space-y-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-purple-600" />
                <span className="text-xl font-bold">AI Native App</span>
            </div>

            {status === "loading" && (
                <div className="flex flex-col items-center space-y-4 text-center">
                    <Loader2 className="h-12 w-12 animate-spin text-purple-500" />
                    <h1 className="text-2xl font-semibold tracking-tight">
                        กำลังยืนยันอีเมล...
                    </h1>
                    <p className="text-sm text-muted-foreground">กรุณารอสักครู่</p>
                </div>
            )}

            {status === "success" && (
                <div className="flex flex-col items-center space-y-4 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
                        <MailCheck className="h-8 w-8 text-green-500" />
                    </div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        ยืนยันอีเมลสำเร็จ!
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        อีเมลของคุณได้รับการยืนยันเรียบร้อยแล้ว
                    </p>
                    <Link
                        href="/dashboard"
                        className="inline-flex items-center gap-2 px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition"
                    >
                        ไปหน้า Dashboard
                    </Link>
                </div>
            )}

            {status === "error" && (
                <div className="flex flex-col items-center space-y-4 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10">
                        <AlertCircle className="h-8 w-8 text-red-500" />
                    </div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        ยืนยันอีเมลไม่สำเร็จ
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        {errorMessage}
                    </p>
                    <Link
                        href="/profile"
                        className="inline-flex items-center gap-2 px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition"
                    >
                        กลับไปหน้าโปรไฟล์
                    </Link>
                </div>
            )}

            <p className="text-center text-sm text-muted-foreground">
                <Link
                    href="/auth/signin"
                    className="font-medium text-purple-500 hover:text-purple-400"
                >
                    กลับไปหน้าเข้าสู่ระบบ
                </Link>
            </p>
        </div>
    )
}
```

> **Flow:** ผู้ใช้คลิกลิงก์ในอีเมล → Redirect มาที่ `/auth/verify-email?token=xxx` → `useEffect` อ่าน token → `authClient.verifyEmail({ query: { token } })` → แสดง Loading → Success (MailCheck สีเขียว) หรือ Error (AlertCircle สีแดง)

> หน้านี้อยู่ภายใต้ `(auth)` route group → ใช้ Auth Layout (split-screen กับ AuthBranding)

---

#### 11.7 Forgot Password ผ่าน Gmail

**เพิ่ม `sendResetPassword` ใน `emailAndPassword` config ของ `lib/auth.ts`:**

```typescript
emailAndPassword: {
  enabled: true,
  sendResetPassword: async ({ user, url }) => {
      await transporter.sendMail({
          from: `"AI Native App" <${process.env.GMAIL_USER}>`,
          to: user.email,
          subject: "รีเซ็ตรหัสผ่าน - AI Native App",
          html: `
              <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto; padding: 24px;">
                  <h1 style="color: #7c3aed; font-size: 24px;">รีเซ็ตรหัสผ่าน</h1>
                  <p>สวัสดีคุณ ${user.name},</p>
                  <p>เราได้รับคำขอรีเซ็ตรหัสผ่านของคุณ คลิกปุ่มด้านล่างเพื่อตั้งรหัสผ่านใหม่:</p>
                  <a href="${url}" style="display: inline-block; padding: 12px 24px; background: #7c3aed; color: white; text-decoration: none; border-radius: 8px; font-weight: 600; margin: 16px 0;">
                      ตั้งรหัสผ่านใหม่
                  </a>
                  <p style="color: #6b7280; font-size: 14px;">ลิงก์นี้จะหมดอายุใน 1 ชั่วโมง</p>
                  <p style="color: #9ca3af; font-size: 12px;">หากคุณไม่ได้ร้องขอ กรุณาเพิกเฉยอีเมลนี้</p>
              </div>
          `,
      })
  },
},
```

**Client API ที่ใช้:** `authClient.requestPasswordReset()` (ไม่ใช่ `forgetPassword`)

```tsx
const res = await authClient.requestPasswordReset({
    email,
    redirectTo: "/auth/reset-password",
})
```

> **`sendResetPassword`** — เมื่อ client เรียก `requestPasswordReset({ email })` เซิร์ฟเวอร์จะเรียก callback นี้ → ส่ง Gmail พร้อมลิงก์ reset → ลิงก์จะ redirect ไป `/auth/reset-password?token=xxx`

---

#### 11.8 สร้างหน้า Forgot Password & Reset Password

**อัปเดต `app/(auth)/auth/forgot-password/ForgotPasswordForm.tsx`:**

```tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Sparkles, ArrowLeft, CheckCircle, AlertCircle } from "lucide-react"
import { authClient } from "@/lib/auth-client"

export default function ForgotPasswordForm() {
    const [email, setEmail] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [error, setError] = useState("")

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError("")

        try {
            const res = await authClient.requestPasswordReset({
                email,
                redirectTo: "/auth/reset-password",
            })

            if (res.error) {
                setError(res.error.message || "เกิดข้อผิดพลาด")
            } else {
                setIsSubmitted(true)
            }
        } catch {
            setError("เกิดข้อผิดพลาดในการส่งอีเมล")
        } finally {
            setIsLoading(false)
        }
    }

    if (isSubmitted) {
        return (
            <div className="space-y-6">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <Sparkles className="h-6 w-6 text-purple-600" />
                    <span className="text-xl font-bold">AI Native App</span>
                </div>

                <div className="flex flex-col items-center space-y-4 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
                        <CheckCircle className="h-8 w-8 text-green-500" />
                    </div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        ตรวจสอบอีเมลของคุณ
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        เราได้ส่งลิงก์สำหรับรีเซ็ตรหัสผ่านไปที่{" "}
                        <span className="font-medium text-foreground">{email}</span>
                    </p>
                </div>

                <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => setIsSubmitted(false)}
                >
                    ลองอีเมลอื่น
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                    <Link
                        href="/auth/signin"
                        className="inline-flex items-center gap-1 font-medium text-purple-500 hover:text-purple-400"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        กลับไปหน้าเข้าสู่ระบบ
                    </Link>
                </p>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-purple-600" />
                <span className="text-xl font-bold">AI Native App</span>
            </div>

            {/* Header */}
            <div className="space-y-2">
                <h1 className="text-2xl font-semibold tracking-tight">
                    ลืมรหัสผ่าน?
                </h1>
                <p className="text-sm text-muted-foreground">
                    ไม่ต้องกังวล เราจะส่งลิงก์สำหรับรีเซ็ตรหัสผ่านให้คุณ
                </p>
            </div>

            {/* Email Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                    <div className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-lg">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        {error}
                    </div>
                )}

                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoComplete="email"
                    />
                </div>

                <Button
                    type="submit"
                    className="w-full bg-purple-600 py-5 text-white hover:bg-purple-700"
                    disabled={isLoading}
                >
                    {isLoading ? "กำลังส่ง..." : "รีเซ็ตรหัสผ่าน"}
                </Button>
            </form>

            {/* Back to Sign In */}
            <p className="text-center text-sm text-muted-foreground">
                <Link
                    href="/auth/signin"
                    className="inline-flex items-center gap-1 font-medium text-purple-500 hover:text-purple-400"
                >
                    <ArrowLeft className="h-4 w-4" />
                    กลับไปหน้าเข้าสู่ระบบ
                </Link>
            </p>
        </div>
    )
}
```

> **สำคัญ:** Client API ที่ถูกต้องคือ `authClient.requestPasswordReset()` ไม่ใช่ `forgetPassword()`

**สร้างหน้า Reset Password — `app/(auth)/auth/reset-password/page.tsx`:**

```tsx
import { Metadata } from "next"
import ResetPasswordForm from "./ResetPasswordForm"

export const metadata: Metadata = {
    title: "ตั้งรหัสผ่านใหม่",
    description:
        "ตั้งรหัสผ่านใหม่ AI Native App — กรอกรหัสผ่านใหม่เพื่อเข้าสู่ระบบอีกครั้ง",
}

export default function ResetPasswordPage() {
    return <ResetPasswordForm />
}

```

**สร้าง `app/(auth)/auth/reset-password/ResetPasswordForm.tsx`:**

```tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Sparkles, ArrowLeft, CheckCircle, AlertCircle, Eye, EyeOff } from "lucide-react"
import { authClient } from "@/lib/auth-client"

export default function ResetPasswordForm() {
    const searchParams = useSearchParams()
    const token = searchParams.get("token")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirm, setShowConfirm] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)
    const [error, setError] = useState(token ? "" : "ลิงก์ไม่ถูกต้องหรือหมดอายุ")

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")

        if (password.length < 8) {
            setError("รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร")
            return
        }

        if (password !== confirmPassword) {
            setError("รหัสผ่านไม่ตรงกัน")
            return
        }

        setIsLoading(true)

        try {
            const res = await authClient.resetPassword({
                newPassword: password,
                token: token!,
            })

            if (res.error) {
                setError(res.error.message || "เกิดข้อผิดพลาด")
            } else {
                setIsSuccess(true)
            }
        } catch {
            setError("เกิดข้อผิดพลาดในการตั้งรหัสผ่านใหม่")
        } finally {
            setIsLoading(false)
        }
    }

    if (isSuccess) {
        return (
            <div className="space-y-6">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <Sparkles className="h-6 w-6 text-purple-600" />
                    <span className="text-xl font-bold">AI Native App</span>
                </div>

                <div className="flex flex-col items-center space-y-4 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
                        <CheckCircle className="h-8 w-8 text-green-500" />
                    </div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        ตั้งรหัสผ่านใหม่สำเร็จ!
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        คุณสามารถเข้าสู่ระบบด้วยรหัสผ่านใหม่ได้แล้ว
                    </p>
                </div>

                <Link href="/auth/signin">
                    <Button className="w-full bg-purple-600 py-5 text-white hover:bg-purple-700">
                        ไปหน้าเข้าสู่ระบบ
                    </Button>
                </Link>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-purple-600" />
                <span className="text-xl font-bold">AI Native App</span>
            </div>

            {/* Header */}
            <div className="space-y-2">
                <h1 className="text-2xl font-semibold tracking-tight">
                    ตั้งรหัสผ่านใหม่
                </h1>
                <p className="text-sm text-muted-foreground">
                    กรอกรหัสผ่านใหม่ของคุณ
                </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                    <div className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-lg">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        {error}
                    </div>
                )}

                <div className="space-y-2">
                    <Label htmlFor="password">รหัสผ่านใหม่</Label>
                    <div className="relative">
                        <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="อย่างน้อย 8 ตัวอักษร"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            minLength={8}
                            className="pr-10"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition"
                        >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="confirm-password">ยืนยันรหัสผ่านใหม่</Label>
                    <div className="relative">
                        <Input
                            id="confirm-password"
                            type={showConfirm ? "text" : "password"}
                            placeholder="กรอกรหัสผ่านอีกครั้ง"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            minLength={8}
                            className="pr-10"
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirm(!showConfirm)}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition"
                        >
                            {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>
                </div>

                <Button
                    type="submit"
                    className="w-full bg-purple-600 py-5 text-white hover:bg-purple-700"
                    disabled={isLoading}
                >
                    {isLoading ? "กำลังบันทึก..." : "ตั้งรหัสผ่านใหม่"}
                </Button>
            </form>

            {/* Back to Sign In */}
            <p className="text-center text-sm text-muted-foreground">
                <Link
                    href="/auth/signin"
                    className="inline-flex items-center gap-1 font-medium text-purple-500 hover:text-purple-400"
                >
                    <ArrowLeft className="h-4 w-4" />
                    กลับไปหน้าเข้าสู่ระบบ
                </Link>
            </p>
        </div>
    )
}

```

> **Flow ทั้งหมดของ Forgot Password:**
> 1. ผู้ใช้ไปที่ `/auth/forgot-password` → กรอกอีเมล → กด "รีเซ็ตรหัสผ่าน"
> 2. Client เรียก `authClient.requestPasswordReset({ email, redirectTo: "/auth/reset-password" })`
> 3. Server เรียก `sendResetPassword` → ส่ง Gmail พร้อมลิงก์
> 4. ผู้ใช้คลิกลิงก์ในอีเมล → Redirect มาที่ `/auth/reset-password?token=xxx`
> 5. `useSearchParams()` อ่าน token → กรอกรหัสผ่านใหม่ → `authClient.resetPassword({ newPassword, token })`
> 6. สำเร็จ → แสดงข้อความ + ลิงก์ไปหน้า Sign In

## Next.js 16: The AI-Native Developer Masterclass - Day 6

### การสร้างฐานความรู้ AI ด้วย Vector Database และ Ingestion Pipeline

1. [Section 1: Embeddings Fundamentals](#section-1-embeddings-fundamentals)
    - ทำความเข้าใจ Text Embeddings คืออะไร
    - การแปลงข้อความเป็นเวกเตอร์ตัวเลข
    - Cosine Similarity และการค้นหาเชิงความหมาย

2. [Section 2: pgVector on Neon](#section-2-pgvector-on-neon)
    - การตั้งค่า Extension pgVector
    - การสร้างตารางเก็บข้อมูล Vector
    - การเขียน SQL Query สำหรับ Similarity Search

3. [Section 3: Document Processing](#section-3-document-processing)
    - Document Loader สำหรับ TXT, CSV และ PDF
    - Text Splitting: การแบ่งข้อความเป็น Chunks
    - Chunking Strategies

4. [Section 4: Ingestion Pipeline](#section-4-ingestion-pipeline)
    - สร้าง Script อัตโนมัติสำหรับ Ingestion
    - การแปลง Chunks เป็น Embeddings ด้วย OpenAI
    - การบันทึก Embeddings ลงใน pgVector
    - Workshop: นำเอกสารองค์กรเข้าสู่ Vector Database

5. [Section 5: Similarity Search & Testing](#section-5-similarity-search--testing)
    - การเขียน Query เพื่อค้นหาข้อมูลจากความหมาย
    - ทดสอบ Similarity Search ด้วย Prisma
    - Workshop: สร้าง API Endpoint สำหรับ Search

---

### Section 1: Embeddings Fundamentals

#### 1.1 Embeddings คืออะไร?

**Embeddings คืออะไร?**
- Embeddings คือการแปลงข้อความให้เป็นตัวเลข (Vector) ที่สามารถเปรียบเทียบความคล้ายคลึงกันได้
- ใช้ในการค้นหาข้อมูลที่มีความหมายใกล้เคียงกัน (Semantic Search)
- OpenAI ใช้โมเดล `text-embedding-3-small` หรือ `text-embedding-3-large` ที่ให้เวกเตอร์ขนาด 1536 dimensions

**Embeddings** คือการแปลงข้อความ (Text) ให้เป็นเวกเตอร์ตัวเลข (Numerical Vector) ที่สามารถเปรียบเทียบความหมายได้ ตัวอย่างเช่น:

```
"แมวกินปลา" → [0.021, -0.034, 0.087, 0.015, ...]  (1536 dimensions)
"หมากินข้าว" → [0.019, -0.032, 0.091, 0.013, ...]  (1536 dimensions)
"รถยนต์วิ่งเร็ว" → [0.145, 0.067, -0.023, 0.198, ...]  (1536 dimensions)
```

> **สังเกต:** ข้อความที่มีความหมายคล้ายกัน จะมีค่าเวกเตอร์ที่ใกล้เคียงกัน ส่วนข้อความที่มีความหมายต่างกัน จะมีค่าเวกเตอร์ที่ห่างกัน

#### 1.2 ทำไมต้องใช้ Embeddings?

ในระบบ Search แบบดั้งเดิม จะค้นหาด้วย **keyword matching** เช่น:
- ค้นหา "แมว" → หาคำว่า "แมว" ในเอกสาร
- ปัญหา: ถ้าเอกสารเขียนว่า "สัตว์เลี้ยงตัวเล็ก" จะหาไม่เจอ

ในระบบ **Semantic Search** ด้วย Embeddings:
- ค้นหา "แมว" → แปลงเป็นเวกเตอร์ → เปรียบเทียบกับเวกเตอร์ของเอกสาร
- ข้อดี: หาเจอแม้ใช้คำต่างกันแต่ความหมายเหมือนกัน

#### 1.3 Cosine Similarity

**Cosine Similarity** คือวิธีการวัดความเหมือนระหว่างเวกเตอร์ 2 ตัว:

- ค่า **1.0** = เหมือนกันมาก (ทิศทางเดียวกัน)
- ค่า **0.0** = ไม่เกี่ยวข้องกัน (ตั้งฉากกัน)
- ค่า **-1.0** = ตรงข้ามกัน (คนละทิศ)

```
similarity("แมวกินปลา", "หมากินข้าว") ≈ 0.85  (คล้ายกันมาก)
similarity("แมวกินปลา", "รถยนต์วิ่งเร็ว") ≈ 0.12  (ไม่เกี่ยวข้อง)
```

#### 1.4 ตัวอย่างการสร้าง Embeddings ด้วย OpenAI

#### 1.4.1 ติดตั้ง Dependencies สำหรับ Day 6

```bash
pnpm install openai pdf-parse csv-parse
pnpm install -D @types/pdf-parse
```

#### 1.4.2 เพิ่ม Environment Variables

เพิ่มใน `.env`:
```env
# OpenAI API Key
OPENAI_API_KEY="sk-your-openai-api-key"

# Embedding Model
OPENAI_EMBEDDING_MODEL="text-embedding-3-small"
```

#### 1.4.3 สร้าง OpenAI Client และฟังก์ชันสร้าง Embedding

สร้างไฟล์ `lib/openai.ts`:

```typescript
import OpenAI from "openai"

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

// ฟังก์ชันสร้าง Embedding จากข้อความ
export async function generateEmbedding(text: string): Promise<number[]> {
  const response = await openai.embeddings.create({
    model: process.env.OPENAI_EMBEDDING_MODEL || "text-embedding-3-small",
    input: text,
  })

  return response.data[0].embedding
}
```

**ทดสอบการสร้าง Embedding:**
สร้างไฟล์ `scripts/test-embedding.ts`:

```typescript
import { generateEmbedding } from "../lib/openai"

async function main() {
  const embedding = await generateEmbedding("สวัสดีครับ นี่คือตัวอย่างข้อความ")
  console.log(`Dimensions: ${embedding.length}`)  // 1536
  console.log(`First 5 values: ${embedding.slice(0, 5)}`)
}

main().catch(console.error)

```

รันสคริปต์:

```bash
npx tsx --env-file=.env scripts/test-embedding.ts
```

ผลลัพธ์:
```
Dimensions: 1536
First 5 values: [0.021, -0.034, 0.087, 0.015, ...]
```

---

### Section 2: pgVector on Neon

**Vector Store คืออะไร?**
- ฐานข้อมูลที่ออกแบบมาเพื่อเก็บและค้นหา Vector
- รองรับการค้นหาแบบ Similarity Search
- ตัวอย่าง: Neon Serverless Postgres (pgVector), Pinecone, Weaviate, Chroma

#### 2.1 การตั้งค่า Neon Serverless Postgres pgVector

pgVector เป็น Extension ของ PostgreSQL ที่รองรับการเก็บและค้นหาข้อมูลเวกเตอร์ Neon รองรับ pgVector มาตั้งแต่ต้น

**เปิดใช้งานผ่าน SQL:**

ไปที่ Neon Console → SQL Editor → รันคำสั่ง:

```sql
CREATE EXTENSION IF NOT EXISTS vector;
```

#### 2.2 อัปเดต Prisma Schema เพิ่มตาราง Document

เพิ่มโมเดล `Document` ใน `prisma/schema.prisma`:

```prisma
generator client {
  provider = "prisma-client"
  previewFeatures = ["postgresqlExtensions"]
  output   = "../app/generated/prisma"
}

datasource db {
  provider = "postgresql"
  extensions = [pgvector(map: "vector")]
}

model Document {
  id        String   @id @default(cuid())
  content   String   // เนื้อหาข้อความ
  metadata  Json?    // ข้อมูลเพิ่มเติม (เช่น ชื่อไฟล์, หน้า)
  embedding Unsupported("vector(1536)")? // เวกเตอร์จาก OpenAI (1536 มิติ)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("document")
}
```

#### 2.3 สร้างตาราง Vector และ Index ใน Neon

หลังจาก migrate schema แล้ว ให้รัน SQL เพิ่มเติม:

```bash
# รันคำสั่ง migrate เพื่อสร้างตาราง document
npx prisma migrate dev --name add_document_table

# หรือถ้าไม่ต้องการใช้ migration สามารถรันคำสั่ง db push ได้เลย
npx prisma db push

# รันคำสั่ง generate เพื่ออัปเดต Prisma Client
npx prisma generate
```

จากนั้นไปที่ Neon SQL Editor รัน:

```sql
-- สร้าง Index สำหรับ Similarity Search (IVFFlat)
CREATE INDEX IF NOT EXISTS document_embedding_idx
ON document
USING ivfflat (embedding vector_cosine_ops)
WITH (lists = 100);
```

> **อธิบาย:**
> - `vector(1536)` — ขนาดเวกเตอร์ 1536 dimensions (สำหรับ OpenAI text-embedding-3-small)
> - `ivfflat` — วิธีการสร้าง Index แบบ Inverted File Flat ที่มีประสิทธิภาพ
> - `vector_cosine_ops` — ใช้ Cosine Distance สำหรับการค้นหา

#### 2.4 ทดสอบ pgVector ด้วย SQL

```sql
-- ตรวจสอบว่า extension ถูกติดตั้งแล้ว
SELECT * FROM pg_extension WHERE extname = 'vector';

-- ตรวจสอบว่าตาราง document มีคอลัมน์ embedding
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_name = 'document';
```

---

### Section 3: Document Processing

#### 3.1 Document Loader

**Document Loader คืออะไร?** 
Document Loader คือ utility ที่ช่วยในการโหลดเอกสารจากไฟล์ต่างๆ เช่น PDF หรือ TXT และแปลงเป็นข้อความพร้อม metadata 

เราจะสร้าง utility ที่สามารถอ่านไฟล์ TXT, CSV และ PDF ได้ โดยใช้ `pdf-parse` สำหรับ PDF และ `csv-parse` สำหรับ CSV

สร้างไฟล์ `lib/document-loader.ts`:

```typescript
import fs from "fs"
import path from "path"
import { PDFParse } from "pdf-parse"
import { parse as csvParse } from "csv-parse/sync"

export interface LoadedDocument {
  content: string
  metadata: {
    source: string
    type: string
    pages?: number
  }
}

// อ่านไฟล์ TXT
export async function loadTextFile(filePath: string): Promise<LoadedDocument> {
  const content = fs.readFileSync(filePath, "utf-8")
  return {
    content,
    metadata: {
      source: path.basename(filePath),
      type: "txt",
    },
  }
}

// อ่านไฟล์ CSV — แปลงแต่ละ row เป็นข้อความภาษาธรรมชาติเพื่อให้ semantic search ทำงานได้ดี
export async function loadCSVFile(filePath: string): Promise<LoadedDocument> {
  const content = fs.readFileSync(filePath, "utf-8")
  const records = csvParse(content, {
    columns: true,
    skip_empty_lines: true,
  }) as Record<string, string>[]

  // แปลงแต่ละ row เป็นประโยคภาษาธรรมชาติ
  const naturalTextRows = records.map((row) => {
    return Object.entries(row)
      .map(([key, value]) => `${key}: ${value}`)
      .join(", ")
  })

  return {
    content: naturalTextRows.join("\n\n"),
    metadata: {
      source: path.basename(filePath),
      type: "csv",
    },
  }
}

// อ่านไฟล์ PDF
export async function loadPDFFile(filePath: string): Promise<LoadedDocument> {
  const dataBuffer = fs.readFileSync(filePath)
  
  // 1. ส่ง { data: Buffer } เข้าไปใน Constructor
  const parser = new PDFParse({ data: dataBuffer })
  
  try {
    // 2. ใช้ getText() เพื่อดึงเนื้อหาข้อความ
    const textResult = await parser.getText()
    
    // 3. ใช้ getInfo() เพื่อดึงจำนวนหน้า (ใน v2 จะเก็บใน property .total)
    const infoResult = await parser.getInfo()

    return {
      content: textResult.text,
      metadata: {
        source: path.basename(filePath),
        type: "pdf",
        pages: infoResult.total, // เปลี่ยนจาก numpages เป็น total
      },
    }
  } catch (error) {
    console.error("Error parsing PDF:", error)
    throw error
  } finally {
    // 4. สำคัญมากใน v2: ต้องเรียก destroy() เสมอเพื่อคืนหน่วยความจำ
    await parser.destroy()
  }
}

// อ่านไฟล์อัตโนมัติตาม extension
export async function loadDocument(filePath: string): Promise<LoadedDocument> {
  const ext = path.extname(filePath).toLowerCase()

  switch (ext) {
    case ".txt":
        return loadTextFile(filePath)
    case ".csv":
        return loadCSVFile(filePath)
    case ".pdf":
      return loadPDFFile(filePath)
    default:
      throw new Error(`Unsupported file type: ${ext}`)
  }
}
```

**ทดสอบ Document Loader:**

สร้างไฟล์ `scripts/test-loader.ts`:

```typescript
import { loadDocument } from "@/lib/document-loader"
import path from "path"

const files = [
  "documents/shop_info.txt",
  "documents/sample_product.csv",
  "documents/CustomerFAQ.pdf",
]

async function main() {
  for (const file of files) {
    const docPath = path.join(process.cwd(), file)
    console.log(`\n${"=".repeat(50)}`)
    console.log(`Loading: ${file}`)
    console.log("=".repeat(50))

    const document = await loadDocument(docPath)
    console.log(`Source: ${document.metadata.source}`)
    console.log(`Type: ${document.metadata.type}`)
    console.log(`Pages: ${document.metadata.pages || "N/A"}`)
    console.log(`Content Preview: ${document.content.slice(0, 200)}...`)
  }
}

main().catch(console.error)
```
รันสคริปต์:

```bash
npx tsx --env-file=.env scripts/test-loader.ts
```

ผลลัพธ์:
```
==================================================
Loading: documents/shop_info.txt
Source: shop_info.txt
Type: txt
Content Preview: ร้านค้าของเรามีสินค้าหลากหลายประเภท เช่น เสื้อผ้า รองเท้า และอุปกรณ์อิเล็กทรอนิกส์...
==================================================
Loading: documents/sample_product.csv
Source: sample_product.csv
Type: csv
Content Preview: [{"id":"1","name":"เสื้อยืด","price":"199"},{"id":"2","name":"กางเกงยีนส์","price":"499"},{"id":"3","name":"รองเท้าผ้าใบ","price":"899"}]...
==================================================
Loading: documents/CustomerFAQ.pdf
Source: CustomerFAQ.pdf
Type: pdf
Pages: 5
Content Preview: Q: วิธีการสั่งซื้อสินค้า? A: คุณสามารถสั่งซื้อ
ผ่านเว็บไซต์ของเราได้โดยการเลือกสินค้าที่ต้องการและกดปุ่ม "สั่งซื้อ"...
```

#### 3.2 Text Splitting (Chunking)

เอกสารที่ยาวมากไม่สามารถส่งเป็น Embedding ทั้งก้อนได้ เราต้องแบ่งเป็น **Chunks** ย่อยๆ

สร้างไฟล์ `lib/text-splitter.ts`:

```typescript
export interface TextChunk {
  content: string
  metadata: {
    source: string
    chunkIndex: number
    totalChunks?: number
  }
}

export function splitTextIntoChunks(
  text: string,
  options: {
    chunkSize?: number     // ขนาด chunk (จำนวนตัวอักษร)
    chunkOverlap?: number  // ส่วนที่ซ้อนทับกัน
    source?: string        // ชื่อไฟล์ต้นทาง
  } = {}
): TextChunk[] {
  const {
    chunkSize = 1000,
    chunkOverlap = 200,
    source = "unknown",
  } = options

  const chunks: TextChunk[] = []

  // แบ่งตามย่อหน้าก่อน
  const paragraphs = text.split(/\n\s*\n/)
  let currentChunk = ""
  let chunkIndex = 0

  for (const paragraph of paragraphs) {
    const trimmed = paragraph.trim()
    if (!trimmed) continue

    // ถ้าเพิ่มย่อหน้าใหม่แล้วเกิน chunkSize
    if (currentChunk.length + trimmed.length > chunkSize && currentChunk.length > 0) {
      chunks.push({
        content: currentChunk.trim(),
        metadata: {
          source,
          chunkIndex,
        },
      })
      chunkIndex++

      // เก็บส่วน overlap
      const words = currentChunk.split(" ")
      const overlapWords = words.slice(-Math.floor(chunkOverlap / 5))
      currentChunk = overlapWords.join(" ") + "\n\n" + trimmed
    } else {
      currentChunk += (currentChunk ? "\n\n" : "") + trimmed
    }
  }

  // เพิ่ม chunk สุดท้าย
  if (currentChunk.trim()) {
    chunks.push({
      content: currentChunk.trim(),
      metadata: {
        source,
        chunkIndex,
      },
    })
  }

  // อัปเดต totalChunks
  return chunks.map((chunk) => ({
    ...chunk,
    metadata: {
      ...chunk.metadata,
      totalChunks: chunks.length,
    },
  }))
}
```

> **Best Practice สำหรับ Chunking:**
> - **chunkSize: 500-1500** ตัวอักษร — ไม่เล็กเกินไป (ขาด context) และไม่ใหญ่เกินไป (เสียค่า token)
> - **chunkOverlap: 100-300** ตัวอักษร — ให้ข้อมูลมีส่วนซ้อนทับ ป้องกันข้อมูลหลุด
> - แบ่งตาม **ย่อหน้า** หรือ **ประโยค** ดีกว่าแบ่งตาม **ตัวอักษร** ตรงๆ

**ทดสอบ Text Splitter:**
สร้างไฟล์ `scripts/test-splitter.ts`:

```typescript
import { loadDocument } from "@/lib/document-loader"
import path from "path"
import { splitTextIntoChunks } from "@/lib/text-splitter"

const files = [
  "documents/shop_info.txt",
  "documents/sample_product.csv",
  "documents/CustomerFAQ.pdf",
]

async function main() {
  for (const file of files) {
    const docPath = path.join(process.cwd(), file)
    console.log(`\n${"=".repeat(60)}`)
    console.log(`Loading: ${file}`)
    console.log("=".repeat(60))

    const document = await loadDocument(docPath)

    const chunks = splitTextIntoChunks(document.content, {
      chunkSize: 100,
      chunkOverlap: 20,
      source: document.metadata.source,
    })

    console.log(`Total Chunks: ${chunks.length}`)
    chunks.forEach((chunk, index) => {
      console.log(`\n--- Chunk ${index + 1} ---`)
      console.log(`Content: ${chunk.content}`)
      console.log(`Metadata: ${JSON.stringify(chunk.metadata)}`)
    })
  }
}

main().catch(console.error)
```
รันสคริปต์:

```bash
npx tsx --env-file=.env scripts/test-splitter.ts
```

ผลลัพธ์:
```
============================================================
Loading: documents/shop_info.txt
Total Chunks: 3
--- Chunk 1 ---
Content: ร้านค้าของเรามีสินค้าหลากหลายประเภท เช่น เสื้อผ้า รองเท้า และอุปกรณ์อิเล็กทรอนิกส์...
Metadata: {"source":"shop_info.txt","chunkIndex":0,"totalChunks":3}
--- Chunk 2 ---
Content: นอกจากนี้ เรายังมีบริการจัดส่งฟรีสำหรับคำสั่งซื้อที่มีมูลค่ามากกว่า 500 บาท และมีนโยบายคืนสินค้าภายใน 7 วัน...
Metadata: {"source":"shop_info.txt","chunkIndex":1,"totalChunks":3}
--- Chunk 3 ---
Content: หากคุณมีคำถามเพิ่มเติม สามารถติดต่อฝ่ายบริการลูกค้าของเราได้ที่เบอร์ 02-123-4567 หรืออีเมล
Metadata: {"source":"shop_info.txt","chunkIndex":2,"totalChunks":3}
============================================================
Loading: documents/sample_product.csv
Total Chunks: 1
--- Chunk 1 ---
Content: [{"id":"1","name":"เสื้อยืด","price":"199"},{"
id":"2","name":"กางเกงยีนส์","price":"499"},{"id":"3","name":"รองเท้าผ้าใบ","price":"899"}]...
Metadata: {"source":"sample_product.csv","chunkIndex":0,"totalChunks":1}
============================================================
Loading: documents/CustomerFAQ.pdf
Total Chunks: 5
--- Chunk 1 ---
Content: Q: วิธีการสั่งซื้อสินค้า? A: คุณสามารถสั่งซื้อผ่านเว็บไซต์ของเราได้โดยการเลือกสินค้าที่ต้องการและกดปุ่ม "สั่งซื้อ"...
Metadata: {"source":"CustomerFAQ.pdf","chunkIndex":0,"totalChunks":5}
--- Chunk 2 ---
Content: Q: นโยบายการคืนสินค้า? A: คุณสามารถคืนสินค้าได้ภายใน 7 วันหลังจากได้รับสินค้า โดยต้องอยู่ในสภาพเดิมและมีใบเสร็จรับเงิน...
Metadata: {"source":"CustomerFAQ.pdf","chunkIndex":1,"totalChunks":5}
--- Chunk 3 ---
Content: Q: มีบริการจัดส่งฟรีหรือไม่? A: เรามีบริการจัดส่งฟรีสำหรับคำสั่งซื้อที่มีมูลค่ามากกว่า 500 บาท...
Metadata: {"source":"CustomerFAQ.pdf","chunkIndex":2,"totalChunks":5}
--- Chunk 4 ---
Content: Q: วิธีการติดต่อฝ่ายบริการลูกค้า? A: คุณสามารถติดต่อฝ่ายบริการลูกค้าของเราได้ที่เบอร์ 02-123-4567 หรืออีเมล
Metadata: {"source":"CustomerFAQ.pdf","chunkIndex":3,"totalChunks":5} 
--- Chunk 5 ---
Content: Q: เวลาทำการของร้านค้า? A: ร้านค้าของเราทำการทุกวันจันทร์ถึงศุกร์ เวลา 9:00 - 18:00 น. และวันเสาร์ เวลา 10:00 - 16:00 น....
Metadata: {"source":"CustomerFAQ.pdf","chunkIndex":4,"totalChunks":5}
```

---

### Section 4: Ingestion Pipeline

**Ingestion Pipeline คืออะไร?**

Ingestion Pipeline คือกระบวนการอัตโนมัติที่นำเอกสารต่างๆ เข้าสู่ระบบฐานข้อมูล โดยผ่านขั้นตอนการโหลดเอกสาร, แบ่งเป็น chunks, สร้าง embeddings และบันทึกลงในฐานข้อมูล ในรูปแบบที่พร้อมสำหรับการค้นหา ในภายหลัง เราจะสร้างสคริปต์ที่ทำงานทั้งหมดนี้โดยอัตโนมัติ

#### 4.1 สร้าง Ingestion Script

สร้างไฟล์ `scripts/ingest.ts`:

```typescript
import { prisma } from "@/lib/prisma"
import { generateEmbedding } from "@/lib/openai"
import { loadDocument } from "@/lib/document-loader"
import { splitTextIntoChunks } from "@/lib/text-splitter"
import path from "path"
import fs from "fs"

// Retry logic สำหรับ OpenAI rate limit (429)
async function generateEmbeddingWithRetry(
  text: string,
  maxRetries = 3
): Promise<number[]> {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await generateEmbedding(text)
    } catch (error: any) {
      // หมดเครดิต — ไม่มีประโยชน์ retry
      if (error?.code === "insufficient_quota") {
        console.error("\n❌ OpenAI API หมดเครดิต!")
        console.error("   กรุณาเติมเงินที่: https://platform.openai.com/settings/billing")
        process.exit(1)
      }

      // Rate limit — รอแล้ว retry
      if (error?.status === 429 && attempt < maxRetries) {
        const waitMs = 1000 * attempt * 2
        console.warn(`   ⏳ Rate limited — รอ ${waitMs / 1000} วินาที (attempt ${attempt}/${maxRetries})`)
        await new Promise((r) => setTimeout(r, waitMs))
        continue
      }

      throw error
    }
  }
  throw new Error("generateEmbedding failed after max retries")
}

async function ingestDocument(filePath: string) {
  console.log(`📄 กำลังอ่านไฟล์: ${filePath}`)

  // 1. อ่านเอกสาร
  const document = await loadDocument(filePath)
  console.log(`   ✅ อ่านเนื้อหาได้ ${document.content.length} ตัวอักษร`)

  // 2. แบ่งเป็น chunks
  const chunks = splitTextIntoChunks(document.content, {
    chunkSize: 300,
    chunkOverlap: 50,
    source: document.metadata.source,
  })
  console.log(`   📦 แบ่งได้ ${chunks.length} chunks`)

  // 3. สร้าง Embedding และบันทึกลง Database
  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i]
    console.log(`   🔄 Processing chunk ${i + 1}/${chunks.length}...`)

    // สร้าง Embedding (มี retry logic + quota check)
    const embedding = await generateEmbeddingWithRetry(chunk.content)

    // แปลง embedding array เป็น string format ที่ pgVector ต้องการ: [0.1, 0.2, ...]
    const embeddingStr = `[${embedding.join(",")}]`

    // บันทึกลง Database ด้วย Raw SQL (เพราะ Prisma ยังไม่รองรับ vector type)
    await prisma.$executeRaw`
      INSERT INTO document (id, content, metadata, embedding, "createdAt", "updatedAt")
      VALUES (
        ${`doc_${Date.now()}_${i}`},
        ${chunk.content},
        ${JSON.stringify(chunk.metadata)}::jsonb,
        ${embeddingStr}::vector,
        NOW(),
        NOW()
      )
    `

    // หน่วงเวลาเล็กน้อยเพื่อไม่ให้ถูก rate limit โดย OpenAI
    await new Promise((resolve) => setTimeout(resolve, 200))
  }

  console.log(`   ✅ บันทึกสำเร็จ!`)
}

async function main() {
  const docsDir = path.join(process.cwd(), "documents")

  // ตรวจสอบว่ามีโฟลเดอร์ documents หรือยัง
  if (!fs.existsSync(docsDir)) {
    fs.mkdirSync(docsDir, { recursive: true })
    console.log("📁 สร้างโฟลเดอร์ documents/ แล้ว")
    console.log("   กรุณาใส่ไฟล์ TXT, CSV หรือ PDF ในโฟลเดอร์นี้แล้วรันอีกครั้ง")
    return
  }

  // อ่านไฟล์ทั้งหมดในโฟลเดอร์ documents
  const files = fs.readdirSync(docsDir).filter((f) => {
    const ext = path.extname(f).toLowerCase()
    return ext === ".pdf" || ext === ".txt" || ext === ".csv"
  })

  if (files.length === 0) {
    console.log("❌ ไม่พบไฟล์ TXT, CSV หรือ PDF ในโฟลเดอร์ documents/")
    return
  }

  console.log(`🚀 เริ่มทำ Ingestion สำหรับ ${files.length} ไฟล์\n`)

  // ลบข้อมูลเก่าออกก่อน เพื่อป้องกันข้อมูลซ้ำเมื่อรันซ้ำ
  const deleted = await prisma.$executeRaw`DELETE FROM document`
  console.log(`🗑️  ลบข้อมูลเก่า ${deleted} รายการ\n`)

  for (const file of files) {
    const filePath = path.join(docsDir, file)
    await ingestDocument(filePath)
    console.log("")
  }

  console.log("🎉 Ingestion เสร็จสมบูรณ์!")
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
```

#### 4.2 การรัน Ingestion Script

1. สร้างโฟลเดอร์ `documents/` ที่ root ของโปรเจกต์
2. ใส่ไฟล์ TXT, CSV หรือ PDF ที่ต้องการนำเข้า
3. รัน script:

```bash
npx tsx --env-file=.env scripts/ingest.ts
```

ผลลัพธ์:
```
🚀 เริ่มทำ Ingestion สำหรับ 3 ไฟล์
🗑️  ลบข้อมูลเก่า 0 รายการ
📄 กำลังอ่านไฟล์: documents/shop_info.txt
   ✅ อ่านเนื้อหาได้ 450 ตัวอักษร
   📦 แบ่งได้ 3 chunks
   🔄 Processing chunk 1/3...
   🔄 Processing chunk 2/3...
   🔄 Processing chunk 3/3...
   ✅ บันทึกสำเร็จ!
📄 กำลังอ่านไฟล์: documents/sample_product.csv
    ✅ อ่านเนื้อหาได้ 200 ตัวอักษร
    📦 แบ่งได้ 1 chunks
    🔄 Processing chunk 1/1...
    ✅ บันทึกสำเร็จ!
📄 กำลังอ่านไฟล์: documents/CustomerFAQ.pdf
   ✅ อ่านเนื้อหาได้ 1234 ตัวอักษร
   📦 แบ่งได้ 5 chunks
   🔄 Processing chunk 1/5...
   🔄 Processing chunk 2/5...
   🔄 Processing chunk 3/5...
   🔄 Processing chunk 4/5...
   🔄 Processing chunk 5/5...
   ✅ บันทึกสำเร็จ!
🎉 Ingestion เสร็จสมบูรณ์!
```

#### 4.3 ตรวจสอบข้อมูลใน Database

ไปที่ Neon SQL Editor รัน:

```sql
-- ตรวจสอบจำนวน documents ที่ถูก ingest
SELECT COUNT(*) FROM document;

-- ดูตัวอย่างข้อมูล
SELECT id, LEFT(content, 100) AS preview, metadata
FROM document
LIMIT 5;

-- ตรวจสอบว่ามี embedding หรือไม่
SELECT id, LEFT(content, 50) AS preview, embedding IS NOT NULL AS has_embedding
FROM document
LIMIT 5;
```

**Best Practice สำหรับ Ingestion Pipeline:**
- **แยกขั้นตอนชัดเจน:** โหลดเอกสาร → แบ่งเป็น chunks → สร้าง embeddings → บันทึกลง DB
- **จัดการกับข้อผิดพลาด:** ใช้ try-catch เพื่อจับข้อผิดพลาดในแต่ละขั้นตอน และ log ข้อผิดพลาดอย่างชัดเจน
- **หน่วงเวลา:** ใส่ delay เล็กน้อยระหว่างการเรียก API ของ OpenAI เพื่อป้องกันการถูก rate limit
- **ลบข้อมูลเก่า:** ก่อนรัน ingestion ใหม่ ควรลบข้อมูลเก่าออกก่อน เพื่อป้องกันข้อมูลซ้ำ (สามารถปรับเป็นการอัปเดตหรือเพิ่มใหม่ได้ตามความเหมาะสม)

---

### Section 5: Similarity Search & Testing

**Similarity Search คืออะไร?**
Similarity Search คือการค้นหาข้อมูลที่มีความหมายใกล้เคียงกัน โดยใช้ Embeddings และการวัดความคล้ายคลึงกัน เช่น Cosine Similarity ใน pgVector เราสามารถใช้ operator `<=>` เพื่อคำนวณ Cosine Distance ได้โดยตรงใน SQL

#### 5.1 สร้าง Search Function

สร้างไฟล์ `lib/vector-search.ts`:

```typescript
import { prisma } from "@/lib/prisma"
import { generateEmbedding } from "@/lib/openai"

export interface SearchResult {
  id: string
  content: string
  metadata: any
  similarity: number
}

export async function searchDocuments(
  query: string,
  topK: number = 5,
  matchThreshold: number = 0.3 // ค่า similarity ขั้นต่ำ
): Promise<SearchResult[]> {
  // 1. แปลงคำถามเป็น Embedding
  const queryEmbedding = await generateEmbedding(query)

  // แปลง embedding array เป็น string format ที่ pgVector ต้องการ: [0.1, 0.2, ...]
  const embeddingStr = `[${queryEmbedding.join(",")}]`

  // 2. ค้นหาด้วย Cosine Similarity + filter ด้วย threshold
  const results = await prisma.$queryRaw<SearchResult[]>`
    SELECT
      id,
      content,
      metadata,
      1 - (embedding <=> ${embeddingStr}::vector) AS similarity
    FROM document
    WHERE embedding IS NOT NULL
      AND 1 - (embedding <=> ${embeddingStr}::vector) >= ${matchThreshold}
    ORDER BY embedding <=> ${embeddingStr}::vector
    LIMIT ${topK}
  `

  return results
}
```

> **อธิบาย SQL:**
> - `<=>` — เป็น Cosine Distance operator ของ pgVector
> - `1 - distance = similarity` — แปลง distance เป็น similarity score
> - `ORDER BY embedding <=> query` — เรียงจากใกล้สุด (คล้ายสุด) ก่อน

#### 5.2 สร้าง API Endpoint สำหรับ Search

สร้างไฟล์ `app/api/search/route.ts`:

```typescript
import { searchDocuments } from "@/lib/vector-search"
import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { query, topK = 5 } = await request.json()

    if (!query) {
      return NextResponse.json(
        { error: "Missing 'query' parameter" },
        { status: 400 }
      )
    }

    const results = await searchDocuments(query, topK)

    return NextResponse.json({
      query,
      results: results.map((r) => ({
        id: r.id,
        content: r.content,
        metadata: r.metadata,
        similarity: Math.round(r.similarity * 100) / 100,
      })),
      totalResults: results.length,
    })
  } catch (error: any) {
    console.error("Search error:", error)
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    )
  }
}
```

#### 5.3 ทดสอบ Search API

**ด้วย curl:**
```bash
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{"query": "ร้านนี้ขายสินค้าอะไรบ้าง", "topK": "5"}'
```

**ผลลัพธ์ตัวอย่าง:**
```json
{
  "query": "ร้านนี้ขายสินค้าอะไรบ้าง",
  "results": [
    {
      "id": "doc_1234_3",
      "content": "พนักงานมีสิทธิ์ลาพักร้อนประจำปี 10 วันทำการ โดยต้องแจ้งล่วงหน้าอย่างน้อย 3 วัน...",
      "metadata": {"source": "store-policy.pdf", "chunkIndex": 3},
      "similarity": 0.92
    },
    {
      "id": "doc_1234_5",
      "content": "การลากิจ ลาป่วย และลาพักร้อน สามารถยื่นผ่านระบบ HR Online ได้...",
      "metadata": {"source": "company-policy.pdf", "chunkIndex": 5},
      "similarity": 0.85
    }
  ],
  "totalResults": 2
}
```

#### 5.4 Workshop: ทดสอบ Similarity Search แบบต่างๆ

**ทดสอบด้วย curl หรือ Postman:**

##### Workshop 1: ค้นหาข้อมูลร้านค้า
```bash
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{"query": "ร้านนี้ขายสินค้าอะไรบ้าง", "topK": 5}'
```
> **คาดหวัง:** จะได้ chunk จาก CustomerFAQ.pdf ที่มีคำตอบ "จำหน่ายอุปกรณ์เสริมสำหรับสมาร์ทโฟน เคสกันกระแทก ฟิล์มกระจก สายชาร์จ..." ขึ้นมาอันดับ 1

##### Workshop 2: ค้นหาข้อมูลสินค้าเฉพาะ
```bash
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{"query": "หูฟังไร้สายตัดเสียงรบกวน", "topK": "5"}'
```
> **คาดหวัง:** จะได้ข้อมูลสินค้า "หูฟัง True Wireless ตัดเสียงรบกวน ANC" จาก sample_product.csv

##### Workshop 3: Search แบบ Semantic (ใช้คำต่างกัน ความหมายเหมือน)
```bash
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{"query": "นโยบายคืนของ", "topK": "5"}'
```
> **คาดหวัง:** จะพบเนื้อหาเกี่ยวกับ "การเปลี่ยน/คืนสินค้า" แม้ไม่ได้ใช้คำเหมือนกันทุกคำ — นี่คือพลังของ Semantic Search

##### Workshop 4: Search แบบ Cross-language (ข้ามภาษา)
```bash
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{"query": "return policy", "topK": "5"}'
```
> **คาดหวัง:** จะพบเนื้อหาภาษาไทยเกี่ยวกับ "การเปลี่ยน/คืนสินค้า" แม้ค้นหาด้วยภาษาอังกฤษ — Embeddings เข้าใจความหมายข้ามภาษาได้

##### Workshop 5: ค้นหาข้อมูลบริษัท
```bash
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{"query": "ที่อยู่และเบอร์ติดต่อร้าน", "topK": "5"}'
```
> **คาดหวัง:** จะได้ข้อมูลจาก shop_info.txt (ที่อยู่บริษัท) และ CustomerFAQ.pdf (ช่องทางติดต่อ Line, Email, เบอร์โทร)

##### Workshop 6: ค้นหาข้อมูลราคาและโปรโมชั่น
```bash
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{"query": "มีส่วนลดหรือโปรโมชั่นอะไรบ้าง", "topK": "5"}'
```
> **คาดหวัง:** จะพบเนื้อหาเกี่ยวกับ "สมาชิกใหม่รับส่วนลด 10%" และ "ราคารวม VAT แล้ว"

##### Workshop 7: ค้นหาสินค้าตามหมวดหมู่
```bash
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{"query": "อุปกรณ์ชาร์จมือถือ", "topK": "5"}'
```
> **คาดหวัง:** จะได้สินค้าหลายรายการจาก CSV เช่น หัวชาร์จ PD 30W, สายชาร์จถักไนลอน, Power Bank

##### Workshop 8: ปรับ topK เพื่อดูผลลัพธ์ต่างกัน
```bash
# topK = 1 (ผลลัพธ์เดียวที่ตรงที่สุด)
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{"query": "วิธีสั่งซื้อสินค้า", "topK": "1"}'

# topK = 10 (ผลลัพธ์มากขึ้น ครอบคลุมกว่า)
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{"query": "วิธีสั่งซื้อสินค้า", "topK": "10"}'
```
> **สังเกต:** topK น้อย → ได้ผลลัพธ์ที่ตรงประเด็นที่สุด, topK มาก → ครอบคลุมแต่อาจมีผลลัพธ์ที่ไม่ค่อยตรงปนมา

#### 5.5 Tips การปรับปรุง Similarity Search

| ปัจจัย | คำแนะนำ |
|--------|--------|
| **chunkSize** | 300-500 ตัวอักษร เหมาะสำหรับ Q&A, 500-1000 เหมาะสำหรับเอกสารยาว |
| **matchThreshold** | 0.3 = ค่าขั้นต่ำ, 0.5+ = ตรงประเด็น, 0.7+ = เชื่อถือได้สูง |
| **CSV format** | แปลงเป็นภาษาธรรมชาติแทน JSON เพื่อให้ embedding เข้าใจความหมายได้ดี |
| **embeddingStr** | ต้องแปลง `number[]` เป็น string `[0.1,0.2,...]` ก่อนส่งให้ pgVector |
| **topK** | 3-5 สำหรับ Chatbot, 10-20 สำหรับ Search UI |

---

### สรุป Day 6

ในวันนี้เราได้เรียนรู้:

| หัวข้อ | รายละเอียด |
|--------|------------|
| **Embeddings** | การแปลงข้อความเป็นเวกเตอร์ตัวเลขด้วย OpenAI |
| **pgVector** | การตั้งค่าและใช้งาน Vector Database บน Neon PostgreSQL |
| **Document Processing** | การอ่านไฟล์ PDF/TXT และแบ่งเป็น Chunks |
| **Ingestion Pipeline** | Script อัตโนมัติสำหรับนำเอกสารเข้าสู่ Vector DB |
| **Similarity Search** | การค้นหาข้อมูลจากความหมาย (Semantic Search) |

**ไฟล์สำคัญที่สร้างในวันนี้:**
- `lib/openai.ts` — OpenAI Client & Embedding Generator
- `lib/document-loader.ts` — PDF/TXT Document Loader
- `lib/text-splitter.ts` — Text Chunking Utility
- `lib/vector-search.ts` — Similarity Search Function
- `scripts/ingest.ts` — Ingestion Pipeline Script
- `app/api/search/route.ts` — Search API Endpoint

> **Next:** ใน Day 7 เราจะสร้าง AI Chatbot API ด้วยเทคนิค RAG โดยนำ Similarity Search ที่สร้างไว้ มาประกอบกับ OpenAI Chat API เพื่อสร้าง Chatbot ที่ตอบคำถามจากเอกสารองค์กรได้

---

## เพิ่มเติม: การเปลี่ยนจาก OpenAI ไปใช้ Claude หรือ Gemini

### ภาพรวม

| Provider | AI Model | Embedding API | Embedding Dimensions |
|----------|----------|---------------|----------------------|
| **OpenAI** | `gpt-4o` | `text-embedding-3-small` | **1536** |
| **Claude (Anthropic)** | `claude-opus-4-5` | ❌ ไม่มี → ใช้ **Voyage AI** แทน | **1024** (voyage-3) |
| **Gemini (Google)** | `gemini-2.5-pro` | `text-embedding-004` | **768** |

> **สำคัญ:** Anthropic **ไม่มี Embedding API** ของตัวเอง ต้องใช้ [Voyage AI](https://www.voyageai.com) สำหรับ Embeddings (Anthropic เป็นนักลงทุนใน Voyage AI)

---

### ตัวเลือกที่ 1: เปลี่ยนเป็น Claude + Voyage AI

#### ขั้นตอนที่ 1: ติดตั้ง Packages

```bash
pnpm remove openai
pnpm add @anthropic-ai/sdk voyageai
```

#### ขั้นตอนที่ 2: อัปเดต `.env`

```env
# Claude (Anthropic)
ANTHROPIC_API_KEY="sk-ant-your-key"
CLAUDE_MODEL="claude-opus-4-5"

# Voyage AI (Embeddings)
VOYAGE_API_KEY="pa-your-voyage-key"
VOYAGE_EMBEDDING_MODEL="voyage-3"
```

#### ขั้นตอนที่ 3: แทนที่ `lib/openai.ts` → `lib/ai.ts`

```typescript
import Anthropic from "@anthropic-ai/sdk"
import VoyageAI from "voyageai"

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

const voyage = new VoyageAI({
  apiKey: process.env.VOYAGE_API_KEY,
})

// ฟังก์ชันสร้าง Embedding ด้วย Voyage AI
export async function generateEmbedding(text: string): Promise<number[]> {
  const response = await voyage.embed({
    input: text,
    model: process.env.VOYAGE_EMBEDDING_MODEL || "voyage-3",
  })
  return response.data[0].embedding
}
```

#### ขั้นตอนที่ 4: อัปเดต Prisma Schema (1536 → 1024)

```prisma
model Document {
  embedding Unsupported("vector(1024)")? // Voyage AI voyage-3 = 1024 มิติ
}
```

```bash
pnpx prisma migrate dev --name change_to_voyage_embedding
```

---

### ตัวเลือกที่ 2: เปลี่ยนเป็น Gemini (Google)

#### ขั้นตอนที่ 1: ติดตั้ง Packages

```bash
pnpm remove openai
pnpm add @google/generative-ai
```

#### ขั้นตอนที่ 2: อัปเดต `.env`

```env
# Gemini (Google AI)
GOOGLE_GENERATIVE_AI_API_KEY="AIzaSy-your-key"
GEMINI_MODEL="gemini-2.5-pro"
GEMINI_EMBEDDING_MODEL="text-embedding-004"
```

#### ขั้นตอนที่ 3: แทนที่ `lib/openai.ts` → `lib/ai.ts`

```typescript
import { GoogleGenerativeAI } from "@google/generative-ai"

const genAI = new GoogleGenerativeAI(
  process.env.GOOGLE_GENERATIVE_AI_API_KEY!
)

export const gemini = genAI.getGenerativeModel({
  model: process.env.GEMINI_MODEL || "gemini-2.5-pro",
})

// ฟังก์ชันสร้าง Embedding ด้วย Gemini
export async function generateEmbedding(text: string): Promise<number[]> {
  const embeddingModel = genAI.getGenerativeModel({
    model: process.env.GEMINI_EMBEDDING_MODEL || "text-embedding-004",
  })
  const result = await embeddingModel.embedContent(text)
  return result.embedding.values
}
```

#### ขั้นตอนที่ 4: อัปเดต Prisma Schema (1536 → 768)

```prisma
model Document {
  embedding Unsupported("vector(768)")? // Gemini text-embedding-004 = 768 มิติ
}
```

```bash
pnpx prisma migrate dev --name change_to_gemini_embedding
```

---

### ไฟล์ที่ต้องเปลี่ยน vs ไม่ต้องเปลี่ยน

| ไฟล์ | OpenAI → Claude | OpenAI → Gemini | เหตุผล |
|------|:--------------:|:---------------:|--------|
| `lib/openai.ts` (หรือ `lib/ai.ts`) | ✅ เปลี่ยน | ✅ เปลี่ยน | เปลี่ยน client + embedding function |
| `prisma/schema.prisma` | ✅ เปลี่ยน | ✅ เปลี่ยน | ขนาด vector มิติต่างกัน |
| `.env` | ✅ เปลี่ยน | ✅ เปลี่ยน | เปลี่ยน API keys |
| `lib/vector-search.ts` | ❌ ไม่ต้องเปลี่ยน | ❌ ไม่ต้องเปลี่ยน | เรียก `generateEmbedding()` เหมือนเดิม |
| `scripts/ingest.ts` | ❌ ไม่ต้องเปลี่ยน | ❌ ไม่ต้องเปลี่ยน | เรียก `generateEmbedding()` เหมือนเดิม |
| `lib/document-loader.ts` | ❌ ไม่ต้องเปลี่ยน | ❌ ไม่ต้องเปลี่ยน | ไม่เกี่ยวกับ AI Provider |
| `lib/text-splitter.ts` | ❌ ไม่ต้องเปลี่ยน | ❌ ไม่ต้องเปลี่ยน | ไม่เกี่ยวกับ AI Provider |
| `app/api/search/route.ts` | ❌ ไม่ต้องเปลี่ยน | ❌ ไม่ต้องเปลี่ยน | ไม่เกี่ยวกับ AI Provider |

> **สรุปหลักการ:** เนื่องจากทุกไฟล์ import `generateEmbedding()` จาก `lib/openai.ts` (หรือ `lib/ai.ts`) เพียงไฟล์เดียว การเปลี่ยน AI Provider จึงแก้ไขแค่ไฟล์นั้นและ Prisma Schema เท่านั้น — นี่คือประโยชน์ของการออกแบบ **Abstraction Layer** ที่ดี
## Next.js 16: AI-Native Developer Masterclass - Day 7

### พัฒนา Chatbot API ด้วยเทคนิค RAG (Retrieval-Augmented Generation)

0. [Section 0: ทบทวน RAG Architecture](#section-0-ทบทวน-rag-architecture)
    - ทบทวน Vector Database และ Similarity Search จาก Day 6
    - ทำความเข้าใจ RAG Pipeline ทั้งระบบ

1. [Section 1: RAG Service Architecture](#section-1-rag-service-architecture)
    - สร้าง Service สำหรับเชื่อมต่อ OpenAI และ Vector Store
    - การออกแบบ RAG Pipeline
    - Prompt Engineering สำหรับ RAG

2. [Section 2: Context Management](#section-2-context-management)
    - เทคนิคการดึงเอกสารจาก Vector Database
    - การสร้าง Context Window ที่มีประสิทธิภาพ
    - การจัดการ Token Limit

3. [Section 3: Chat API Endpoint](#section-3-chat-api-endpoint)
    - พัฒนา REST API สำหรับรับคำถามและส่งคืนคำตอบ
    - การทำ Streaming Response
    - Workshop: ทดสอบ Chat API

4. [Section 4: Chat History & Memory](#section-4-chat-history--memory)
    - การจัดการบริบทการสนทนาต่อเนื่อง
    - Database Schema สำหรับ Chat History
    - การนำ History มาใช้ใน RAG

5. [Section 5: Error Handling & Optimization](#section-5-error-handling--optimization)
    - การจัดการข้อผิดพลาดในระบบ AI API
    - Rate Limiting และ Retry Logic
    - Workshop: ทดสอบความเสถียรของระบบ

6. [Section 6: Chat Widget UI](#section-6-chat-widget-ui)
    - การสร้าง Floating Chat Button
    - การสร้างหน้าต่างสนทนา (Chat Window)
    - Styling ด้วย Tailwind CSS

7. [Section 7: Frontend Integration](#section-7-frontend-integration)
    - เชื่อมต่อ UI เข้ากับ Chat API
    - การจัดการสถานะ Loading และ Streaming
    - การแสดงผลแบบ Real-time (Typewriter Effect)

8. [Section 8: Knowledge Base Management](#section-8-knowledge-base-management)
    - Database Schema สำหรับ Knowledge Documents
    - API Routes (CRUD + File Upload)
    - Knowledge Base UI (Sidebar + Document Detail)
    - File Upload สำหรับ PDF, CSV, TXT
    - เชื่อมต่อกับ Ingestion Pipeline
    - Ingestion Library สำหรับใช้ใน API และ Script
    - Custom Modal Dialogs (Delete Confirmation + Index Success)

---

### Section 0: ทบทวน RAG Architecture

#### 0.1 RAG คืออะไร?

**RAG (Retrieval-Augmented Generation)** คือเทคนิคที่ทำให้ AI Model (เช่น GPT) สามารถตอบคำถามจากข้อมูลเฉพาะทางที่เราเตรียมไว้ แทนที่จะตอบจากความรู้ทั่วไป

**กระบวนการทำงาน:**
```
ผู้ใช้ถามคำถาม → [1] แปลงเป็น Embedding
                 → [2] ค้นหาเอกสารที่เกี่ยวข้อง (Similarity Search)
                 → [3] นำเอกสารมาประกอบเป็น Context
                 → [4] ส่ง Context + คำถาม ให้ AI ตอบ
                 → [5] ส่งคำตอบกลับผู้ใช้
```

**Flow Diagram:**

```mermaid
flowchart TD
    A["🧑 User Question"]
    A -->|"1. แปลงเป็น Embedding"| B["🔢 Embedding API"]
    B -->|"2. ค้นหาเอกสารที่เกี่ยวข้อง"| C[("🗄️ Vector Database")]
    C -->|"3. ส่ง Retrieved Docs"| D["📄 Context Builder"]
    D -->|"4. Context + Question"| E["🤖 OpenAI GPT"]
    E -->|"5. สร้างคำตอบ"| F["💬 คำตอบผู้ใช้"]

    style A fill:#4CAF50,stroke:#388E3C,color:#fff,stroke-width:2px
    style B fill:#2196F3,stroke:#1565C0,color:#fff,stroke-width:2px
    style C fill:#FF9800,stroke:#E65100,color:#fff,stroke-width:2px
    style D fill:#9C27B0,stroke:#6A1B9A,color:#fff,stroke-width:2px
    style E fill:#F44336,stroke:#C62828,color:#fff,stroke-width:2px
    style F fill:#4CAF50,stroke:#388E3C,color:#fff,stroke-width:2px
```

**ทำไม RAG ถึงดีกว่า Fine-tuning?**

| | RAG | Fine-tuning |
|---|---|---|
| **ข้อมูลใหม่** | อัปเดตได้ทันที | ต้อง train ใหม่ |
| **ค่าใช้จ่าย** | ต่ำ (ใช้ embedding) | สูง (ต้อง GPU) |
| **ความแม่นยำ** | สูง (มี source อ้างอิง) | ปานกลาง |
| **Data Privacy** | ข้อมูลอยู่ใน DB ของเรา | ข้อมูลอาจหลุด |

---

### Section 1: RAG Service Architecture

#### 1.1 สร้าง RAG Service

สร้างไฟล์ `lib/rag-service.ts`:

```typescript
import { openai } from "@/lib/openai"
import { searchDocuments, SearchResult } from "@/lib/vector-search"

// กำหนดโครงสร้างของข้อความในแชท
export interface ChatMessage {
  role: "system" | "user" | "assistant"
  content: string
}

// โครงสร้างของคำตอบที่ฟังก์ชัน RAG จะส่งกลับ
export interface RAGResponse {
  answer: string
  sources: SearchResult[]
  tokensUsed: number
}

// System Prompt สำหรับ RAG Chatbot
const SYSTEM_PROMPT = `คุณคือ AI Assistant ของร้าน Smart Electronic Thailand ร้านค้าอุปกรณ์เสริมสมาร์ทโฟนออนไลน์
คุณมีหน้าที่ตอบคำถามจากข้อมูลร้านค้า สินค้า และ FAQ เท่านั้น

กฎการทำงาน:
1. ตอบคำถามโดยอ้างอิงจากข้อมูลที่ให้เท่านั้น (Context)
2. ถ้าข้อมูลไม่เพียงพอ ให้ตอบว่า "ขออภัย ไม่พบข้อมูลที่เกี่ยวข้องกับคำถามนี้ในระบบของร้าน"
3. ตอบเป็นภาษาไทยเสมอ ยกเว้นศัพท์เทคนิค
4. ตอบอย่างกระชับและตรงประเด็น
5. ถ้ามีข้อมูลจากหลายแหล่ง ให้สรุปรวมกัน
6. ถ้าถามเรื่องสินค้า ให้แนะนำรหัสสินค้า ชื่อ ราคา และรายละเอียดสั้นๆ

คุณจะได้รับข้อมูลจากเอกสารร้านค้าในส่วน <context> ด้านล่าง`

export async function generateRAGResponse(
  userMessage: string,
  chatHistory: ChatMessage[] = [],
  topK: number = 5
): Promise<RAGResponse> {
  // 1. ค้นหาเอกสารที่เกี่ยวข้อง
  const searchResults = await searchDocuments(userMessage, topK)

  // 2. สร้าง Context จากผลการค้นหา
  const context = searchResults
    .map((doc, i) => `[เอกสาร ${i + 1}] (แหล่งที่มา: ${doc.metadata?.source || "N/A"}, ความเกี่ยวข้อง: ${Math.round(doc.similarity * 100)}%)\n${doc.content}`)
    .join("\n\n---\n\n")

  // 3. สร้าง Messages สำหรับ OpenAI
  const messages: ChatMessage[] = [
    {
      role: "system",
      content: SYSTEM_PROMPT,
    },
    // เพิ่ม Chat History (จำกัด 10 messages ล่าสุด)
    ...chatHistory.slice(-10),
    {
      role: "user",
      content: `<context>\n${context}\n</context>\n\nคำถาม: ${userMessage}`,
    },
  ]

  // 4. เรียก OpenAI Chat API
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages,
    temperature: 0.3, // ต่ำ = ตอบตรงประเด็น, สูง = ตอบหลากหลาย
    max_tokens: 1000,
  })

  const answer = completion.choices[0]?.message?.content || "ไม่สามารถสร้างคำตอบได้"

  return {
    answer,
    sources: searchResults,
    tokensUsed: completion.usage?.total_tokens || 0,
  }
}
```
> System Prompt คือหัวใจของ RAG เพราะมันกำหนดบทบาทและกฎการตอบของ AI ให้ชัดเจน เพื่อให้ได้คำตอบที่ตรงกับความต้องการของร้านค้า
> System Prompt ที่ดีจะช่วยลดปัญหา Hallucination และทำให้คำตอบมีความน่าเชื่อถือมากขึ้น

**อธิบายโค้ด:**
- เราสร้าง `generateRAGResponse` ฟังก์ชันที่รับคำถามของผู้ใช้และประวัติการสนทนา
- ฟังก์ชันจะค้นหาเอกสารที่เกี่ยวข้องจาก Vector Database และ
สร้าง Context สำหรับ AI
- เราส่ง Context และคำถามไปให้ OpenAI เพื่อสร้างคำตอบ


#### 1.2 ทำความเข้าใจ Prompt Engineering สำหรับ RAG

**หลักการออกแบบ System Prompt:**

1. **กำหนดบทบาท** — บอก AI ว่าเป็นอะไร (เช่น AI Assistant ของร้าน Smart Electronic Thailand)
2. **กำหนดขอบเขต** — ตอบจากข้อมูลที่ให้เท่านั้น
3. **กำหนดกฎ** — ถ้าไม่รู้ให้ตอบว่าไม่รู้ (ไม่ hallucinate)
4. **กำหนดรูปแบบ** — ภาษา, ความยาว, รูปแบบการตอบ

```typescript
// ตัวอย่าง Prompt ที่ดี — กำหนดบทบาท + ขอบเขต + กฎชัดเจน
const GOOD_PROMPT = `
คุณคือ AI ผู้ช่วยร้าน Smart Electronic Thailand (ร้านขายอุปกรณ์เสริมสมาร์ทโฟน)
ตอบเฉพาะข้อมูลจาก <context> เช่น ข้อมูลสินค้า (เคส, ฟิล์ม, สายชาร์จ), FAQ, ข้อมูลร้านค้า
ถ้าไม่รู้ ให้ตอบว่าไม่มีข้อมูลในระบบ
ถ้าถามเรื่องสินค้า ให้ระบุรหัส (P001-P010) ชื่อ ราคา
`

// ตัวอย่าง Prompt ที่ไม่ดี — ไม่มีบทบาท ไม่มีขอบเขต
const BAD_PROMPT = `
ตอบคำถามครับ
`
```

**ทดสอบ RAG Service:**
สร้างไฟล์ `scripts/test-rag-service.ts`:

```typescript
import { generateRAGResponse } from "@/lib/rag-service"

async function main() {
  const question = "วิธีการสั่งซื้อสินค้า?"
  const response = await generateRAGResponse(question, [])
  console.log("Answer:", response.answer)
  console.log("Sources:", response.sources.map(s => s.metadata?.source))
}

main().catch(console.error)
```

**รันสคริปต์:**
```bash
npx tsx --env-file=.env scripts/test-rag-service.ts
```

**ผลลัพธ์:**
```
Answer: ลูกค้าสามารถสั่งซื้อสินค้าได้ง่ายๆ ผ่านหน้าเว็บไซต์ โดยทำตามขั้นตอนดังนี้:
1. เลือกสินค้าที่ชอบและใส่ตะกร้า
2. กดชำระเงิน (อย่าลืมล็อกอินเพื่อรับส่วนลด 10%)
3. แจ้งโอนเงินหรือเลือกชำระด้วยบัตรเครดิต
4. รอรับของที่บ้านได้เลยครับ
Sources: [
  'CustomerFAQ.pdf',
  'CustomerFAQ.pdf',
  'CustomerFAQ.pdf',
  'CustomerFAQ.pdf',
  'CustomerFAQ.pdf'
]
```


---

### Section 2: Context Management

#### 2.1 การดึงเอกสารอย่างมีประสิทธิภาพ

สร้างไฟล์ `lib/context-builder.ts`:

```typescript
import { SearchResult } from "./vector-search"

export interface ContextConfig {
  maxTokens?: number        // จำกัด token สำหรับ context
  minSimilarity?: number    // ค่า similarity ขั้นต่ำ
  maxDocuments?: number     // จำกัดจำนวนเอกสาร
}

export function buildContext(
  documents: SearchResult[],
  config: ContextConfig = {}
): string {
  const {
    maxTokens = 3000,
    minSimilarity = 0.5,
    maxDocuments = 5,
  } = config

  // 1. กรองเอกสารที่ similarity ต่ำเกินไป
  const relevantDocs = documents.filter(
    (doc) => doc.similarity >= minSimilarity
  )

  // 2. จำกัดจำนวนเอกสาร
  const limitedDocs = relevantDocs.slice(0, maxDocuments)

  // 3. สร้าง Context พร้อมจำกัด token
  let context = ""
  let estimatedTokens = 0

  for (const doc of limitedDocs) {
    // ประมาณ token (1 token ≈ 4 ตัวอักษรภาษาอังกฤษ, 1-2 ตัวอักษรภาษาไทย)
    const docTokens = Math.ceil(doc.content.length / 2)

    if (estimatedTokens + docTokens > maxTokens) break

    context += `[แหล่งที่มา: ${doc.metadata?.source || "N/A"}]\n${doc.content}\n\n---\n\n`
    estimatedTokens += docTokens
  }

  return context.trim()
}
```
**อธิบายโค้ด:**
- ฟังก์ชัน `buildContext` จะรับเอกสารที่ค้นหาได้และ config สำหรับการจัดการ context
- เรากรองเอกสารที่มีความเกี่ยวข้องต่ำเกินไป และจำกัดจำนวนเอกสารที่นำมาใช้
- เราประมาณจำนวน token ที่จะใช้จากความยาวของเอกสาร และหยุดเมื่อเกิน limit ที่กำหนด

**ทดสอบ Context Builder:**
สร้างไฟล์ `scripts/test-context-builder.ts`:

```typescript
import { buildContext } from "@/lib/context-builder"

async function main() {
  const mockDocuments = [
    {
      id: "1",
      content: "วิธีการสั่งซื้อสินค้า? คุณสามารถสั่งซื้อผ่านเว็บไซต์...",
      metadata: { source: "CustomerFAQ.pdf" },
      similarity: 0.82,
    },
    {
      id: "2",
      content: "นโยบายการคืนสินค้า? ลูกค้าสามารถคืนสินค้าได้ภายใน 7 วัน...",
      metadata: { source: "CustomerFAQ.pdf" },
      similarity: 0.75,
    },
    {
      id: "3",
      content: "เวลาทำการของร้าน? ร้านเปิดทุกวันจันทร์-ศุกร์ 9.00-18.00 น.",
      metadata: { source: "CustomerFAQ.pdf" },
      similarity: 0.65,
    },
  ]

  const context = buildContext(mockDocuments, {
    maxTokens: 100,
    minSimilarity: 0.7,
    maxDocuments: 2,
  })

  console.log("Generated Context:\n", context)
}

main().catch(console.error)

```

**รันสคริปต์:**
```bash
npx tsx --env-file=.env scripts/test-context-builder.ts
```

**ผลลัพธ์:**
```
Generated Context:
 [แหล่งที่มา: CustomerFAQ.pdf]
วิธีการสั่งซื้อสินค้า? คุณสามารถสั่งซื้อผ่านเว็บไซต์...
---
[แหล่งที่มา: CustomerFAQ.pdf]
นโยบายการคืนสินค้า? ลูกค้าสามารถคืนสินค้าได้ภายใน 7 วัน...
```


#### 2.2 การจัดการ Token Limit

เนื่องจาก OpenAI มีข้อจำกัดเรื่อง context window:

| Model | Max Tokens | แนะนำ Context |
|-------|-----------|---------------|
| gpt-4o-mini | 128,000 | 3,000-5,000 |
| gpt-4o | 128,000 | 5,000-10,000 |
| gpt-3.5-turbo | 16,384 | 2,000-4,000 |

> **Best Practice:** ควรจำกัด context ที่ส่งไปให้ AI ไม่เกิน 30% ของ max tokens เพื่อให้มีพื้นที่สำหรับ history และ response

---

### Section 3: Chat API Endpoint

#### 3.1 สร้าง Chat API

สร้างไฟล์ `app/api/chat/route.ts`:

```typescript
import { generateRAGResponse, ChatMessage } from "@/lib/rag-service"
// import { auth } from "@/lib/auth"
// import { headers } from "next/headers"
import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    
    // 1. ตรวจสอบ Authentication (ถ้าต้องการ)
    // const session = await auth.api.getSession({
    //   headers: await headers(),
    // })

    // if (!session) {
    //   return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    // }

    // 2. อ่านข้อมูลจาก request
    const { message, history = [] } = await request.json()

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Missing or invalid 'message' parameter" },
        { status: 400 }
      )
    }

    // 3. สร้างคำตอบด้วย RAG
    const response = await generateRAGResponse(
      message,
      history as ChatMessage[],
      5 // topK
    )

    // 4. ส่งผลลัพธ์กลับ
    return NextResponse.json({
      answer: response.answer,
      sources: response.sources.map((s) => ({
        content: s.content.substring(0, 200) + "...",
        source: s.metadata?.source,
        similarity: Math.round(s.similarity * 100) / 100,
      })),
      tokensUsed: response.tokensUsed,
    })
  } catch (error: any) {
    console.error("Chat API Error:", error)
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    )
  }
}
```

**อธิบายโค้ด:**
- เราสร้าง API Endpoint ที่รับ POST Request พร้อมกับข้อความและประวัติการสนทนา
- API จะเรียกใช้ RAG Service เพื่อสร้างคำตอบและส่งกลับในรูปแบบ JSON
- มีการจัดการข้อผิดพลาดและตรวจสอบความถูกต้องของ input

**หมายเหตุ:** ในตัวอย่างนี้เราได้คอมเมนต์ส่วนของ Authentication ไว้ แต่ในโปรเจกต์จริงควรเปิดใช้งานเพื่อความปลอดภัย

**ทดสอบ Chat API:**
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -H "Cookie: your-session-cookie" \
  -d '{
    "message": "สั่งซื้อสินค้ายังไง",
    "history": []
  }'
```

**ผลลัพธ์ตัวอย่าง:**
```json
{
  "answer": "ลูกค้าสามารถสั่งซื้อสินค้าได้ง่ายๆ ผ่านหน้าเว็บไซต์ โดยทำตามขั้นตอนดังนี้:\n1. เลือกสินค้าที่ชอบและใส่ตะกร้า\n2. กดชำระเงิน (อย่าลืมล็อกอินเพื่อรับส่วนลด 10%)\n3. แจ้งโอนเงินหรือเลือกชำระด้วยบัตรเครดิต\n4. รอรับของที่บ้านได้เลยครับ",
  "sources": [
    {
      "content": "Q: วิธีการสั่งซื้อสินค้า? A: คุณสามารถสั่งซื้อผ่านเว็บไซต์...",
      "source": "CustomerFAQ.pdf",
      "similarity": 0.82
    }
  ],
  "tokensUsed": 520
}
```

#### 3.2 Streaming Response (Real-time)

**Streaming Response** คือการส่งคำตอบกลับไปยังผู้ใช้ทีละส่วน (chunk) ขณะที่ AI กำลังสร้างคำตอบอยู่ ซึ่งช่วยให้ผู้ใช้ได้รับข้อมูลเร็วขึ้นและรู้สึกว่าระบบตอบสนองได้ทันที

สร้างไฟล์ `app/api/chat/stream/route.ts` สำหรับ Streaming:

```typescript
import { openai } from "@/lib/openai"
import { searchDocuments } from "@/lib/vector-search"
// import { auth } from "@/lib/auth"
// import { headers } from "next/headers"
import { NextRequest } from "next/server"

export async function POST(request: NextRequest) {
  
  // 1. ตรวจสอบ Authentication
  // const session = await auth.api.getSession({
  //   headers: await headers(),
  // })

  // if (!session) {
  //   return new Response("Unauthorized", { status: 401 })
  // }

  const { message, history = [] } = await request.json()

  // 2. ค้นหาเอกสารที่เกี่ยวข้อง
  const searchResults = await searchDocuments(message, 5)
  const context = searchResults
    .map((doc, i) => `[เอกสาร ${i + 1}]\n${doc.content}`)
    .join("\n\n---\n\n")

  // 3. สร้าง Streaming Response
  const stream = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `คุณคือ AI Assistant ของร้าน Smart Electronic Thailand ที่ตอบคำถามจากข้อมูลร้านค้า สินค้า และ FAQ\n\n<context>\n${context}\n</context>`,
      },
      ...history,
      { role: "user", content: message },
    ],
    temperature: 0.3,
    max_tokens: 1000,
    stream: true,
  })

  // 4. ส่งผลลัพธ์แบบ Stream
  const encoder = new TextEncoder()
  const readableStream = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || ""
        if (content) {
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ content })}\n\n`)
          )
        }
      }
      controller.enqueue(encoder.encode("data: [DONE]\n\n"))
      controller.close()
    },
  })

  return new Response(readableStream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  })
}
```

**อธิบายโค้ด:**
- เราสร้าง API Endpoint ใหม่สำหรับ Streaming Response
- ใช้ `openai.chat.completions.create` กับ `stream: true` เพื่อรับข้อมูลแบบ stream
- เราสร้าง `ReadableStream` เพื่อส่งข้อมูลกลับไปยังผู้ใช้ทีละส่วน

**ทดสอบ Streaming API:**
```bash
curl -N -X POST http://localhost:3000/api/chat/stream \
  -H "Content-Type: application/json" \
  -H "Cookie: your-session-cookie" \
  -d '{
    "message": "สั่งซื้อสินค้ายังไง",
    "history": []
  }'
```
**ผลลัพธ์ตัวอย่าง:**
```
data: {"content":"ลูกค้าสามารถสั่งซื้อสินค้าได้ง่ายๆ ผ่านหน้าเว็บไซต์ โดยทำตามขั้นตอนดังนี้:\n1. เลือกสินค้าที่ชอบและใส่ตะกร้า\n2. กดชำระเงิน (อย่าลืมล็อกอินเพื่อรับส่วนลด 10%)\n3. แจ้งโอนเงินหรือเลือกชำระด้วยบัตรเครดิต\n4. รอรับของที่บ้านได้เลยครับ"}
data: [DONE]
```
---

### Section 4: Chat History & Memory

**Chat History** คือการเก็บประวัติการสนทนาเพื่อให้ AI สามารถอ้างอิงข้อมูลจากการสนทนาก่อนหน้าได้ ซึ่งช่วยให้การตอบคำถามมีความต่อเนื่องและเข้าใจบริบทมากขึ้น

**ประโยชน์ของ Chat History:**
- ช่วยให้ AI เข้าใจบริบทของการสนทนา
- ทำให้คำตอบมีความต่อเนื่องและเหมาะสมกับสถานการณ์
- ช่วยให้ผู้ใช้รู้สึกว่ากำลังคุยกับ AI ที่มีความจำ

**Memory Management** คือการจัดการกับข้อมูลใน Chat History เพื่อให้ไม่เกิน token limit ของโมเดล โดยอาจใช้เทคนิคต่างๆ เช่น:
- จำกัดจำนวนข้อความในประวัติ (เช่น 10 messages ล่าสุด)
- สรุปประวัติการสนทนาเป็นข้อความสั้นๆ


#### 4.1 Database Schema สำหรับ Chat History

เพิ่มโมเดลใน `prisma/schema.prisma`:

```prisma
model ChatSession {
  id        String        @id @default(cuid())
  userId    String
  title     String?
  createdAt DateTime      @default(now())
  updatedAt DateTime      @updatedAt
  messages  ChatMessage[]

  @@map("chat_session")
}

model ChatMessage {
  id        String      @id @default(cuid())
  sessionId String
  role      String      // "user" | "assistant"
  content   String
  sources   Json?       // แหล่งข้อมูลอ้างอิง
  createdAt DateTime    @default(now())

  session ChatSession @relation(fields: [sessionId], references: [id], onDelete: Cascade)

  @@map("chat_message")
}
```

**ทำการ migrate database:**
```bash
npx prisma migrate dev --name add_chat_history

# หรือ
npx prisma db push
```
**ทำการ generate Prisma Client ใหม่:**
```bash
npx prisma generate
```

#### 4.2 API สำหรับจัดการ Chat Sessions

สร้างไฟล์ `app/api/chat/sessions/route.ts`:

```typescript
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { NextRequest, NextResponse } from "next/server"

// GET - ดึง Chat Sessions ทั้งหมดของผู้ใช้
export async function GET() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const chatSessions = await prisma.chatSession.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" },
    include: {
      messages: {
        take: 1,
        orderBy: { createdAt: "desc" },
      },
    },
  })

  return NextResponse.json({ sessions: chatSessions })
}

// POST - สร้าง Chat Session ใหม่
export async function POST(request: NextRequest) {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { title } = await request.json()

  const chatSession = await prisma.chatSession.create({
    data: {
      userId: session.user.id,
      title: title || "สนทนาใหม่",
    },
  })

  return NextResponse.json({ session: chatSession })
}
```

**ทดสอบ Chat Sessions API:**
```bash
# 1. Login เพื่อเอา cookie
curl -c cookies.txt -X POST http://localhost:3000/api/auth/sign-in/email \
  -H "Content-Type: application/json" \
  -H "Origin: http://localhost:3000" \
  -d "{\"email\":\"samit@email.com\",\"password\":\"12345678\"}"

# 2. GET — ดึง Chat Sessions ทั้งหมดของ user
curl -b cookies.txt \
  -H "Origin: http://localhost:3000" \
  http://localhost:3000/api/chat/sessions | jq

# 3. POST — สร้าง Chat Session ใหม่
curl -b cookies.txt -X POST http://localhost:3000/api/chat/sessions \
  -H "Content-Type: application/json" \
  -H "Origin: http://localhost:3000" \
  -d "{\"title\":\"ถามเรื่องสินค้า\"}"

# 4. GET อีกครั้ง — ตรวจสอบว่า session ถูกสร้างแล้ว
curl -b cookies.txt \
  -H "Origin: http://localhost:3000" \
  http://localhost:3000/api/chat/sessions | jq
```

#### 4.3 การบันทึกและเรียกใช้ Chat History

อัปเดตไฟล์ `app/api/chat/route.ts` เพื่อบันทึก history:

```typescript
import { generateRAGResponse, ChatMessage } from "@/lib/rag-service"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { message, sessionId } = await request.json()

    if (!message) {
      return NextResponse.json(
        { error: "Missing 'message'" },
        { status: 400 }
      )
    }

    // 1. ดึง Chat History จาก Database
    let history: ChatMessage[] = []
    if (sessionId) {
      const previousMessages = await prisma.chatMessage.findMany({
        where: { sessionId },
        orderBy: { createdAt: "asc" },
        take: 20, // จำกัด 20 messages ล่าสุด
      })

      history = previousMessages.map((msg) => ({
        role: msg.role as "user" | "assistant",
        content: msg.content,
      }))
    }

    // 2. สร้างคำตอบด้วย RAG
    const response = await generateRAGResponse(message, history, 5)

    // 3. บันทึก Messages ลง Database
    if (sessionId) {
      await prisma.chatMessage.createMany({
        data: [
          {
            sessionId,
            role: "user",
            content: message,
          },
          {
            sessionId,
            role: "assistant",
            content: response.answer,
            sources: response.sources.map((s) => ({
              source: s.metadata?.source,
              similarity: s.similarity,
            })),
          },
        ],
      })
    }

    return NextResponse.json({
      answer: response.answer,
      sources: response.sources.map((s) => ({
        content: s.content.substring(0, 200) + "...",
        source: s.metadata?.source,
        similarity: Math.round(s.similarity * 100) / 100,
      })),
      tokensUsed: response.tokensUsed,
    })
  } catch (error: any) {
    console.error("Chat API Error:", error)
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    )
  }
}
```

**ทดสอบ Chat API พร้อม History:**
```bash
# 1. สร้าง Chat Session ใหม่
curl -b cookies.txt -X POST http://localhost:3000/api/chat/sessions \
  -H "Content-Type: application/json" \
  -H "Origin: http://localhost:3000" \
  -d "{\"title\":\"ถามเรื่องสินค้า\"}"

# 2. ใช้ sessionId ที่ได้จากขั้นตอนก่อนหน้าในการส่งคำถาม
curl -b cookies.txt -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -H "Origin: http://localhost:3000" \
  -d "{\"message\":\"สั่งซื้อสินค้ายังไง\",\"sessionId\":\"your-session-id\"}"
```

อัปเดตไฟล์ `app/api/chat/stream/route.ts` เพื่อบันทึก history:
```typescript
import { openai } from "@/lib/openai"
import { searchDocuments } from "@/lib/vector-search"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { NextRequest } from "next/server"

export async function POST(request: NextRequest) {

  // 1. ตรวจสอบ Authentication
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session) {
    return new Response("Unauthorized", { status: 401 })
  }

  const { message, sessionId } = await request.json()

  // 2. ดึง Chat History จาก Database
  let history: { role: "user" | "assistant"; content: string }[] = []
  if (sessionId) {
    const previousMessages = await prisma.chatMessage.findMany({
      where: { sessionId },
      orderBy: { createdAt: "asc" },
      take: 20,
    })
    history = previousMessages.map((msg) => ({
      role: msg.role as "user" | "assistant",
      content: msg.content,
    }))
  }

  // 3. ค้นหาเอกสารที่เกี่ยวข้อง
  const searchResults = await searchDocuments(message, 5)
  const context = searchResults
    .map((doc, i) => `[เอกสาร ${i + 1}]\n${doc.content}`)
    .join("\n\n---\n\n")

  // 4. สร้าง Streaming Response
  const stream = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `คุณคือ AI Assistant ของร้าน Smart Electronic Thailand ที่ตอบคำถามจากข้อมูลร้านค้า สินค้า และ FAQ\n\n<context>\n${context}\n</context>`,
      },
      ...history,
      { role: "user", content: message },
    ],
    temperature: 0.3,
    max_tokens: 1000,
    stream: true,
  })

  // 5. ส่งผลลัพธ์แบบ Stream และเก็บคำตอบทั้งหมดพร้อมกัน
  const encoder = new TextEncoder()
  let fullAnswer = ""

  const readableStream = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || ""
        if (content) {
          fullAnswer += content
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ content })}\n\n`)
          )
        }
      }

      // 6. บันทึก Messages ลง Database หลัง stream เสร็จ
      if (sessionId && fullAnswer) {
        await prisma.chatMessage.createMany({
          data: [
            {
              sessionId,
              role: "user",
              content: message,
            },
            {
              sessionId,
              role: "assistant",
              content: fullAnswer,
              sources: searchResults.map((s) => ({
                source: s.metadata?.source,
                similarity: s.similarity,
              })),
            },
          ],
        })
      }

      controller.enqueue(encoder.encode("data: [DONE]\n\n"))
      controller.close()
    },
  })

  return new Response(readableStream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  })
}
```

**ทดสอบ Chat API พร้อม History และ Streaming:**
```bash
# 1. สร้าง Chat Session ใหม่
curl -b cookies.txt -X POST http://localhost:3000/api/chat/sessions \
  -H "Content-Type: application/json" \
  -H "Origin: http://localhost:3000" \
  -d "{\"title\":\"ถามเรื่องสินค้า\"}"

# 2. ใช้ sessionId ที่ได้จากขั้นตอนก่อนหน้าในการส่งคำถาม
curl -N -b cookies.txt -X POST http://localhost:3000/api/chat/stream \
  -H "Content-Type: application/json" \
  -H "Origin: http://localhost:3000" \
  -d "{\"message\":\"สั่งซื้อสินค้ายังไง\",\"sessionId\":\"your-session-id\"}"
```

> -N ในคำสั่ง curl คือการเปิดใช้งานโหมด "no-buffer" เพื่อให้ข้อมูลที่ส่งกลับมาแสดงทันทีโดยไม่ต้องรอจนกว่าจะครบทั้งหมด

---

### Section 5: Error Handling & Optimization

#### 5.1 การจัดการข้อผิดพลาด

สร้างไฟล์ `lib/error-handler.ts`:

```typescript
export class AIError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode: number = 500
  ) {
    super(message)
    this.name = "AIError"
  }
}

export function handleOpenAIError(error: any): AIError {
  // Rate Limit
  if (error?.status === 429) {
    return new AIError(
      "ระบบ AI ของร้านไม่ว่าง กรุณาลองใหม่ในอีกสักครู่",
      "RATE_LIMIT",
      429
    )
  }

  // Invalid API Key
  if (error?.status === 401) {
    return new AIError(
      "การเชื่อมต่อ AI มีปัญหา กรุณาติดต่อผู้ดูแลระบบร้าน",
      "AUTH_ERROR",
      500
    )
  }

  // Context Too Long
  if (error?.code === "context_length_exceeded") {
    return new AIError(
      "ข้อมูลสินค้า/FAQ มากเกินไป กรุณาถามคำถามให้เจาะจงขึ้น",
      "CONTEXT_TOO_LONG",
      400
    )
  }

  // Generic Error
  return new AIError(
    "เกิดข้อผิดพลาดภายในระบบร้าน กรุณาลองใหม่อีกครั้ง",
    "INTERNAL_ERROR",
    500
  )
}
```

**อธิบายโค้ด:**
- เราสร้างคลาส `AIError` เพื่อจัดการกับข้อผิดพลาดที่เกิดจากการเรียกใช้ OpenAI
- ฟังก์ชัน `handleOpenAIError` จะตรวจสอบ error ที่เกิดขึ้นและแปลงเป็นข้อความที่เหมาะสมสำหรับผู้ใช้

**การใช้งานใน Chat API:*
```typescript
import { handleOpenAIError } from "@/lib/error-handler"
try {
  // ... โค้ดการสร้างคำตอบด้วย RAG
} catch (error: any) {
  const aiError = handleOpenAIError(error)
  console.error("Chat API Error:", aiError)
  return NextResponse.json(
    { error: aiError.message },
    { status: aiError.statusCode }
  )
}
```

#### 5.2 Retry Logic

```typescript
export async function withRetry<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  delayMs: number = 1000
): Promise<T> {
  let lastError: any

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fn()
    } catch (error: any) {
      lastError = error
      console.warn(`Attempt ${attempt}/${maxRetries} failed:`, error.message)

      // ถ้าเป็น rate limit ให้รอนานขึ้น
      if (error?.status === 429) {
        await new Promise((r) => setTimeout(r, delayMs * attempt * 2))
      } else if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, delayMs * attempt))
      }
    }
  }

  throw lastError
}
```

**การใช้งาน:**

ตัวอย่างการใช้ `withRetry` ในการเรียก RAG Service:
แก้ไขใน `app/api/chat/route.ts`:

```typescript
const response = await withRetry(
  () => generateRAGResponse(message, history, 5),
  3,  // retry 3 ครั้ง
  1000 // เริ่มรอ 1 วินาที
)
```

---

### Section 6: Chat Widget UI

#### 6.1 สร้างหน้าต่างสนทนา (Chat Window)

สร้างไฟล์ `components/chat/ChatWindow.tsx`:

```tsx
"use client"

import { useState, useRef, useEffect } from "react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  sources?: Array<{
    source: string
    similarity: number
  }>
  timestamp: Date
}

interface ChatWindowProps {
  onClose: () => void
}

export default function ChatWindow({ onClose }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "สวัสดีครับ! 👋 ผมคือ AI Assistant ของบริษัท ถามอะไรได้เลยครับ",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: `user_${Date.now()}`,
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // สร้าง placeholder message สำหรับ streaming
    const aiMessageId = `ai_${Date.now()}`
    setMessages((prev) => [
      ...prev,
      {
        id: aiMessageId,
        role: "assistant",
        content: "",
        timestamp: new Date(),
      },
    ])

    try {
      const response = await fetch("/api/chat/stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage.content }),
      })

      if (!response.ok) {
        throw new Error(`เกิดข้อผิดพลาด (${response.status})`)
      }

      const reader = response.body!.getReader()
      const decoder = new TextDecoder()
      let buffer = ""

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split("\n")
        buffer = lines.pop() ?? ""

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue
          const raw = line.slice(6).trim()
          if (raw === "[DONE]") break
          try {
            const parsed = JSON.parse(raw)
            if (parsed.content) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === aiMessageId
                    ? { ...m, content: m.content + parsed.content }
                    : m
                )
              )
            }
          } catch {
            // ignore malformed SSE lines
          }
        }
      }
    } catch (error: any) {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === aiMessageId
            ? { ...m, content: `❌ ${error.message || "ไม่สามารถเชื่อมต่อได้ กรุณาลองใหม่"}` }
            : m
        )
      )
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="fixed bottom-24 right-6 z-50 w-96 max-h-150 rounded-2xl bg-white shadow-2xl border border-gray-200 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-blue-600 text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
            🤖
          </div>
          <div>
            <h3 className="font-semibold">AI Assistant</h3>
            <p className="text-xs text-blue-100">ออนไลน์</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-white/80 hover:text-white transition"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-100">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                message.role === "user"
                  ? "bg-blue-600 text-white rounded-br-md"
                  : "bg-gray-100 text-gray-800 rounded-bl-md"
              }`}
            >
              <p className="whitespace-pre-wrap">{message.content}</p>

              {/* แสดงแหล่งอ้างอิง */}
              {message.sources && message.sources.length > 0 && (
                <div className="mt-2 pt-2 border-t border-gray-200">
                  <p className="text-xs text-gray-500 mb-1">📎 แหล่งอ้างอิง:</p>
                  {message.sources.map((source, i) => (
                    <p key={i} className="text-xs text-gray-400">
                      • {source.source} ({Math.round(source.similarity * 100)}%)
                    </p>
                  ))}
                </div>
              )}

              <p className={`text-xs mt-1 ${message.role === "user" ? "text-blue-200" : "text-gray-400"}`}>
                {message.timestamp.toLocaleTimeString("th-TH", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ))}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-2xl rounded-bl-md px-4 py-3">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-gray-200 px-4 py-3">
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="พิมพ์ข้อความ..."
            disabled={isLoading}
            className="flex-1 border border-gray-300 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || isLoading}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
```

**อธิบาย:**
- สร้างหน้าต่างสนทนาแบบ Floating ที่มุมล่างขวาของหน้าจอ
- มีส่วน Header, Messages Area และ Input Area
- รองรับการแสดงข้อความจากผู้ใช้และ AI พร้อมแหล่งอ้างอิง


#### 6.2 สร้าง Floating Chat Button

สร้างไฟล์ `components/chat/ChatButton.tsx`:

```tsx
"use client"

import { useState } from "react"
import ChatWindow from "@/components/chat/ChatWindow"

export default function ChatButton() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 transition-all duration-300 hover:scale-110"
        aria-label="Open Chat"
      >
        {isOpen ? (
          // Close Icon
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          // Chat Icon
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && <ChatWindow onClose={() => setIsOpen(false)} />}
    </>
  )
}
```

**อธิบาย:**
- สร้างปุ่มลอย (Floating Button) ที่มุมล่างขวาของหน้าจอ
- เมื่อคลิกจะเปิด/ปิดหน้าต่างสนทนา (Chat Window)
- ใช้ไอคอนที่เปลี่ยนแปลงระหว่าง Chat Icon และ Close Icon

#### 6.3 เพิ่ม Chat Widget ลงใน Layout

แก้ไขไฟล์ `app/(landing)/page.tsx`:

```tsx
import { Metadata } from "next"
import Navbar from "@/app/(landing)/Navbar"
import Hero from "@/app/(landing)/Hero"
import Features from "@/app/(landing)/Features"
import About from "@/app/(landing)/About"
import TechStack from "@/app/(landing)/TechStack"
import Team from "@/app/(landing)/Team"
import Testimonial from "@/app/(landing)/Testimonial"
import Footer from "@/app/(landing)/Footer"

import ChatButton from "@/components/chat/ChatButton"

export const metadata: Metadata = {
  title: "AI Native App",
  description:
    "AI-Native Application ครบวงจร — Authentication, RAG Chatbot, Knowledge Base, LINE Integration และ Production Deployment ด้วย Next.js 16, Better Auth, Prisma v7 และ OpenAI",
  keywords: [
    "AI Native App",
    "Next.js 16",
    "Better Auth",
    "RAG Chatbot",
    "Knowledge Base",
    "LINE Integration",
    "Prisma v7",
    "pgVector",
    "OpenAI",
    "AI Application",
  ],
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <About />
      <TechStack />
      <Team />
      <Testimonial />
      <Footer />
      <ChatButton />
    </div>
  )
}
```

**อธิบาย:**
- นำเข้าและแสดง `ChatButton` เฉพาะในหน้า **Landing Page** เท่านั้น (ไม่แสดงในหน้า Dashboard หรือหน้าอื่นๆ)
- ผู้ใช้ทั่วไปที่ยังไม่ได้ Login สามารถคุยกับ AI ได้จากหน้าแรกโดยไม่ต้องสมัครสมาชิก

> **หมายเหตุ:** ไม่ควรใส่ `ChatButton` ใน `app/layout.tsx` (root layout) เพราะจะแสดงในทุกหน้า ควรใส่เฉพาะใน `app/(landing)/page.tsx` แทน


### Section 7: Frontend Integration

#### 7.1 ออกแบบ Stream API ให้รองรับ Public Access

เนื่องจาก ChatButton อยู่บน Landing Page ซึ่งไม่บังคับ Login จึงต้องอัปเดต `app/api/chat/stream/route.ts` ให้รองรับผู้ใช้ทั่วไปด้วย:

```typescript
import { openai } from "@/lib/openai"
import { searchDocuments } from "@/lib/vector-search"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { NextRequest } from "next/server"

// Simple in-memory rate limit: max 20 requests per IP per minute
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const entry = rateLimitMap.get(ip)
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 60_000 })
    return true
  }
  if (entry.count >= 20) return false
  entry.count++
  return true
}

export async function POST(request: NextRequest) {

  // Rate limit (ป้องกัน abuse จาก public)
  const ip = request.headers.get("x-forwarded-for") ?? "unknown"
  if (!checkRateLimit(ip)) {
    return new Response("Too Many Requests", { status: 429 })
  }

  // ตรวจสอบ session (optional — ถ้า login จะบันทึก history, ถ้าไม่ login ก็ตอบได้เลย)
  const session = await auth.api.getSession({
    headers: await headers(),
  }).catch(() => null)

  const { message, sessionId } = await request.json()

  // 2. ดึง Chat History จาก Database
  let history: { role: "user" | "assistant"; content: string }[] = []
  if (sessionId) {
    const previousMessages = await prisma.chatMessage.findMany({
      where: { sessionId },
      orderBy: { createdAt: "asc" },
      take: 20,
    })
    history = previousMessages.map((msg) => ({
      role: msg.role as "user" | "assistant",
      content: msg.content,
    }))
  }

  // 3. ค้นหาเอกสารที่เกี่ยวข้อง
  const searchResults = await searchDocuments(message, 5)
  const context = searchResults
    .map((doc, i) => `[เอกสาร ${i + 1}]\n${doc.content}`)
    .join("\n\n---\n\n")

  // 4. สร้าง Streaming Response
  const stream = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `คุณคือ AI Assistant ของร้าน Smart Electronic Thailand ที่ตอบคำถามจากข้อมูลร้านค้า สินค้า และ FAQ\n\n<context>\n${context}\n</context>`,
      },
      ...history,
      { role: "user", content: message },
    ],
    temperature: 0.3,
    max_tokens: 1000,
    stream: true,
  })

  // 5. ส่งผลลัพธ์แบบ Stream และเก็บคำตอบทั้งหมดพร้อมกัน
  const encoder = new TextEncoder()
  let fullAnswer = ""

  const readableStream = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || ""
        if (content) {
          fullAnswer += content
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ content })}\n\n`)
          )
        }
      }

      // 6. บันทึก Messages ลง Database เฉพาะเมื่อ login แล้วมี sessionId
      if (session && sessionId && fullAnswer) {
        await prisma.chatMessage.createMany({
          data: [
            {
              sessionId,
              role: "user",
              content: message,
            },
            {
              sessionId,
              role: "assistant",
              content: fullAnswer,
              sources: searchResults.map((s) => ({
                source: s.metadata?.source,
                similarity: s.similarity,
              })),
            },
          ],
        })
      }

      controller.enqueue(encoder.encode("data: [DONE]\n\n"))
      controller.close()
    },
  })

  return new Response(readableStream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  })
}
```

| สถานะผู้ใช้ | ตอบ AI ได้ | บันทึก History |
|---|---|---|
| ไม่ได้ Login (ผู้ใช้ทั่วไป) | ✅ | ❌ |
| Login แล้ว + มี sessionId | ✅ | ✅ |
| เกิน 20 req/นาที | ❌ (429) | ❌ |

---

### Section 8: Knowledge Base Management

ในส่วนนี้เราจะสร้างหน้า **Knowledge Base** สำหรับจัดการเอกสารฐานความรู้ AI ผ่านเว็บ UI แทนการรัน script ด้วยมือ รองรับทั้งการพิมพ์เนื้อหาโดยตรงและอัปโหลดไฟล์ (PDF, CSV, TXT)

> **หมายเหตุ:** หน้า Knowledge Base อยู่ภายใน `(main)/admin/knowledge` และเมนูอยู่ใน section **Admin** ของ Sidebar (ใต้ Users)

```
┌──────────────────────────────────────────────────────────────┐
│  Knowledge Base Management UI                                │
├────────────────────┬─────────────────────────────────────────┤
│                    │                                         │
│  📋 Sidebar        │  📄 Document Detail / Editor            │
│                    │                                         │
│  [+ Add]           │  ชื่อเอกสาร: นโยบายการคืนสินค้า              │
│  🔍 Search...      │  Updated: 2/3/2026                     │
│                    │                                         │
│  • นโยบายคืนสินค้า   │  ลูกค้าสามารถคืนสินค้าได้ภายใน 30 วัน          │
│  • ข้อมูลบริษัท       │  จากวันที่ซื้อ สินค้าต้องอยู่ใน...               │
│  • สินค้าและบริการ    │                                         │
│                    │ [🧠 Index to AI] [🗑 Delete] [✏️ Edit] │
│                    │                                         │
│  ✨ 3 documents   │                                         │
│     for AI         │                                         │
└────────────────────┴─────────────────────────────────────────┘
```

#### 8.1 Database Schema สำหรับ Knowledge Documents

เพิ่มโมเดลใน `prisma/schema.prisma`:

```prisma
// ==========================================
// Knowledge Base Management
// ==========================================
model KnowledgeDocument {
  id        String   @id @default(cuid())
  title     String
  content   String   @db.Text
  source    String?              // ชื่อไฟล์ต้นฉบับ (ถ้าอัปโหลด)
  fileType  String?              // "pdf" | "csv" | "txt" | "manual"
  fileSize  Int?                 // ขนาดไฟล์ (bytes)
  isIndexed Boolean  @default(false) // ถูก process เข้า Vector DB แล้วหรือยัง
  createdBy String               // userId ของผู้สร้าง
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("knowledge_document")
}
```

```bash
# ใช้ db push เนื่องจาก shadow database ไม่รองรับ pgvector
npx prisma db push
npx prisma generate
```

#### 8.2 Next.js Config — External Packages

เพิ่ม `serverExternalPackages` ใน `next.config.ts` เพื่อป้องกัน Next.js bundler ไม่ bundle `pdf-parse` / `pdfjs-dist` (จะเกิด error หา worker file ไม่เจอ):

```typescript
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  serverExternalPackages: ["pdf-parse", "pdfjs-dist"],
  // ... other config
}

export default nextConfig
```

#### 8.3 Sidebar Menu — เพิ่มเมนู Knowledge ใน Admin

แก้ไข `app/(main)/_components/sidebar/sidebar-data.ts` ย้ายเมนู Knowledge ไปอยู่ใน section Admin ใต้ Users:

```typescript
import {
    LayoutDashboard,
    FileText,
    Users,
    Settings,
    MessageCircle,
    HelpCircle,
    type LucideIcon,
} from "lucide-react"

export interface NavItemType {
    title: string
    href: string
    icon: LucideIcon
    badge?: string
}

export interface NavSectionType {
    title?: string
    items: NavItemType[]
    allowedRoles?: string[]  // ถ้าไม่กำหนด = ทุก role เห็น
}

export const sidebarData: NavSectionType[] = [
    {
        items: [
            { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
        ],
    },
    {
        title: "AI & Data",
        items: [
            { title: "Chat", href: "/chat", icon: MessageCircle },
        ],
    },
    {
        title: "Management",
        items: [
            { title: "Projects", href: "/projects", icon: FileText },
            { title: "Teams", href: "/teams", icon: Users },
        ],
        allowedRoles: ["admin", "manager"],
    },
    {
        title: "Admin",
        items: [
            { title: "Users", href: "/admin/users", icon: Users },
            { title: "Knowledge", href: "/admin/knowledge", icon: FileText },
            { title: "Settings", href: "/settings", icon: Settings },
        ],
        allowedRoles: ["admin"],
    },
]

export const bottomNavItems: NavItemType[] = [
    { title: "Help", href: "/help", icon: HelpCircle },
]
```

#### 8.4 API Routes สำหรับ CRUD

##### GET & POST — รายการเอกสาร

สร้างไฟล์ `app/api/knowledge/route.ts`:

```typescript
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { NextRequest, NextResponse } from "next/server"

// GET — ดึงรายการเอกสารทั้งหมด
export async function GET(request: NextRequest) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const searchParams = request.nextUrl.searchParams
  const search = searchParams.get("search") || ""

  const documents = await prisma.knowledgeDocument.findMany({
    where: search
      ? {
          OR: [
            { title: { contains: search, mode: "insensitive" } },
            { content: { contains: search, mode: "insensitive" } },
          ],
        }
      : undefined,
    orderBy: { updatedAt: "desc" },
  })

  return NextResponse.json({ documents })
}

// POST — สร้างเอกสารใหม่
export async function POST(request: NextRequest) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { title, content } = await request.json()

  if (!title || !content) {
    return NextResponse.json(
      { error: "Title and content are required" },
      { status: 400 }
    )
  }

  const document = await prisma.knowledgeDocument.create({
    data: {
      title,
      content,
      fileType: "manual",
      createdBy: session.user.id,
    },
  })

  return NextResponse.json({ document }, { status: 201 })
}
```

##### GET, PUT, DELETE — เอกสารรายตัว

สร้างไฟล์ `app/api/knowledge/[id]/route.ts`:

```typescript
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { NextRequest, NextResponse } from "next/server"

// GET — ดึงเอกสารตาม ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params

  const document = await prisma.knowledgeDocument.findUnique({
    where: { id },
  })

  if (!document) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  return NextResponse.json({ document })
}

// PUT — แก้ไขเอกสาร
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params
  const { title, content } = await request.json()

  const document = await prisma.knowledgeDocument.update({
    where: { id },
    data: {
      title,
      content,
      isIndexed: false, // ต้อง re-index ใหม่
    },
  })

  return NextResponse.json({ document })
}

// DELETE — ลบเอกสาร + ลบ chunks ใน Vector DB ด้วย
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params

  // 1. ลบ chunks ที่เกี่ยวข้องออกจาก document table (Vector DB)
  await prisma.$executeRaw`
    DELETE FROM document
    WHERE metadata->>'documentId' = ${id}
  `

  // 2. ลบเอกสารจาก knowledge_document table
  await prisma.knowledgeDocument.delete({ where: { id } })

  return NextResponse.json({ message: "Deleted successfully" })
}
```

#### 8.5 File Upload API

สร้างไฟล์ `app/api/knowledge/upload/route.ts`:

> **สำคัญ:** ใช้ pdf-parse v2 API — ต้องใช้ `new PDFParse({ data: buffer })` + `getText()` + `destroy()` (ไม่ใช่ `pdfParse(buffer)` แบบ v1)

```typescript
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { NextRequest, NextResponse } from "next/server"

// ฟังก์ชันดึงข้อความจากไฟล์ต่างๆ
async function extractTextFromFile(
  buffer: Buffer,
  fileName: string
): Promise<string> {
  const extension = fileName.split(".").pop()?.toLowerCase()

  switch (extension) {
    case "txt":
      return buffer.toString("utf-8")

    case "csv":
      // แปลง CSV เป็นข้อความ แต่ละ row เป็น 1 บรรทัด
      return buffer.toString("utf-8")

    case "pdf":
      // ใช้ pdf-parse v2 สำหรับ PDF
      const { PDFParse } = await import("pdf-parse")
      const parser = new PDFParse({ data: buffer })
      try {
        const textResult = await parser.getText()
        return textResult.text
      } finally {
        await parser.destroy()
      }

    default:
      throw new Error(`Unsupported file type: ${extension}`)
  }
}

export async function POST(request: NextRequest) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const formData = await request.formData()
  const file = formData.get("file") as File | null
  const title = formData.get("title") as string | null

  if (!file) {
    return NextResponse.json({ error: "No file uploaded" }, { status: 400 })
  }

  // ตรวจสอบประเภทไฟล์
  const allowedTypes = ["pdf", "csv", "txt"]
  const extension = file.name.split(".").pop()?.toLowerCase()
  if (!extension || !allowedTypes.includes(extension)) {
    return NextResponse.json(
      { error: "Supported file types: PDF, CSV, TXT" },
      { status: 400 }
    )
  }

  // ตรวจสอบขนาดไฟล์ (จำกัด 10MB)
  const MAX_SIZE = 10 * 1024 * 1024
  if (file.size > MAX_SIZE) {
    return NextResponse.json(
      { error: "File size must not exceed 10MB" },
      { status: 400 }
    )
  }

  try {
    // อ่านไฟล์เป็น Buffer
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // ดึงข้อความจากไฟล์
    const content = await extractTextFromFile(buffer, file.name)

    if (!content.trim()) {
      return NextResponse.json(
        { error: "ไม่สามารถดึงข้อความจากไฟล์ได้" },
        { status: 400 }
      )
    }

    // บันทึกลง Database
    const document = await prisma.knowledgeDocument.create({
      data: {
        title: title || file.name.replace(/\.[^/.]+$/, ""),
        content,
        source: file.name,
        fileType: extension,
        fileSize: file.size,
        createdBy: session.user.id,
      },
    })

    return NextResponse.json(
      {
        document,
        message: `อัปโหลด ${file.name} สำเร็จ (${content.length} ตัวอักษร)`,
      },
      { status: 201 }
    )
  } catch (error: any) {
    console.error("File upload error:", error)
    return NextResponse.json(
      { error: error.message || "Upload failed" },
      { status: 500 }
    )
  }
}
```

**ติดตั้ง Dependency สำหรับ PDF:**
```bash
npm install pdf-parse
npm install -D @types/pdf-parse
```

#### 8.6 Ingestion Library — `lib/ingestion.ts`

สร้างไฟล์ `lib/ingestion.ts` สำหรับ ingest เอกสารเข้า Vector DB:

```typescript
import { prisma } from "@/lib/prisma"
import { generateEmbedding } from "@/lib/openai"
import { splitTextIntoChunks } from "@/lib/text-splitter"

// Retry logic สำหรับ OpenAI rate limit (429)
async function generateEmbeddingWithRetry(
  text: string,
  maxRetries = 3
): Promise<number[]> {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await generateEmbedding(text)
    } catch (error: any) {
      if (error?.code === "insufficient_quota") {
        throw new Error("OpenAI API หมดเครดิต! กรุณาเติมเงินที่ https://platform.openai.com/settings/billing")
      }

      if (error?.status === 429 && attempt < maxRetries) {
        const waitMs = 1000 * attempt * 2
        console.warn(`⏳ Rate limited — รอ ${waitMs / 1000} วินาที (attempt ${attempt}/${maxRetries})`)
        await new Promise((r) => setTimeout(r, waitMs))
        continue
      }

      throw error
    }
  }
  throw new Error("generateEmbedding failed after max retries")
}

/**
 * Ingest text content into Vector DB
 * แบ่ง content เป็น chunks → สร้าง embeddings → บันทึกลง pgVector
 */
export async function ingestText(
  content: string,
  options: {
    source?: string
    documentId?: string
  } = {}
) {
  const { source = "unknown", documentId } = options

  // 1. แบ่งเป็น chunks
  const chunks = splitTextIntoChunks(content, {
    chunkSize: 300,
    chunkOverlap: 50,
    source,
  })

  console.log(`📦 แบ่งได้ ${chunks.length} chunks จาก "${source}"`)

  // 2. สร้าง Embedding และบันทึกลง Database
  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i]
    console.log(`🔄 Processing chunk ${i + 1}/${chunks.length}...`)

    // สร้าง Embedding (มี retry logic)
    const embedding = await generateEmbeddingWithRetry(chunk.content)

    // แปลง embedding array เป็น string format ที่ pgVector ต้องการ
    const embeddingStr = `[${embedding.join(",")}]`

    // บันทึกลง Database ด้วย Raw SQL
    await prisma.$executeRaw`
      INSERT INTO document (id, content, metadata, embedding, "createdAt", "updatedAt")
      VALUES (
        ${`doc_${Date.now()}_${i}`},
        ${chunk.content},
        ${JSON.stringify({ ...chunk.metadata, documentId })}::jsonb,
        ${embeddingStr}::vector,
        NOW(),
        NOW()
      )
    `

    // หน่วงเวลาเพื่อไม่ให้ถูก rate limit
    await new Promise((resolve) => setTimeout(resolve, 200))
  }

  console.log(`✅ Ingest "${source}" สำเร็จ (${chunks.length} chunks)`)
}

```

#### 8.7 API สำหรับ Index เอกสารเข้า Vector DB

สร้างไฟล์ `app/api/knowledge/[id]/index/route.ts`:

```typescript
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { NextRequest, NextResponse } from "next/server"
import { ingestText } from "@/lib/ingestion"

// POST — Index เอกสารเข้า Vector Database
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params

  const document = await prisma.knowledgeDocument.findUnique({
    where: { id },
  })

  if (!document) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  try {
    // ลบ chunks เก่าออกก่อน (ป้องกันข้อมูลซ้ำเมื่อ re-index)
    await prisma.$executeRaw`
      DELETE FROM document
      WHERE metadata->>'documentId' = ${id}
    `

    // เรียก Ingestion Pipeline
    // แบ่ง content เป็น chunks → สร้าง embeddings → บันทึกลง pgVector
    await ingestText(document.content, {
      source: document.source || document.title,
      documentId: document.id,
    })

    // อัปเดตสถานะ
    await prisma.knowledgeDocument.update({
      where: { id },
      data: { isIndexed: true },
    })

    return NextResponse.json({
      message: `เอกสาร "${document.title}" ถูก index เข้า Vector DB เรียบร้อย`,
    })
  } catch (error: any) {
    console.error("Indexing error:", error)
    return NextResponse.json(
      { error: error.message || "Indexing failed" },
      { status: 500 }
    )
  }
}
```

#### 8.8 Knowledge Base Page UI

สร้างไฟล์ `app/(main)/admin/knowledge/KnowledgeBase.tsx`:
```tsx
"use client"

import { useState, useEffect } from "react"
import { useSession } from "@/lib/auth-client"
import { useRouter } from "next/navigation"
import { X, Loader2, CheckCircle } from "lucide-react"
import FileUpload from "@/components/knowledge/FileUpload"

interface KnowledgeDocument {
  id: string
  title: string
  content: string
  source: string | null
  fileType: string | null
  fileSize: number | null
  isIndexed: boolean
  createdAt: string
  updatedAt: string
}

export default function KnowledgeBase() {
  const { data: session, isPending } = useSession()
  const router = useRouter()
  const [documents, setDocuments] = useState<KnowledgeDocument[]>([])
  const [selectedDoc, setSelectedDoc] = useState<KnowledgeDocument | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [mode, setMode] = useState<"view" | "new" | "edit">("view")
  const [formData, setFormData] = useState({ title: "", content: "" })
  const [isSaving, setIsSaving] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isIndexing, setIsIndexing] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")

  // Redirect ถ้าไม่ได้ล็อกอิน
  useEffect(() => {
    if (!isPending && !session) router.push("/auth/signin")
  }, [session, isPending, router])

  // โหลดเอกสาร
  useEffect(() => {
    loadDocuments()
  }, [searchQuery])

  async function loadDocuments() {
    setIsLoading(true)
    try {
      const params = searchQuery ? `?search=${encodeURIComponent(searchQuery)}` : ""
      const res = await fetch(`/api/knowledge${params}`)
      const data = await res.json()
      setDocuments(data.documents || [])
    } catch (error) {
      console.error("Failed to load documents:", error)
    } finally {
      setIsLoading(false)
    }
  }

  // สร้าง/แก้ไขเอกสาร
  async function handleSave() {
    if (!formData.title || !formData.content) return
    setIsSaving(true)

    try {
      const url = mode === "edit" ? `/api/knowledge/${selectedDoc?.id}` : "/api/knowledge"
      const method = mode === "edit" ? "PUT" : "POST"

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        const data = await res.json()
        setMode("view")
        setSelectedDoc(data.document)
        await loadDocuments()
      }
    } catch (error) {
      console.error("Save failed:", error)
    } finally {
      setIsSaving(false)
    }
  }

  // ลบเอกสาร
  async function handleDelete(id: string) {
    setIsDeleting(true)
    try {
      await fetch(`/api/knowledge/${id}`, { method: "DELETE" })
      setSelectedDoc(null)
      setShowDeleteModal(false)
      await loadDocuments()
    } catch (error) {
      console.error("Delete failed:", error)
    } finally {
      setIsDeleting(false)
    }
  }

  // Index เข้า Vector DB
  async function handleIndex(id: string) {
    setIsIndexing(true)
    try {
      const res = await fetch(`/api/knowledge/${id}/index`, { method: "POST" })
      const data = await res.json()
      if (res.ok) {
        setSuccessMessage(data.message)
        setShowSuccessModal(true)
        await loadDocuments()
        if (selectedDoc?.id === id) {
          setSelectedDoc({ ...selectedDoc, isIndexed: true })
        }
      }
    } catch (error) {
      console.error("Index failed:", error)
    } finally {
      setIsIndexing(false)
    }
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950">
      {/* Sidebar */}
      <div className="w-72 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
              📚 Knowledge Base
            </h1>
            <button
              onClick={() => {
                setMode("new")
                setFormData({ title: "", content: "" })
                setSelectedDoc(null)
              }}
              className="bg-blue-600 text-white text-sm px-3 py-1.5 rounded-lg hover:bg-blue-700 transition flex items-center gap-1"
            >
              + Add
            </button>
          </div>
          <input
            type="text"
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500"
          />
        </div>

        {/* Document List */}
        <div className="flex-1 overflow-y-auto">
          {documents.map((doc) => (
            <button
              key={doc.id}
              onClick={() => {
                setSelectedDoc(doc)
                setMode("view")
              }}
              className={`w-full text-left px-4 py-3 border-b border-gray-100 dark:border-gray-800 hover:bg-blue-50 dark:hover:bg-gray-800 transition ${
                selectedDoc?.id === doc.id ? "bg-blue-50 dark:bg-gray-800 border-l-4 border-l-blue-600" : ""
              }`}
            >
              <h3 className="font-medium text-gray-900 dark:text-gray-100 text-sm truncate">{doc.title}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{doc.content}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-gray-400">
                  Updated {new Date(doc.updatedAt).toLocaleDateString("th-TH")}
                </span>
                {doc.isIndexed && (
                  <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-1.5 py-0.5 rounded">✓ Indexed</span>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-gray-200 dark:border-gray-700 text-xs text-gray-500 dark:text-gray-400">
          ✨ {documents.length} documents for AI
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {mode === "view" && selectedDoc ? (
          /* Document Detail View */
          <>
            <div className="flex items-center justify-between px-6 py-4 border-b dark:border-gray-700 bg-white dark:bg-gray-900">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{selectedDoc.title}</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Last updated: {new Date(selectedDoc.updatedAt).toLocaleString("th-TH")}
                  {selectedDoc.source && ` • Source: ${selectedDoc.source}`}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {!selectedDoc.isIndexed && (
                  <button
                    onClick={() => handleIndex(selectedDoc.id)}
                    disabled={isIndexing}
                    className="text-sm px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:opacity-50 flex items-center gap-2"
                  >
                    {isIndexing ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        กำลัง Index...
                      </>
                    ) : (
                      "🧠 Index to AI"
                    )}
                  </button>
                )}
                <button
                  onClick={() => setShowDeleteModal(true)}
                  className="text-sm px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center gap-1"
                >
                  🗑 Delete
                </button>
                <button
                  onClick={() => {
                    setMode("edit")
                    setFormData({ title: selectedDoc.title, content: selectedDoc.content })
                  }}
                  className="text-sm px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-1"
                >
                  ✏️ Edit
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-700 p-6">
                <p className="text-gray-800 dark:text-gray-200 whitespace-pre-wrap leading-relaxed">
                  {selectedDoc.content}
                </p>
              </div>
            </div>
          </>
        ) : mode === "new" || mode === "edit" ? (
          /* New/Edit Document Form */
          <>
            <div className="flex items-center justify-between px-6 py-4 border-b dark:border-gray-700 bg-white dark:bg-gray-900">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {mode === "new" ? "New Document" : "Edit Document"}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setMode("view")}
                  className="text-sm px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition text-gray-700 dark:text-gray-300"
                >
                  ✕ Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={isSaving || !formData.title || !formData.content}
                  className="text-sm px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
                >
                  {isSaving ? "Saving..." : "💾 Save"}
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <div className="max-w-3xl mx-auto space-y-4">
                {/* File Upload (เฉพาะ mode new) */}
                {mode === "new" && (
                  <>
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        อัปโหลดไฟล์ (ไม่จำเป็น)
                      </label>
                      <FileUpload onUploadSuccess={() => {
                        loadDocuments()
                        setMode("view")
                      }} />
                    </div>

                    <div className="flex items-center gap-4 my-4">
                      <hr className="flex-1 dark:border-gray-700" />
                      <span className="text-sm text-gray-400 dark:text-gray-500">หรือ พิมพ์เนื้อหาโดยตรง</span>
                      <hr className="flex-1 dark:border-gray-700" />
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    placeholder="ชื่อเอกสาร"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Content</label>
                  <textarea
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    rows={15}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none resize-y bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    placeholder="เนื้อหาเอกสาร..."
                  />
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                    Tip: Include FAQs, product information, policies, and common answers that AI can use to respond to customers.
                  </p>
                </div>
              </div>
            </div>
          </>
        ) : (
          /* Empty State */
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">📚</div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Knowledge Base</h2>
              <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md">
                Add documents to train AI for auto-replying to customer questions.
                The AI will use this knowledge to provide accurate answers.
              </p>
              <button
                onClick={() => {
                  setMode("new")
                  setFormData({ title: "", content: "" })
                }}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition flex items-center gap-2 mx-auto"
              >
                + Add First Document
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowSuccessModal(false)}
          />
          <div className="relative w-full max-w-md rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-2xl mx-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                Index สำเร็จ
              </h3>
              <button
                onClick={() => setShowSuccessModal(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="rounded-lg border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20 p-3">
                <p className="text-sm text-green-700 dark:text-green-400">
                  ✅ {successMessage}
                </p>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                AI Chatbot สามารถค้นหาข้อมูลจากเอกสารนี้ได้แล้ว
              </p>
              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setShowSuccessModal(false)}
                  className="h-9 rounded-md bg-green-600 px-4 text-sm font-medium text-white shadow hover:bg-green-700 transition-colors cursor-pointer"
                >
                  ตกลง
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowDeleteModal(false)}
          />
          <div className="relative w-full max-w-md rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-2xl mx-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                ลบเอกสาร — {selectedDoc.title}
              </h3>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="rounded-lg border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 p-3">
                <p className="text-sm text-red-700 dark:text-red-400">
                  ⚠️ การลบเอกสารจะไม่สามารถกู้คืนได้
                  ข้อมูลและ Vector Index ที่เกี่ยวข้องจะถูกลบถาวร
                </p>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                คุณแน่ใจหรือไม่ที่จะลบ{" "}
                <strong className="text-gray-900 dark:text-gray-100">{selectedDoc.title}</strong>?
              </p>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  disabled={isDeleting}
                  className="h-9 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 text-sm font-medium shadow-sm hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors cursor-pointer disabled:opacity-50 text-gray-700 dark:text-gray-300"
                >
                  ยกเลิก
                </button>
                <button
                  onClick={() => handleDelete(selectedDoc.id)}
                  disabled={isDeleting}
                  className="inline-flex h-9 items-center gap-2 rounded-md bg-red-600 px-4 text-sm font-medium text-white shadow hover:bg-red-700 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {isDeleting && <Loader2 className="h-4 w-4 animate-spin" />}
                  ลบเอกสาร
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
```

สร้างไฟล์ `app/(main)/admin/knowledge/page.tsx`:

```tsx
import KnowledgeBase from "@/app/(main)/admin/knowledge/KnowledgeBase"

import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Knowledge Base",
    description:
        "Knowledge Base — ศูนย์กลางการจัดการระบบ AI ครบวงจร ดูสถิติการใช้งาน, จัดการ Knowledge Base, AI Chat และตั้งค่าระบบทั้งหมดได้ในที่เดียว",
    keywords: [
        "Knowledge Base",
        "การจัดการความรู้",
        "AI Native App",
        "ศูนย์กลางการจัดการ",
        "Knowledge Base",
        "AI Chat",
        "สถิติการใช้งาน",
        "ระบบจัดการ AI",
    ],
}

export default function KnowledgePage() {
  return (
    <KnowledgeBase />
  )
}
```

#### 8.9 File Upload Component

สร้างไฟล์ `components/knowledge/FileUpload.tsx`:

```tsx
"use client"

import { useState, useRef } from "react"

interface FileUploadProps {
  onUploadSuccess: () => void
}

export default function FileUpload({ onUploadSuccess }: FileUploadProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const [uploadStatus, setUploadStatus] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const ACCEPTED_TYPES = ".pdf,.csv,.txt"
  const MAX_SIZE_MB = 10

  async function handleFiles(files: FileList) {
    if (files.length === 0) return

    setIsUploading(true)
    setUploadStatus(null)

    let successCount = 0
    let errorCount = 0

    for (const file of Array.from(files)) {
      // ตรวจสอบขนาด
      if (file.size > MAX_SIZE_MB * 1024 * 1024) {
        setUploadStatus(`❌ ${file.name} เกินขนาด ${MAX_SIZE_MB}MB`)
        errorCount++
        continue
      }

      try {
        const formData = new FormData()
        formData.append("file", file)

        const res = await fetch("/api/knowledge/upload", {
          method: "POST",
          body: formData,
        })

        const data = await res.json()

        if (res.ok) {
          successCount++
        } else {
          setUploadStatus(`❌ ${file.name}: ${data.error}`)
          errorCount++
        }
      } catch {
        errorCount++
      }
    }

    if (successCount > 0) {
      setUploadStatus(`✅ อัปโหลดสำเร็จ ${successCount} ไฟล์`)
      onUploadSuccess()
    }

    setIsUploading(false)
  }

  return (
    <div
      className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
        dragOver ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-gray-50"
      }`}
      onDragOver={(e) => {
        e.preventDefault()
        setDragOver(true)
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragOver(false)
        handleFiles(e.dataTransfer.files)
      }}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept={ACCEPTED_TYPES}
        multiple
        onChange={(e) => e.target.files && handleFiles(e.target.files)}
        className="hidden"
      />

      <div className="text-4xl mb-3">📁</div>
      <p className="text-gray-700 font-medium mb-1">
        {isUploading ? "⏳ กำลังอัปโหลด..." : "ลากไฟล์มาวางที่นี่"}
      </p>
      <p className="text-sm text-gray-500 mb-4">
        รองรับ PDF, CSV, TXT (สูงสุด {MAX_SIZE_MB}MB)
      </p>
      <button
        onClick={() => fileInputRef.current?.click()}
        disabled={isUploading}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
      >
        เลือกไฟล์
      </button>

      {uploadStatus && (
        <p className="mt-3 text-sm">{uploadStatus}</p>
      )}
    </div>
  )
}
```

#### 8.10 สรุป Knowledge Base Management Flow

```
┌────────────────────────────────────────────────────────────┐
│              Knowledge Base Management Flow                │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  📝 วิธีที่ 1: พิมพ์เนื้อหาเอง                                    │
│     └─→ กรอก Title + Content → Save                        │
│                                                            │
│  📁 วิธีที่ 2: อัปโหลดไฟล์                                     │
│     └─→ เลือก PDF/CSV/TXT → Extract Text → Save             │
│                                                            │
│  ทั้ง 2 วิธี                                                   │
│     └─→ บันทึกลง KnowledgeDocument table                    │
│     └─→ กด "Index to AI" → lib/ingestion.ts               │
│         └─→ Text Splitting → Embeddings → pgVector        │
│     └─→ AI Chatbot (Day 3) ค้นหาข้อมูลจาก Vector DB          │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

#### 8.11 สรุปไฟล์ทั้งหมดที่สร้าง/แก้ไข

| ไฟล์ | ประเภท | รายละเอียด |
|------|--------|-----------|
| `prisma/schema.prisma` | แก้ไข | เพิ่ม KnowledgeDocument model |
| `next.config.ts` | แก้ไข | เพิ่ม `serverExternalPackages` สำหรับ pdf-parse |
| `app/(main)/_components/sidebar/sidebar-data.ts` | แก้ไข | ย้ายเมนู Knowledge ไปอยู่ใน Admin section |
| `lib/ingestion.ts` | สร้างใหม่ | ฟังก์ชัน `ingestText()` สำหรับ index เข้า Vector DB |
| `app/api/knowledge/route.ts` | สร้างใหม่ | GET (list+search) / POST (create) |
| `app/api/knowledge/[id]/route.ts` | สร้างใหม่ | GET / PUT / DELETE รายตัว |
| `app/api/knowledge/upload/route.ts` | สร้างใหม่ | File Upload (PDF v2, CSV, TXT) |
| `app/api/knowledge/[id]/index/route.ts` | สร้างใหม่ | Index เอกสารเข้า Vector DB |
| `app/(main)/admin/knowledge/page.tsx` | สร้างใหม่ | หน้า Knowledge Base UI |
| `components/knowledge/FileUpload.tsx` | สร้างใหม่ | Drag & Drop file upload component |

#### 8.12 หมายเหตุสำคัญ

1. **pdf-parse v2:** ใช้ `new PDFParse({ data: buffer })` + `getText()` + `destroy()` (ไม่ใช่ `pdfParse(buffer)` แบบ v1)
2. **next.config.ts:** ต้องเพิ่ม `serverExternalPackages: ["pdf-parse", "pdfjs-dist"]` เพื่อป้องกัน bundler error (worker file not found)
3. **prisma db push:** ใช้ `db push` แทน `migrate dev` เนื่องจาก shadow database ไม่รองรับ pgVector extension
4. **Custom Modals:** ใช้ Modal Dialog แบบเดียวกับหน้า Admin Users (Delete Confirmation + Success Notification)
5. **DELETE cascade:** เมื่อลบเอกสาร จะลบ chunks ใน `document` table (ที่มี `metadata->>'documentId'` ตรงกัน) ออกด้วย
6. **Re-index dedup:** ก่อน index ใหม่จะลบ chunks เก่าออกก่อนเสมอ ป้องกันข้อมูลซ้ำ

---

### สรุป Day 7

ในวันนี้เราได้เรียนรู้:

| หัวข้อ | รายละเอียด |
|--------|------------|
| **RAG Architecture** | การออกแบบ Retrieval-Augmented Generation Pipeline สำหรับร้านค้า |
| **RAG Service** | สร้าง Service เชื่อมต่อ OpenAI กับ Vector Search (shop_info, product, FAQ) |
| **Prompt Engineering** | เทคนิคการเขียน System Prompt สำหรับ AI ผู้ช่วยร้านค้า |
| **Context Management** | การจัดการ Token Limit และ Context Window |
| **Chat API** | REST API สำหรับ Chatbot ร้านค้าพร้อม Streaming |
| **Chat History** | ระบบบันทึกและเรียกใช้ประวัติการสนทนากับลูกค้า |
| **Error Handling** | การจัดการข้อผิดพลาดและ Retry Logic |
| **Chat Widget UI** | การสร้าง Floating Chat Widget บนหน้า Landing Page |
| **Public Access** | ออกแบบ API ให้รองรับผู้ใช้ทั่วไปที่ยังไม่ได้ Login |
| **Rate Limiting** | การจำกัดจำนวนคำขอจากผู้ใช้ทั่วไปเพื่อป้องกันการละเมิด |
| **Testing** | การทดสอบ API ด้วย curl และการตรวจสอบผลลัพธ์ |
| **Documentation** | การเขียนเอกสาร API และการใช้งานสำหรับทีมพัฒนา |
| **Knowledge Base Management** | การสร้างระบบจัดการความรู้สำหรับ AI (เพิ่ม/แก้ไขเอกสาร, อัปโหลดไฟล์, Index เข้า Vector DB) |
| **File Upload** | การรองรับการอัปโหลดไฟล์ PDF/CSV/TXT และการแปลงเป็น Text สำหรับ AI |
| **UI/UX Design** | การออกแบบหน้า Admin สำหรับจัดการ Knowledge Base และการแจ้งเตือนสถานะต่างๆ |

**ไฟล์สำคัญที่สร้างในวันนี้:**
- `lib/rag-service.ts` — RAG Pipeline Service
- `lib/context-builder.ts` — Context Management Utility
- `lib/error-handler.ts` — Error Handler & Retry Logic
- `app/api/chat/route.ts` — Chat API Endpoint
- `app/api/chat/stream/route.ts` — Streaming Chat API
- `app/api/chat/sessions/route.ts` — Chat Sessions API
- `components/chat/ChatWindow.tsx` — Chat Window UI Component
- `components/chat/ChatButton.tsx` — Floating Chat Button Component
- `components/knowledge/FileUpload.tsx` — Drag & Drop file upload component
- `app/(main)/admin/knowledge/KnowledgeBase.tsx` — Knowledge Base Management UI
- `app/api/knowledge/route.ts` — Knowledge Document API (CRUD + Search)
- `app/api/knowledge/upload/route.ts` — File Upload API
- `app/api/knowledge/[id]/index/route.ts` — API สำหรับ Index เอกสารเข้า Vector DB
- `prisma/schema.prisma` — เพิ่ม KnowledgeDocument model
- `next.config.ts` — เพิ่ม serverExternalPackages สำหรับ pdf-parse

---

>## Next.js 16: AI-Native Developer Masterclass - Day 8

1. [Section 1: Full Chat Page](#section-1-full-chat-page)
    - สร้างหน้า Chat เต็มรูปแบบ
    - การจัดการ Chat Sessions
    - Workshop: ทดสอบระบบ Chat ทั้งหมด

2. [Section 2: LINE Webhook & Messaging API](#section-2-line-webhook--messaging-api)
    - ตั้งค่า LINE Messaging API Channel
    - สร้าง Webhook API สำหรับรับข้อความจาก LINE
    - เทคนิคการส่งข้อความตอบกลับจาก AI ไปยัง LINE

3. [Section 3: LINE Bot Features](#section-3-line-bot-features)
    - Keyword Triggers สำหรับ LINE Group
    - Rich Messages (Flex Message)

4. [Section 4: Lead Database & LINE Group Alert](#section-4-lead-database--line-group-alert)
    - เพิ่ม Prisma Model สำหรับเก็บข้อมูล Lead ใน PostgreSQL
    - Auto-register Group ID เมื่อ Bot เข้ากลุ่ม (บันทึกลง DB อัตโนมัติ)
    - สร้าง Lead Capture Form บนหน้า Landing Page
    - การส่งการแจ้งเตือนผ่าน LINE Messaging API (ส่งเข้ากลุ่ม)
    - สร้างหน้าจัดการ Lead สำหรับ Admin/Manager
    - สร้างหน้า Admin จัดการกลุ่ม LINE (เปิด/ปิดแจ้งเตือน, เพิ่มกลุ่มด้วยมือ)


### Section 1: Full Chat Page

> **สรุป:** ระบบ Chat เต็มรูปแบบ รองรับ Session Management, Memory (server-side history), Streaming (SSE), และ Chat History Sidebar

#### 1.1 Chat Client Library — `lib/chat-client.ts`

สร้าง Streaming client ที่เรียก `/api/chat/stream` ผ่าน SSE พร้อมส่ง `sessionId` เพื่อให้ server โหลด history จาก DB:

สร้างไฟล์ `lib/chat-client.ts`:

```typescript
/**
 * Chat Client Library
 * ใช้ Streaming (SSE) เรียก /api/chat/stream พร้อมรองรับ sessionId
 */

export async function sendChatMessage(
  message: string,
  sessionId: string | null,
  onChunk: (accumulatedContent: string) => void
): Promise<string> {
  const res = await fetch("/api/chat/stream", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, sessionId }),
  })

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}))
    throw new Error(errorData.error || `HTTP ${res.status}`)
  }

  if (!res.body) {
    throw new Error("No response body")
  }

  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  let fullContent = ""
  let buffer = ""

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })

    // Parse SSE lines
    const lines = buffer.split("\n")
    buffer = lines.pop() || "" // เก็บ incomplete line ไว้

    for (const line of lines) {
      if (line.startsWith("data: ")) {
        const data = line.slice(6).trim()
        if (data === "[DONE]") continue

        try {
          const parsed = JSON.parse(data)
          if (parsed.content) {
            fullContent += parsed.content
            onChunk(fullContent)
          }
        } catch {
          // skip malformed JSON
        }
      }
    }
  }

  return fullContent
}
```

> **หมายเหตุ:** `sendChatMessage` รับ `sessionId` (ไม่ใช่ message history array) — server จะโหลด history จาก DB เอง (20 messages ล่าสุด)

#### 1.2 Chat Session API — `api/chat/sessions/[id]/route.ts`

สร้าง API สำหรับจัดการ session รายตัว (GET messages, PUT title, DELETE):

สร้างไฟล์ `app/api/chat/sessions/[id]/route.ts`:

```typescript
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { NextRequest, NextResponse } from "next/server"

// GET — ดึง messages ของ session
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params

  const chatSession = await prisma.chatSession.findUnique({
    where: { id, userId: session.user.id },
    include: {
      messages: {
        orderBy: { createdAt: "asc" },
      },
    },
  })

  if (!chatSession) {
    return NextResponse.json({ error: "Session not found" }, { status: 404 })
  }

  return NextResponse.json({ session: chatSession })
}

// PUT — อัปเดต title ของ session
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params
  const { title } = await request.json()

  const chatSession = await prisma.chatSession.update({
    where: { id, userId: session.user.id },
    data: { title },
  })

  return NextResponse.json({ session: chatSession })
}

// DELETE — ลบ session พร้อม messages (Cascade)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params

  await prisma.chatSession.delete({
    where: { id, userId: session.user.id },
  })

  return NextResponse.json({ message: "Deleted" })
}
```

#### 1.3 สร้างหน้า Chat เต็มรูปแบบ

ติดตั้ง dependencies สำหรับ Markdown rendering:

```bash
npm install react-markdown remark-gfm
```

สร้างไฟล์ `app/(main)/chat/ChatContent.tsx`:

```tsx
"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { useSession } from "@/lib/auth-client"
import { useRouter } from "next/navigation"
import { sendChatMessage } from "@/lib/chat-client"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

interface ChatSession {
  id: string
  title: string | null
  updatedAt: string
  messages?: { id: string; role: string; content: string; createdAt: string }[]
}
    
export default function ChatContent() {
  const { data: session, isPending } = useSession()
  const router = useRouter()
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [sessions, setSessions] = useState<ChatSession[]>([])
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null)
  const [activeSidebar, setActiveSidebar] = useState(true)
  const [isLoadingSessions, setIsLoadingSessions] = useState(false)
  const [isLoadingMessages, setIsLoadingMessages] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Redirect ถ้าไม่ได้ล็อกอิน
  useEffect(() => {
    if (!isPending && !session) {
      router.push("/auth/signin")
    }
  }, [session, isPending, router])

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // โหลด Sessions
  const loadSessions = useCallback(async () => {
    setIsLoadingSessions(true)
    try {
      const res = await fetch("/api/chat/sessions")
      const data = await res.json()
      setSessions(data.sessions || [])
    } catch (error) {
      console.error("Failed to load sessions:", error)
    } finally {
      setIsLoadingSessions(false)
    }
  }, [])

  useEffect(() => {
    if (session) loadSessions()
  }, [session, loadSessions])

  // โหลด Messages ของ Session ที่เลือก
  async function loadSessionMessages(sessionId: string) {
    setIsLoadingMessages(true)
    try {
      const res = await fetch(`/api/chat/sessions/${sessionId}`)
      const data = await res.json()

      if (data.session?.messages) {
        const loadedMessages: Message[] = data.session.messages.map(
          (msg: { id: string; role: string; content: string; createdAt: string }) => ({
            id: msg.id,
            role: msg.role as "user" | "assistant",
            content: msg.content,
            timestamp: new Date(msg.createdAt),
          })
        )
        setMessages(loadedMessages)
        setActiveSessionId(sessionId)
      }
    } catch (error) {
      console.error("Failed to load messages:", error)
    } finally {
      setIsLoadingMessages(false)
    }
  }

  // สร้าง Session ใหม่
  async function createNewSession(title?: string): Promise<string | null> {
    try {
      const res = await fetch("/api/chat/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title || "สนทนาใหม่" }),
      })
      const data = await res.json()
      if (data.session) {
        await loadSessions()
        return data.session.id
      }
    } catch (error) {
      console.error("Failed to create session:", error)
    }
    return null
  }

  // อัพเดท title ของ session
  async function updateSessionTitle(sessionId: string, title: string) {
    try {
      await fetch(`/api/chat/sessions/${sessionId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      })
      await loadSessions()
    } catch (error) {
      console.error("Failed to update session title:", error)
    }
  }

  // ลบ Session
  async function deleteSession(sessionId: string) {
    try {
      await fetch(`/api/chat/sessions/${sessionId}`, { method: "DELETE" })
      if (activeSessionId === sessionId) {
        setActiveSessionId(null)
        setMessages([])
      }
      await loadSessions()
    } catch (error) {
      console.error("Failed to delete session:", error)
    }
  }

  // เริ่มสนทนาใหม่
  function handleNewChat() {
    setActiveSessionId(null)
    setMessages([])
    setInput("")
    inputRef.current?.focus()
  }

  // ส่งข้อความ
  const sendMessage = async () => {
    if (!input.trim() || isLoading) return

    const userText = input.trim()

    const userMsg: Message = {
      id: `user_${Date.now()}`,
      role: "user",
      content: userText,
      timestamp: new Date(),
    }

    const aiMsgId = `ai_${Date.now()}`
    const aiMsg: Message = {
      id: aiMsgId,
      role: "assistant",
      content: "",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMsg, aiMsg])
    setInput("")
    setIsLoading(true)

    try {
      // สร้าง session ใหม่ถ้ายังไม่มี
      let currentSessionId = activeSessionId
      if (!currentSessionId) {
        // ใช้ข้อความแรกเป็น title (ตัดไม่เกิน 50 ตัวอักษร)
        const title = userText.length > 50 ? userText.substring(0, 50) + "..." : userText
        currentSessionId = await createNewSession(title)
        if (currentSessionId) {
          setActiveSessionId(currentSessionId)
        }
      }

      // ส่งข้อความผ่าน Streaming API
      await sendChatMessage(
        userText,
        currentSessionId,
        (updatedContent) => {
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === aiMsgId ? { ...msg, content: updatedContent } : msg
            )
          )
        }
      )

      // รีโหลด sessions เพื่ออัปเดต updatedAt
      await loadSessions()
    } catch (error: any) {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === aiMsgId
            ? { ...msg, content: `❌ เกิดข้อผิดพลาด: ${error.message}` }
            : msg
        )
      )
    } finally {
      setIsLoading(false)
    }
  }

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    )
  }

  return (
    <div className="flex h-[calc(100%+3rem)] -m-6 bg-gray-50 dark:bg-gray-950">
      {/* Sidebar — ประวัติการสนทนา */}
      <div
        className={`${
          activeSidebar ? "w-72" : "w-0"
        } bg-gray-900 dark:bg-gray-900 text-white transition-all duration-300 overflow-hidden flex flex-col`}
      >
        {/* New Chat Button */}
        <div className="p-4 shrink-0">
          <button
            onClick={handleNewChat}
            className="w-full py-2.5 px-4 border border-gray-600 rounded-lg hover:bg-gray-700 transition text-sm flex items-center justify-center gap-2"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            สนทนาใหม่
          </button>
        </div>

        {/* Session List */}
        <div className="flex-1 overflow-y-auto px-3 space-y-1">
          <p className="text-xs text-gray-400 px-2 mb-2">ประวัติการสนทนา</p>

          {isLoadingSessions && sessions.length === 0 && (
            <div className="text-xs text-gray-500 text-center py-4">กำลังโหลด...</div>
          )}

          {sessions.length === 0 && !isLoadingSessions && (
            <div className="text-xs text-gray-500 text-center py-4">ยังไม่มีประวัติ</div>
          )}

          {sessions.map((s) => (
            <div
              key={s.id}
              className={`group flex items-center rounded-lg transition ${
                activeSessionId === s.id
                  ? "bg-gray-700"
                  : "hover:bg-gray-800"
              }`}
            >
              <button
                onClick={() => loadSessionMessages(s.id)}
                className="flex-1 text-left px-3 py-2.5 text-sm truncate"
                title={s.title || "สนทนาใหม่"}
              >
                <span className="mr-2">💬</span>
                {s.title || "สนทนาใหม่"}
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  deleteSession(s.id)
                }}
                className="opacity-0 group-hover:opacity-100 px-2 py-1 text-gray-400 hover:text-red-400 transition"
                title="ลบสนทนา"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-gray-700 text-xs text-gray-500 shrink-0">
          {sessions.length} สนทนา
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-white dark:bg-gray-900 border-b dark:border-gray-700 px-6 py-3 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveSidebar(!activeSidebar)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
            >
              <svg className="h-5 w-5 text-gray-600 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h1 className="font-semibold text-lg text-gray-900 dark:text-white">AI Chatbot</h1>
            {activeSessionId && (
              <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full">
                ● เชื่อมต่อแล้ว
              </span>
            )}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {session?.user?.name}
          </div>
        </header>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
          {/* Loading Session Messages */}
          {isLoadingMessages && (
            <div className="flex items-center justify-center h-full">
              <div className="text-gray-400 flex items-center gap-2">
                <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                กำลังโหลดข้อความ...
              </div>
            </div>
          )}

          {/* Empty State */}
          {messages.length === 0 && !isLoadingMessages && (
            <div className="flex flex-col items-center justify-center h-full text-center text-gray-400">
              <div className="text-6xl mb-4">🤖</div>
              <h2 className="text-xl font-semibold text-gray-600 dark:text-gray-300">AI Assistant</h2>
              <p className="mt-2 max-w-md dark:text-gray-400">
                ถามอะไรเกี่ยวกับเอกสารบริษัทได้เลยครับ
                <br />
                <span className="text-sm">ระบบจะจดจำบทสนทนาและใช้ข้อมูลจาก Knowledge Base ในการตอบ</span>
              </p>
              <div className="mt-6 flex flex-wrap gap-2 justify-center max-w-lg">
                {[
                  "นโยบายการคืนสินค้าเป็นอย่างไร?",
                  "สินค้าขายดีมีอะไรบ้าง?",
                  "ข้อมูลบริษัทคืออะไร?",
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => {
                      setInput(suggestion)
                      inputRef.current?.focus()
                    }}
                    className="text-sm border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition text-gray-600 dark:text-gray-300"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className="flex items-start gap-3 max-w-2xl">
                {/* Avatar */}
                {message.role === "assistant" && (
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0 text-sm">
                    🤖
                  </div>
                )}

                {/* Bubble */}
                <div
                  className={`rounded-2xl px-5 py-3 ${
                    message.role === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200"
                  }`}
                >
                  {message.role === "assistant" ? (
                    <div className="prose prose-sm max-w-none text-gray-800 dark:text-gray-200">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                          table: ({ children }) => (
                            <div className="overflow-x-auto my-3">
                              <table className="w-full border-collapse rounded-lg overflow-hidden shadow-sm border border-gray-300 dark:border-gray-600">
                                {children}
                              </table>
                            </div>
                          ),
                          thead: ({ children }) => (
                            <thead className="bg-linear-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-700">{children}</thead>
                          ),
                          th: ({ children }) => (
                            <th className="border border-gray-300 dark:border-gray-600 px-4 py-2.5 text-left font-semibold text-gray-700 dark:text-gray-200 text-sm">
                              {children}
                            </th>
                          ),
                          td: ({ children }) => (
                            <td className="border border-gray-300 dark:border-gray-600 px-4 py-2 text-sm text-gray-600 dark:text-gray-300">
                              {children}
                            </td>
                          ),
                          tr: ({ children }) => (
                            <tr className="even:bg-gray-50 dark:even:bg-gray-700/50 hover:bg-blue-50/40 dark:hover:bg-gray-700/70 transition-colors">
                              {children}
                            </tr>
                          ),
                          p: ({ children }) => (
                            <p className="my-2 leading-relaxed">{children}</p>
                          ),
                          strong: ({ children }) => (
                            <strong className="font-semibold text-gray-900 dark:text-gray-100">{children}</strong>
                          ),
                          ul: ({ children }) => (
                            <ul className="list-disc pl-5 my-2 space-y-1">{children}</ul>
                          ),
                          ol: ({ children }) => (
                            <ol className="list-decimal pl-5 my-2 space-y-1">{children}</ol>
                          ),
                          code: ({ children, className }) => {
                            const isBlock = className?.includes("language-")
                            return isBlock ? (
                              <code className={`${className} block bg-gray-900 text-green-300 rounded-lg p-3 my-2 text-xs overflow-x-auto`}>
                                {children}
                              </code>
                            ) : (
                              <code className="bg-gray-100 dark:bg-gray-700 text-pink-600 dark:text-pink-400 rounded px-1.5 py-0.5 text-xs font-mono">
                                {children}
                              </code>
                            )
                          },
                          pre: ({ children }) => (
                            <pre className="my-2">{children}</pre>
                          ),
                          h1: ({ children }) => (
                            <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100 my-3">{children}</h1>
                          ),
                          h2: ({ children }) => (
                            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 my-2">{children}</h2>
                          ),
                          h3: ({ children }) => (
                            <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 my-2">{children}</h3>
                          ),
                          blockquote: ({ children }) => (
                            <blockquote className="border-l-4 border-blue-400 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/20 pl-4 py-2 my-2 italic text-gray-600 dark:text-gray-300 rounded-r">
                              {children}
                            </blockquote>
                          ),
                          a: ({ children, href }) => (
                            <a href={href} className="text-blue-600 dark:text-blue-400 underline hover:text-blue-800 dark:hover:text-blue-300" target="_blank" rel="noopener noreferrer">
                              {children}
                            </a>
                          ),
                          hr: () => <hr className="my-3 border-gray-200 dark:border-gray-600" />,
                        }}
                      >
                        {message.content}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
                  )}
                  <p
                    className={`text-xs mt-1.5 ${
                      message.role === "user" ? "text-blue-200" : "text-gray-400 dark:text-gray-500"
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString("th-TH", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>

                {/* Avatar */}
                {message.role === "user" && (
                  <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center shrink-0 text-sm">
                    👤
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isLoading && messages.length > 0 && !messages[messages.length - 1]?.content && (
            <div className="flex justify-start">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0 text-sm">
                  🤖
                </div>
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl px-5 py-3">
                  <div className="flex space-x-1.5">
                    <div className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                    <div className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t dark:border-gray-700 bg-white dark:bg-gray-900 px-6 py-4 shrink-0">
          <div className="max-w-3xl mx-auto flex items-center gap-3">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault()
                  sendMessage()
                }
              }}
              placeholder="พิมพ์คำถามของคุณ..."
              disabled={isLoading}
              className="flex-1 border border-gray-300 dark:border-gray-600 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 placeholder:text-gray-400 dark:placeholder:text-gray-500"
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim() || isLoading}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition disabled:opacity-50 flex items-center gap-2"
            >
              {isLoading ? (
                <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              )}
              ส่ง
            </button>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 text-center mt-2">
            AI อาจตอบผิดพลาดได้ กรุณาตรวจสอบข้อมูลสำคัญอีกครั้ง
          </p>
        </div>
      </div>
    </div>
  )
}
```

สร้างไฟล์ `app/(main)/chat/page.tsx`:

```tsx
import ChatContent from '@/app/(main)/chat/ChatContent'

import { Metadata } from "next"

export const metadata: Metadata = {
    title: "AI Chat",
    description:
        "AI Chat — ระบบแชท AI ครบวงจร รองรับ Session Management, Memory (server-side history), Streaming (SSE), และ Chat History Sidebar ที่ใช้งานง่ายและมีประสิทธิภาพ เหมาะสำหรับการสร้างแชทบอท, ผู้ช่วยส่วนตัว, หรือระบบตอบคำถามอัจฉริยะ",
    keywords: [
        "AI Chat",
        "แชท AI",
        "AI Native App",
        "ศูนย์กลางการจัดการ",
        "Knowledge Base",
        "AI Chat",
        "สถิติการใช้งาน",
        "ระบบจัดการ AI",
    ],
}

export default function page() {
  return <ChatContent />
}
```

#### 1.4 สรุป Chat System Architecture

```
┌───────────────────────────────────────────────────────────────────┐
│                     Chat System Flow                             │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│  1. ผู้ใช้พิมพ์ข้อความแรก                                              │
│     └─→ สร้าง ChatSession ใหม่ (POST /api/chat/sessions)          │
│     └─→ ใช้ข้อความแรกเป็น title                                     │
│                                                                   │
│  2. ส่งข้อความ (ทุกครั้ง)                                              │
│     └─→ sendChatMessage(message, sessionId, onChunk)              │
│     └─→ POST /api/chat/stream { message, sessionId }             │
│                                                                   │
│  3. Server-side (stream route)                                    │
│     └─→ โหลด history จาก DB (20 messages ล่าสุด)                    │
│     └─→ ค้นหา context จาก Vector DB (RAG)                         │
│     └─→ OpenAI Streaming → SSE Response                          │
│     └─→ บันทึก user + assistant messages ลง DB                    │
│                                                                   │
│  4. คลิก Session เก่าใน Sidebar                                     │
│     └─→ GET /api/chat/sessions/{id} → โหลด messages ทั้งหมด         │
│                                                                   │
│  5. ลบ Session                                                    │
│     └─→ DELETE /api/chat/sessions/{id} → Cascade ลบ messages      │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
```

#### 1.5 สรุปไฟล์ทั้งหมด

| ไฟล์ | ประเภท | รายละเอียด |
|------|--------|-----------|
| `lib/chat-client.ts` | สร้างใหม่ | Streaming SSE client, ส่ง `sessionId` |
| `app/api/chat/sessions/[id]/route.ts` | สร้างใหม่ | GET messages / PUT title / DELETE session |
| `app/(main)/chat/page.tsx` | สร้างใหม่ | Full Chat UI + Session Management + Markdown Rendering + Dark Mode |

**Dependencies เพิ่มเติม:**

| Package | เวอร์ชัน | รายละเอียด |
|---------|---------|------------|
| `react-markdown` | latest | Render Markdown content (table, heading, list, code, blockquote ฯลฯ) |
| `remark-gfm` | latest | Plugin สำหรับ GitHub Flavored Markdown (tables, strikethrough, autolink) |

#### 1.6 หมายเหตุสำคัญ

1. **Memory ฝั่ง Server:** `sendChatMessage` ส่งแค่ `sessionId` — server โหลด history จาก DB เอง (ไม่ส่ง message array จาก client)
2. **Auto Session:** สร้าง session อัตโนมัติเมื่อส่งข้อความแรก, ไม่ต้องกดปุ่มสร้างเอง
3. **Cascade Delete:** ลบ session จะลบ messages ทั้งหมดด้วย (Prisma `onDelete: Cascade`)
4. **Streaming:** ใช้ SSE (`/api/chat/stream`) แสดงผลแบบ real-time ไม่ต้องรอคำตอบทั้งหมด
5. **Markdown Rendering:** ใช้ `react-markdown` + `remark-gfm` เฉพาะ assistant messages — รองรับตาราง (มีขอบ, header gradient, striped rows), code blocks (syntax highlight สี), headings, bold, italic, lists, blockquote, links, hr ฯลฯ
6. **UI/UX:** หน้า chat เต็มรูปแบบพร้อม sidebar สำหรับประวัติการสนทนา, responsive, dark mode, และ typing indicator

---

### Section 2: LINE Webhook & Messaging API

#### 2.1 ภาพรวมของ LINE Messaging API และ Webhook

**Line Messaging API** เป็นชุดเครื่องมือที่ LINE ให้บริการสำหรับนักพัฒนาในการสร้างแอปพลิเคชันที่สามารถสื่อสารกับผู้ใช้ผ่าน LINE ได้ เช่น การสร้าง Chatbot, การส่งข้อความอัตโนมัติ, การตอบกลับข้อความ ฯลฯ

**Webhook** คือ URL ที่ LINE จะส่งข้อมูล (เช่น ข้อความที่ผู้ใช้ส่งมา) เมื่อเกิดเหตุการณ์ต่างๆ เช่น ผู้ใช้ส่งข้อความมาที่ Bot, ผู้ใช้เพิ่ม Bot เป็นเพื่อน ฯลฯ เราจะสร้าง Webhook API ใน Next.js เพื่อรับข้อมูลเหล่านี้และประมวลผลตามต้องการ

#### 2.2 ตั้งค่า LINE Messaging API Channel

1. ไปที่ [LINE Developers Console](https://developers.line.biz)
2. สร้าง **Provider** ใหม่ (ถ้ายังไม่มี)
3. สร้าง **Messaging API Channel**
4. ไปที่ Tab **Messaging API**:
   - คัดลอก **Channel Access Token** (กดออก Long-lived token)
   - ไปที่ **Webhook settings** → เปิดใช้งาน Webhook
   - ใส่ **Webhook URL:** `https://your-domain.com/api/line/webhook`
5. ไปที่ Tab **Basic settings**:
   - คัดลอก **Channel Secret**
6. ปิด **Auto-reply messages** (ตอบกลับอัตโนมัติ) ใน LINE Official Account Manager

#### 2.3 สร้าง LINE Webhook API

สร้างไฟล์ `app/api/line/webhook/route.ts`:

```typescript
import { NextRequest, NextResponse } from "next/server"
import crypto from "crypto"
import { generateRAGResponse } from "@/lib/rag-service"

const LINE_CHANNEL_SECRET = process.env.LINE_CHANNEL_SECRET!
const LINE_CHANNEL_ACCESS_TOKEN = process.env.LINE_CHANNEL_ACCESS_TOKEN!

// ตรวจสอบ Signature จาก LINE
function verifySignature(body: string, signature: string): boolean {
  const hash = crypto
    .createHmac("SHA256", LINE_CHANNEL_SECRET)
    .update(body)
    .digest("base64")
  return hash === signature
}

// ส่งข้อความตอบกลับไปยัง LINE
async function replyMessage(replyToken: string, text: string) {
  await fetch("https://api.line.me/v2/bot/message/reply", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${LINE_CHANNEL_ACCESS_TOKEN}`,
    },
    body: JSON.stringify({
      replyToken,
      messages: [
        {
          type: "text",
          text,
        },
      ],
    }),
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const signature = request.headers.get("x-line-signature") || ""

    // 1. ตรวจสอบ Signature
    if (!verifySignature(body, signature)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 })
    }

    const data = JSON.parse(body)

    // 2. วนลูปประมวลผล Events
    for (const event of data.events) {

      // --- ส่วนที่เพิ่มใหม่: ตรวจสอบและแสดง Group ID ---
      if (event.source && event.source.groupId) {
        console.log("🎯 พบ Group ID:", event.source.groupId); // ดูค่าได้ที่ Terminal
      }

      if (event.type === "message" && event.message.type === "text") {
        const userMessage = event.message.text
        const replyToken = event.replyToken

        // 3. สร้างคำตอบด้วย RAG
        try {
          const response = await generateRAGResponse(userMessage, [], 3)

          // 4. ส่งคำตอบกลับ
          let replyText = response.answer

          // เพิ่มแหล่งอ้างอิง (ถ้ามี)
          if (response.sources.length > 0) {
            replyText += "\n\n📎 แหล่งอ้างอิง:"
            response.sources.slice(0, 2).forEach((source) => {
              replyText += `\n• ${source.metadata?.source || "N/A"}`
            })
          }

          await replyMessage(replyToken, replyText)
        } catch (error) {
          await replyMessage(
            replyToken,
            "ขออภัยครับ ระบบมีปัญหาชั่วคราว กรุณาลองใหม่อีกครั้ง"
          )
        }
      }
    }

    return NextResponse.json({ status: "ok" })
  } catch (error: any) {
    console.error("LINE Webhook Error:", error)
    return NextResponse.json({ error: "Internal error" }, { status: 500 })
  }
}
```

#### 2.4 ทดสอบ Webhook ด้วย ngrok

สำหรับทดสอบ webhook บน localhost:

```bash
# ติดตั้ง ngrok
npm install -g ngrok

# รัน ngrok
ngrok http 3000
```

คัดลอก URL ที่ได้ (เช่น `https://xxxx.ngrok.io`) ไปตั้งค่าใน LINE Developers Console:

```
Webhook URL: https://xxxx.ngrok.io/api/line/webhook
```

#### 2.5 ตรวจสอบการทำงาน
1. ส่งข้อความไปยัง LINE Bot (ผ่าน 1:1 หรือ Group)
2. ดูคำตอบที่ได้รับ
3. ดู Log ใน Terminal เพื่อเช็ค Group ID (ถ้าอยู่ใน Group)

> **หมายเหตุ:** ในการพัฒนาและทดสอบบน localhost, ngrok จะช่วยให้ LINE สามารถส่ง webhook มาที่เครื่องของคุณได้โดยไม่ต้อง deploy จริงไปยัง server ภายนอก
> **Group ID:** ถ้าคุณส่งข้อความใน Group, คุณจะเห็น Group ID ใน Log ของ Terminal ซึ่งสามารถนำไปใช้สำหรับการตั้งค่าเพิ่มเติม เช่น การตอบเฉพาะข้อความที่มี keyword ใน Group ได้ในขั้นตอนถัดไป

---

### Section 3: LINE Bot Features

#### 3.1 Keyword Triggers สำหรับ LINE Group

เมื่อ Bot อยู่ใน Group ไม่ควรตอบทุกข้อความ ควรตอบเฉพาะเมื่อมี keyword:

แก้ไขไปที่ webhook route (`app/api/line/webhook/route.ts`):

```typescript
import { NextRequest, NextResponse } from "next/server"
import crypto from "crypto"
import { generateRAGResponse } from "@/lib/rag-service"

const LINE_CHANNEL_SECRET = process.env.LINE_CHANNEL_SECRET!
const LINE_CHANNEL_ACCESS_TOKEN = process.env.LINE_CHANNEL_ACCESS_TOKEN!

// Keyword สำหรับเรียก Bot ใน Group
const TRIGGER_KEYWORDS = ["/bot", "!ask", "/ถาม", "@bot"]

// ตรวจสอบ Signature จาก LINE
function verifySignature(body: string, signature: string): boolean {
  const hash = crypto
    .createHmac("SHA256", LINE_CHANNEL_SECRET)
    .update(body)
    .digest("base64")
  return hash === signature
}

// ส่งข้อความตอบกลับไปยัง LINE
async function replyMessage(replyToken: string, text: string) {
  await fetch("https://api.line.me/v2/bot/message/reply", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${LINE_CHANNEL_ACCESS_TOKEN}`,
    },
    body: JSON.stringify({
      replyToken,
      messages: [
        {
          type: "text",
          text,
        },
      ],
    }),
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const signature = request.headers.get("x-line-signature") || ""

    // 1. ตรวจสอบ Signature
    if (!verifySignature(body, signature)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 })
    }

    const data = JSON.parse(body)

    // 2. วนลูปประมวลผล Events
    for (const event of data.events) {

      // ตรวจสอบและแสดง Group ID ถ้าเป็นข้อความจาก Group (ใช้สำหรับ Debug)
      if (event.source && event.source.groupId) {
        console.log("🎯 พบ Group ID:", event.source.groupId); // ดูค่าได้ที่ Terminal
      }

      if (event.type === "message" && event.message.type === "text") {
        const userMessage = event.message.text
        const replyToken = event.replyToken
        const isGroup = event.source.type === "group" || event.source.type === "room"

        // ใน Group: ตอบเฉพาะเมื่อมี keyword
        if (isGroup) {
          const hasTrigger = TRIGGER_KEYWORDS.some((keyword) =>
            userMessage.toLowerCase().startsWith(keyword.toLowerCase())
          )

          if (!hasTrigger) continue // ข้ามข้อความนี้

          // ลบ keyword ออกจากข้อความ
          let cleanMessage = userMessage
          for (const keyword of TRIGGER_KEYWORDS) {
            cleanMessage = cleanMessage
              .replace(new RegExp(`^${keyword}\\s*`, "i"), "")
              .trim()
          }

          // สร้างคำตอบด้วย RAG
          try {
            const response = await generateRAGResponse(cleanMessage, [], 3)

            let replyText = response.answer
            if (response.sources.length > 0) {
              replyText += "\n\n📎 แหล่งอ้างอิง:"
              response.sources.slice(0, 2).forEach((source) => {
                replyText += `\n• ${source.metadata?.source || "N/A"}`
              })
            }

            await replyMessage(replyToken, replyText)
          } catch (error) {
            await replyMessage(
              replyToken,
              "ขออภัยครับ ระบบมีปัญหาชั่วคราว กรุณาลองใหม่อีกครั้ง"
            )
          }
        } else {
          // Chat 1:1: ตอบทุกข้อความ
          try {
            const response = await generateRAGResponse(userMessage, [], 3)

            let replyText = response.answer
            if (response.sources.length > 0) {
              replyText += "\n\n📎 แหล่งอ้างอิง:"
              response.sources.slice(0, 2).forEach((source) => {
                replyText += `\n• ${source.metadata?.source || "N/A"}`
              })
            }

            await replyMessage(replyToken, replyText)
          } catch (error) {
            await replyMessage(
              replyToken,
              "ขออภัยครับ ระบบมีปัญหาชั่วคราว กรุณาลองใหม่อีกครั้ง"
            )
          }
        }
      }
    }

    return NextResponse.json({ status: "ok" })
  } catch (error: any) {
    console.error("LINE Webhook Error:", error)
    return NextResponse.json({ error: "Internal error" }, { status: 500 })
  }
}
```

#### 3.2 Rich Messages (Flex Message)

**Flex Message** คือรูปแบบข้อความที่สามารถปรับแต่งได้อย่างยืดหยุ่น เช่น มี header, body, footer, รูปภาพ, ปุ่ม ฯลฯ ซึ่งช่วยให้การตอบกลับดูน่าสนใจและมีข้อมูลครบถ้วนมากขึ้น

**หมายเหตุ:** การใช้ Flex Message ต้องส่งข้อมูลในรูปแบบ JSON ที่กำหนดตามโครงสร้างของ LINE Messaging API และต้องตั้งค่า `type: "flex"` และ `altText` (ข้อความสำรองสำหรับกรณีที่ Flex Message ไม่สามารถแสดงได้)

ตัวอย่างการส่ง Flex Message แทนข้อความธรรมดา:

แก้ไขฟังก์ชัน `replyMessage` เป็น `replyFlexMessage` เพื่อส่ง Flex Message:

```typescript
import { NextRequest, NextResponse } from "next/server"
import crypto from "crypto"
import { generateRAGResponse } from "@/lib/rag-service"

const LINE_CHANNEL_SECRET = process.env.LINE_CHANNEL_SECRET!
const LINE_CHANNEL_ACCESS_TOKEN = process.env.LINE_CHANNEL_ACCESS_TOKEN!

// Keyword สำหรับเรียก Bot ใน Group
const TRIGGER_KEYWORDS = ["/bot", "!ask", "/ถาม", "@bot"]

// ตรวจสอบ Signature จาก LINE
function verifySignature(body: string, signature: string): boolean {
  const hash = crypto
    .createHmac("SHA256", LINE_CHANNEL_SECRET)
    .update(body)
    .digest("base64")
  return hash === signature
}

// ส่งข้อความตอบกลับไปยัง LINE (แบบ text ธรรมดา สำหรับ error)
async function replyMessage(replyToken: string, text: string) {
  await fetch("https://api.line.me/v2/bot/message/reply", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${LINE_CHANNEL_ACCESS_TOKEN}`,
    },
    body: JSON.stringify({
      replyToken,
      messages: [
        {
          type: "text",
          text,
        },
      ],
    }),
  })
}

// ส่ง Flex Message ตอบกลับไปยัง LINE
async function replyFlexMessage(
  replyToken: string,
  answer: string,
  sources: Array<{ source: string; similarity: number }>
) {
  const flexMessage = {
    type: "flex",
    altText: answer.substring(0, 100),
    contents: {
      type: "bubble",
      header: {
        type: "box",
        layout: "vertical",
        contents: [
          {
            type: "text",
            text: "🤖 AI Assistant",
            weight: "bold",
            size: "lg",
            color: "#1a56db",
          },
        ],
      },
      body: {
        type: "box",
        layout: "vertical",
        contents: [
          {
            type: "text",
            text: answer,
            wrap: true,
            size: "sm",
          },
          ...(sources.length > 0
            ? [
                {
                  type: "separator" as const,
                  margin: "md",
                },
                {
                  type: "text" as const,
                  text: "📎 แหล่งอ้างอิง",
                  size: "xs" as const,
                  color: "#999999",
                  margin: "md",
                },
                ...sources.slice(0, 2).map((s) => ({
                  type: "text" as const,
                  text: `• ${s.source} (${Math.round(s.similarity * 100)}%)`,
                  size: "xs" as const,
                  color: "#999999",
                })),
              ]
            : []),
        ],
      },
    },
  }

  await fetch("https://api.line.me/v2/bot/message/reply", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${LINE_CHANNEL_ACCESS_TOKEN}`,
    },
    body: JSON.stringify({
      replyToken,
      messages: [flexMessage],
    }),
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const signature = request.headers.get("x-line-signature") || ""

    // 1. ตรวจสอบ Signature
    if (!verifySignature(body, signature)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 })
    }

    const data = JSON.parse(body)

    // 2. วนลูปประมวลผล Events
    for (const event of data.events) {

      // ตรวจสอบและแสดง Group ID ถ้าเป็นข้อความจาก Group (ใช้สำหรับ Debug)
      if (event.source && event.source.groupId) {
        console.log("🎯 พบ Group ID:", event.source.groupId); // ดูค่าได้ที่ Terminal
      }

      if (event.type === "message" && event.message.type === "text") {
        const userMessage = event.message.text
        const replyToken = event.replyToken
        const isGroup = event.source.type === "group" || event.source.type === "room"

        // ใน Group: ตอบเฉพาะเมื่อมี keyword
        if (isGroup) {
          const hasTrigger = TRIGGER_KEYWORDS.some((keyword) =>
            userMessage.toLowerCase().startsWith(keyword.toLowerCase())
          )

          if (!hasTrigger) continue // ข้ามข้อความนี้

          // ลบ keyword ออกจากข้อความ
          let cleanMessage = userMessage
          for (const keyword of TRIGGER_KEYWORDS) {
            cleanMessage = cleanMessage
              .replace(new RegExp(`^${keyword}\\s*`, "i"), "")
              .trim()
          }

          // สร้างคำตอบด้วย RAG
          try {
            const response = await generateRAGResponse(cleanMessage, [], 3)
            const sources = response.sources.map((s) => ({
              source: s.metadata?.source || "N/A",
              similarity: s.similarity ?? 0,
            }))
            await replyFlexMessage(replyToken, response.answer, sources)
          } catch (error) {
            await replyMessage(
              replyToken,
              "ขออภัยครับ ระบบมีปัญหาชั่วคราว กรุณาลองใหม่อีกครั้ง"
            )
          }
        } else {
          // Chat 1:1: ตอบทุกข้อความ
          try {
            const response = await generateRAGResponse(userMessage, [], 3)
            const sources = response.sources.map((s) => ({
              source: s.metadata?.source || "N/A",
              similarity: s.similarity ?? 0,
            }))
            await replyFlexMessage(replyToken, response.answer, sources)
          } catch (error) {
            await replyMessage(
              replyToken,
              "ขออภัยครับ ระบบมีปัญหาชั่วคราว กรุณาลองใหม่อีกครั้ง"
            )
          }
        }
      }
    }

    return NextResponse.json({ status: "ok" })
  } catch (error: any) {
    console.error("LINE Webhook Error:", error)
    return NextResponse.json({ error: "Internal error" }, { status: 500 })
  }
}
```

---


### Section 4: Lead Database & LINE Group Alert

#### 4.1 LINE Messaging API สำหรับส่งแจ้งเตือน

เราใช้ **LINE Messaging API (Push Message)** ที่ตั้งค่าไว้แล้วส่งข้อความแจ้งเตือนเข้ากลุ่มโดยตรง

**สิ่งที่ต้องใช้:**
- `LINE_CHANNEL_ACCESS_TOKEN` — ได้จาก LINE Developers Console (Messaging API Channel)
- `LINE_GROUP_ID` — ได้จากการดู Log ที่ Terminal เมื่อ Bot ถูกเชิญเข้ากลุ่ม (ดูจาก `console.log("🎯 พบ Group ID:", event.source.groupId)` ใน webhook route)

**💰 ค่าใช้จ่าย LINE Messaging API:**

| ประเภทข้อความ | ค่าใช้จ่าย |
|--------------|-----------|
| **Reply Message** (ตอบกลับใน Webhook) | ✅ **ฟรีไม่จำกัด** |
| **Push Message** (ส่งออกไปเอง) | นับตามโควตาของแผน |

| แผน | ข้อความบรอดแคสต์/เดือน | ราคา | ค่าข้อความเพิ่มเติม |
|-----|----------------------|------|-------------------|
| **ฟรี (Communication)** | 300 ข้อความ | ฟรี | - |
| **เบสิก (Basic)** | 15,000 ข้อความ | ฿1,280/เดือน | 0.10 บาท/ข้อความ |
| **โปร (Pro)** | 35,000 ข้อความ | ฿1,780/เดือน | 0.06 บาท/ข้อความ |

> **สำคัญ:**
> - **Reply Message** (ที่ใช้ใน LINE Bot Webhook) = **ฟรีไม่จำกัด** ไม่นับโควตา
> - **Push Message / Broadcast** (ที่ใช้ส่งแจ้งเตือน Lead เข้ากลุ่มในบทนี้) = **นับโควตา** ตามแผนที่เลือก
> - แผนฟรีได้ 300 ข้อความบรอดแคสต์/เดือน เพียงพอสำหรับการทดสอบและใช้งานเบื้องต้น
> - แผนเบสิก/โปร สามารถซื้อข้อความเพิ่มเติมได้ในราคาข้างต้น
> - ราคาอ้างอิงจาก [LINE for Business](https://lineforbusiness.com/th/service/line-oa-features/broadcast-message)

**ทดสอบส่งข้อความเข้ากลุ่ม:**
```bash
curl -X POST https://api.line.me/v2/bot/message/push \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_CHANNEL_ACCESS_TOKEN" \
  -d '{
    "to": "YOUR_GROUP_ID",
    "messages": [{ "type": "text", "text": "ทดสอบการแจ้งเตือนเข้ากลุ่ม" }]
  }'
```

> **ข้อดีของ LINE Messaging API:**
> - ✅ ใช้ Channel Access Token ตัวเดียวกับ LINE Bot ที่ตั้งไว้แล้ว
> - ✅ รองรับ Flex Message ได้ (สวยกว่า text ธรรมดา)
> - ✅ ส่งได้ทั้ง 1:1 และ Group

#### 4.2 เพิ่ม Prisma Model สำหรับ Lead และ LINE Group

เพิ่ม Model `Lead` และ `LineGroup` ใน `prisma/schema.prisma`:

```prisma
// ==========================================
// Lead Capture Table
// ==========================================
model Lead {
  id        String   @id @default(cuid())
  name      String
  email     String
  phone     String?
  company   String?
  interest  String?
  source    String   @default("website")
  status    String   @default("new")  // new, contacted, qualified, converted
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("lead")
}

// ==========================================
// LINE Group Registration Table
// ==========================================
model LineGroup {
  id        String   @id @default(cuid())
  groupId   String   @unique          // LINE Group ID (เช่น Cf224170d...)
  groupName String?                   // ชื่อกลุ่ม (ดึงจาก LINE API)
  active    Boolean  @default(true)   // true = ส่งแจ้งเตือน, false = หยุดส่ง
  joinedAt  DateTime @default(now())  // วันที่ Bot เข้ากลุ่ม
  updatedAt DateTime @updatedAt

  @@map("line_group")
}
```

จากนั้น Migrate:

```bash
npx prisma migrate dev --name add_lead
หรือ
npx prisma db push
npx prisma generate
```

#### 4.3 กำหนด Environment Variables สำหรับ n8n Webhook
เพิ่มใน `.env`:

```env
LINE_GROUP_IDS="your-group-id-1,your-group-id-2" # ใช้สำหรับส่งข้อความไปยังกลุ่ม LINE (ถ้ามีหลายกลุ่ม ให้คั่นด้วยเครื่องหมายจุลภาค)
```

#### 4.4 สร้าง line-push.ts — ส่งข้อความเข้ากลุ่ม LINE (ดึงจาก DB อัตโนมัติ)

สร้างไฟล์ `lib/line-push.ts`:

```typescript
// lib/line-push.ts
// ส่ง Push Message ไปยังกลุ่ม LINE ผ่าน LINE Messaging API
// รองรับหลายกลุ่มพร้อมกัน — ดึง Group IDs จาก Database (auto-register)
// fallback ไปใช้ ENV ถ้า DB ยังไม่มีข้อมูล

import { prisma } from "@/lib/prisma"

const LINE_CHANNEL_ACCESS_TOKEN = process.env.LINE_CHANNEL_ACCESS_TOKEN!

/**
 * ดึง Group IDs ทั้งหมดที่ active จาก Database (ตาราง line_group)
 * ถ้าใน DB ยังไม่มี → fallback ไปอ่านจาก ENV (LINE_GROUP_IDS / LINE_GROUP_ID)
 */
async function getGroupIds(): Promise<string[]> {
  try {
    // 1. ดึงจาก Database ก่อน (กลุ่มที่ active)
    const groups = await prisma.lineGroup.findMany({
      where: { active: true },
      select: { groupId: true },
    })

    if (groups.length > 0) {
      return groups.map((g) => g.groupId)
    }
  } catch (error) {
    console.warn("⚠️ ไม่สามารถดึง Group IDs จาก DB:", error)
  }

  // 2. Fallback: อ่านจาก ENV
  const ids = process.env.LINE_GROUP_IDS || process.env.LINE_GROUP_ID || ""
  return ids
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean)
}

/**
 * ส่ง Push Message ไปยัง target เดียว (userId / groupId)
 */
async function pushMessage(to: string, text: string) {
  const res = await fetch("https://api.line.me/v2/bot/message/push", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${LINE_CHANNEL_ACCESS_TOKEN}`,
    },
    body: JSON.stringify({
      to,
      messages: [{ type: "text", text }],
    }),
  })

  if (!res.ok) {
    const error = await res.text()
    console.error(`❌ LINE Push Message Error (${to}):`, res.status, error)
    throw new Error(`LINE Push Message failed: ${res.status} → ${to}`)
  }

  console.log("✅ LINE Push Message ส่งสำเร็จ →", to)
}

/**
 * ส่ง Push Message (text) ไปยังทุกกลุ่ม LINE ที่ active ใน DB
 * - ส่งพร้อมกันทุกกลุ่มด้วย Promise.allSettled
 * - Push Message นับโควตาตามแผน LINE OA
 */
export async function pushMessageToGroup(text: string) {
  if (!LINE_CHANNEL_ACCESS_TOKEN) {
    console.warn("⚠️ LINE_CHANNEL_ACCESS_TOKEN ยังไม่ได้ตั้งค่า — ข้ามการส่งแจ้งเตือน")
    return
  }

  const groupIds = await getGroupIds()
  if (groupIds.length === 0) {
    console.warn("⚠️ ไม่พบกลุ่ม LINE ที่ active — ข้ามการส่งแจ้งเตือน")
    return
  }

  const results = await Promise.allSettled(
    groupIds.map((groupId) => pushMessage(groupId, text))
  )

  const success = results.filter((r) => r.status === "fulfilled").length
  const failed = results.filter((r) => r.status === "rejected").length

  if (failed > 0) {
    console.warn(`⚠️ LINE Push: สำเร็จ ${success}/${groupIds.length} กลุ่ม (ล้มเหลว ${failed})`)
  } else {
    console.log(`✅ LINE Push: ส่งสำเร็จทั้ง ${success} กลุ่ม`)
  }
}

export async function pushMessageTo(to: string, text: string) {
  if (!LINE_CHANNEL_ACCESS_TOKEN) {
    console.warn("⚠️ LINE_CHANNEL_ACCESS_TOKEN ยังไม่ได้ตั้งค่า")
    return
  }
  await pushMessage(to, text)
}
```

> **การทำงาน:**
> 1. `getGroupIds()` ดึงจาก DB (ตาราง `line_group` ที่ `active = true`) ก่อน
> 2. ถ้า DB ยังไม่มี → fallback ไปอ่านจาก ENV (`LINE_GROUP_IDS` / `LINE_GROUP_ID`)
> 3. `pushMessageToGroup()` ส่งไปทุกกลุ่มพร้อมกัน กลุ่มใดล้มเหลวไม่กระทบกลุ่มอื่น
> 4. ไม่ต้องเพิ่ม Group ID ใน ENV ด้วยมือ — แค่เชิญ Bot เข้ากลุ่ม ระบบจะบันทึกให้อัตโนมัติ (ดูข้อ 3.4.1)

#### 4.4.1 Auto-register Group ID เมื่อ Bot เข้ากลุ่ม

**ปัญหาเดิม:** ต้อง `console.log` ดู Group ID แล้วมาใส่ใน ENV ด้วยมือ — ใช้ได้ตอน dev แต่ไม่เหมาะกับ production

**แนวทางใหม่:** เมื่อ Bot ถูกเชิญเข้ากลุ่ม LINE จะส่ง **`join` event** มาที่ Webhook → เราดัก event นี้แล้วบันทึก Group ID ลง Database อัตโนมัติ

```
เชิญ Bot เข้ากลุ่ม → LINE ส่ง join event → Webhook ดัก → บันทึกลง DB → line-push.ts ดึงจาก DB
```

แก้ไข `app/api/line/webhook/route.ts` — เพิ่ม import Prisma และ helper functions:

```typescript
import { prisma } from "@/lib/prisma"

// ดึงชื่อกลุ่มจาก LINE API
async function getGroupName(groupId: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://api.line.me/v2/bot/group/${groupId}/summary`,
      { headers: { Authorization: `Bearer ${LINE_CHANNEL_ACCESS_TOKEN}` } }
    )
    if (res.ok) {
      const data = await res.json()
      return data.groupName || null
    }
    return null
  } catch {
    return null
  }
}

// บันทึก Group ID ลง Database เมื่อ Bot ถูกเชิญเข้ากลุ่ม
async function registerGroup(groupId: string) {
  const groupName = await getGroupName(groupId)
  await prisma.lineGroup.upsert({
    where: { groupId },
    update: { active: true, groupName },
    create: { groupId, groupName, active: true },
  })
  console.log(`✅ บันทึกกลุ่ม LINE: ${groupName || groupId}`)
}

// ปิดการแจ้งเตือนกลุ่มเมื่อ Bot ถูกเตะออก
async function unregisterGroup(groupId: string) {
  await prisma.lineGroup.update({
    where: { groupId },
    data: { active: false },
  }).catch(() => {}) // ถ้ายังไม่มี record ก็ข้ามไป
  console.log(`🚫 Bot ออกจากกลุ่ม: ${groupId}`)
}
```

แก้ไข event loop ใน `POST()` — เพิ่มการจัดการ `join` / `leave` event:

```typescript
    for (const event of data.events) {

      // ===== Event: Bot เข้ากลุ่ม → บันทึก Group ID อัตโนมัติ =====
      if (event.type === "join" && event.source?.groupId) {
        await registerGroup(event.source.groupId)
        await replyMessage(
          event.replyToken,
          "สวัสดีครับ! 🤖 ผมพร้อมตอบคำถามแล้ว\n\nพิมพ์ @bot ตามด้วยคำถาม เช่น:\n@bot สินค้ามีอะไรบ้าง"
        )
        continue
      }

      // ===== Event: Bot ถูกเตะออก → ปิดการแจ้งเตือน =====
      if (event.type === "leave" && event.source?.groupId) {
        await unregisterGroup(event.source.groupId)
        continue
      }

      // ===== Event: ข้อความ =====
      if (event.type === "message" && event.message.type === "text") {
        // ...

        // Auto-register: ถ้ามีข้อความจากกลุ่มที่ยังไม่ได้บันทึก → บันทึกเลย
        if (isGroup && event.source.groupId) {
          registerGroup(event.source.groupId).catch(() => {})
        }
        // ... keyword triggers + RAG response เหมือนเดิม ...
      }
    }
```

**การทำงาน:**

| Event | การจัดการ |
|-------|----------|
| `join` | Bot ถูกเชิญเข้ากลุ่ม → `registerGroup()` บันทึกลง DB + ส่งข้อความต้อนรับ |
| `leave` | Bot ถูกเตะออก → `unregisterGroup()` ตั้ง `active = false` |
| `message` (group) | Auto-register ถ้ากลุ่มนี้ยังไม่ได้บันทึก (กรณี Bot อยู่ในกลุ่มก่อนระบบ auto-register จะถูกเพิ่ม) |

> **ข้อดี:**
> - ✅ ไม่ต้องดู console.log หา Group ID อีกต่อไป
> - ✅ ใช้งานได้ทั้ง dev และ production
> - ✅ ดึงชื่อกลุ่มจาก LINE API มาแสดงด้วย
> - ✅ Bot ถูกเตะออก → หยุดส่งแจ้งเตือนอัตโนมัติ (ไม่ลบ record เพื่อเก็บประวัติ)
> - ✅ มี API จัดการกลุ่ม (`/api/line/groups`) สำหรับ Admin ดู/เปิด/ปิดกลุ่มได้

#### 4.4.2 LINE Groups Management API

สร้าง API สำหรับ Admin จัดการกลุ่ม LINE:

**`app/api/line/groups/route.ts`** — ดึงรายการ + เพิ่มด้วยมือ:

```typescript
import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

// ดึงรายการกลุ่ม LINE ทั้งหมด
export async function GET() {
  const groups = await prisma.lineGroup.findMany({
    orderBy: { joinedAt: "desc" },
  })
  return NextResponse.json(groups)
}

// เพิ่มกลุ่มด้วยมือ (กรณี migrate จาก ENV เดิม)
export async function POST(request: NextRequest) {
  const { groupId, groupName } = await request.json()
  const group = await prisma.lineGroup.upsert({
    where: { groupId },
    update: { active: true, groupName: groupName || undefined },
    create: { groupId, groupName: groupName || null, active: true },
  })
  return NextResponse.json(group)
}
```

**`app/api/line/groups/[id]/route.ts`** — เปิด/ปิดการแจ้งเตือน + ลบ:

```typescript
// PATCH — เปิด/ปิดการแจ้งเตือน
export async function PATCH(request, { params }) {
  const { id } = await params
  const { active } = await request.json()
  const group = await prisma.lineGroup.update({
    where: { id },
    data: { active },
  })
  return NextResponse.json(group)
}

// DELETE — ลบกลุ่ม
export async function DELETE(_request, { params }) {
  const { id } = await params
  await prisma.lineGroup.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
```

> **สรุป API Endpoints สำหรับ LINE Groups:**
> | Method | Endpoint | หน้าที่ |
> |--------|----------|--------|
> | `GET` | `/api/line/groups` | ดูกลุ่มทั้งหมด |
> | `POST` | `/api/line/groups` | เพิ่มกลุ่มด้วยมือ |
> | `PATCH` | `/api/line/groups/:id` | เปิด/ปิดการแจ้งเตือน |
> | `DELETE` | `/api/line/groups/:id` | ลบกลุ่มออก |


#### 4.5 สร้าง Lead Capture API

สร้างไฟล์ `app/api/leads/route.ts`:

```typescript
import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { pushMessageToGroup } from "@/lib/line-push"

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, company, interest } = await request.json()

    // Validate
    if (!name || !email) {
      return NextResponse.json(
        { error: "กรุณากรอกชื่อและอีเมล" },
        { status: 400 }
      )
    }

    // 1. บันทึก Lead ลง PostgreSQL ผ่าน Prisma
    const lead = await prisma.lead.create({
      data: {
        name,
        email,
        phone: phone || null,
        company: company || null,
        interest: interest || null,
        source: "website",
      },
    })

    // 2. ส่งแจ้งเตือนเข้ากลุ่ม LINE ผ่าน LINE Messaging API
    await pushMessageToGroup(
      `🔔 Lead ใหม่จากเว็บไซต์!\n` +
      `👤 ชื่อ: ${name}\n` +
      `📧 อีเมล: ${email}\n` +
      `📱 โทร: ${phone || "-"}\n` +
      `🏢 บริษัท: ${company || "-"}\n` +
      `💡 สนใจ: ${interest || "-"}\n` +
      `🕐 เวลา: ${new Date().toLocaleString("th-TH")}`
    )

    // 3. ส่ง Lead ไปยัง n8n Webhook (ถ้าตั้งค่าไว้)
    // const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL
    // if (n8nWebhookUrl) {
    //   await fetch(n8nWebhookUrl, {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify({
    //       ...lead,
    //       timestamp: lead.createdAt.toISOString(),
    //     }),
    //   })
    // }

    return NextResponse.json({
      message: "ขอบคุณสำหรับความสนใจ! ทีมงานจะติดต่อกลับภายใน 24 ชั่วโมง",
      success: true,
    })
  } catch (error: any) {
    console.error("Lead API Error:", error)
    return NextResponse.json(
      { error: "เกิดข้อผิดพลาด กรุณาลองใหม่" },
      { status: 500 }
    )
  }
}

// ดึงรายการ Lead ทั้งหมด (สำหรับ Admin)
export async function GET() {
  try {
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: "desc" },
    })
    return NextResponse.json(leads)
  } catch (error: any) {
    console.error("Lead GET Error:", error)
    return NextResponse.json(
      { error: "เกิดข้อผิดพลาด" },
      { status: 500 }
    )
  }
}
```

#### 4.6 สร้าง Lead Form Component

สร้างไฟล์ `app/(landing)/LeadForm.tsx`:

```tsx
"use client"

import { useState } from "react"

export default function LeadForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    interest: "",
  })
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [message, setMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (res.ok) {
        setStatus("success")
        setMessage(data.message)
        setFormData({ name: "", email: "", phone: "", company: "", interest: "" })
      } else {
        throw new Error(data.error)
      }
    } catch (error: any) {
      setStatus("error")
      setMessage(error.message || "เกิดข้อผิดพลาด")
    }
  }

  return (
    <section id="lead" className="py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight">สนใจบริการของเรา?</h2>
            <p className="mb-12 text-muted-foreground">กรุณากรอกข้อมูลด้านล่างเพื่อให้เราติดต่อกลับ</p>
    
        <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-4 p-6 bg-white rounded-xl shadow-lg">

        <div className="grid grid-cols-2 gap-4">
            <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อ *</label>
            <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="ชื่อ-นามสกุล"
            />
            </div>
            <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">อีเมล *</label>
            <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="email@company.com"
            />
            </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
            <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">เบอร์โทร</label>
            <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="08x-xxx-xxxx"
            />
            </div>
            <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">บริษัท</label>
            <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="ชื่อบริษัท"
            />
            </div>
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">สนใจบริการ</label>
            <select
            value={formData.interest}
            onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
            className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500"
            >
            <option value="">เลือกบริการที่สนใจ</option>
            <option value="ai-chatbot">AI Chatbot สำหรับองค์กร</option>
            <option value="web-development">พัฒนาเว็บไซต์</option>
            <option value="consulting">ที่ปรึกษา IT</option>
            <option value="training">อบรมบุคลากร</option>
            </select>
        </div>

        {status === "success" && (
            <div className="bg-green-50 text-green-600 p-3 rounded-lg text-sm">{message}</div>
        )}
        {status === "error" && (
            <div className="bg-red-50 text-red-500 p-3 rounded-lg text-sm">{message}</div>
        )}

        <button
            type="submit"
            disabled={status === "loading"}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition disabled:opacity-50"
        >
            {status === "loading" ? "กำลังส่ง..." : "ส่งข้อมูล"}
        </button>
        </form>
        </div>

    </section>
  )
}
```

#### 4.7 เพิ่ม LeadForm ในหน้า Landing Page
แก้ไขไฟล์ `app/(landing)/page.tsx`:

```tsx
import LeadForm from "@/app/(landing)/LeadForm"

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <About />
      <TechStack />
      <Team />
      <Testimonial />
      <LeadForm />
      <Footer />
      <ChatButton />
    </div>
  )
}
```

#### 4.8 แก้ไข Navbar ให้มีลิงก์ไปยัง Lead Form
แก้ไขไฟล์ `app/(landing)/Navbar.tsx`:

```tsx
const navLinks = [
    { href: "/#home", label: "หน้าแรก" },
    { href: "/#features", label: "ฟีเจอร์" },
    { href: "/#about", label: "เกี่ยวกับเรา" },
    { href: "/#team", label: "ทีมงาน" },
    { href: "/#testimonial", label: "รีวิว" },
    { href: "/#lead", label: "สนใจบริการ" },
]
```

#### 4.9 ทดสอบระบบ Lead Capture
1. รันแอปพลิเคชันด้วย `npm run dev`
2. เปิดหน้า http://localhost:3000
3. เลื่อนลงไปที่ฟอร์ม "สนใจบริการของเรา?" และกรอกข้อมูลทดสอบ
4. ตรวจสอบผลลัพธ์:
   - ข้อมูล Lead ถูกบันทึกลง PostgreSQL ผ่าน Prisma
   - มีข้อความแจ้งเตือนเข้ากลุ่ม LINE ผ่าน LINE Messaging API
   - ข้อมูล Lead ถูกส่งไปยัง n8n Webhook (ถ้าตั้งค่าไว้)

#### 4.10 สร้าง Lead Status API (PATCH)

สร้าง Dynamic Route สำหรับอัปเดตสถานะ Lead — ไฟล์ `app/api/leads/[id]/route.ts`:

```typescript
import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

// อัปเดตสถานะ Lead (PATCH /api/leads/:id)
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const { status } = await request.json()

    // Validate status
    const validStatuses = ["new", "contacted", "qualified", "converted"]
    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        { error: `สถานะไม่ถูกต้อง — ต้องเป็น: ${validStatuses.join(", ")}` },
        { status: 400 }
      )
    }

    const lead = await prisma.lead.update({
      where: { id },
      data: { status },
    })

    return NextResponse.json(lead)
  } catch (error: any) {
    console.error("Lead PATCH Error:", error)
    if (error.code === "P2025") {
      return NextResponse.json(
        { error: "ไม่พบ Lead นี้" },
        { status: 404 }
      )
    }
    return NextResponse.json(
      { error: "เกิดข้อผิดพลาด กรุณาลองใหม่" },
      { status: 500 }
    )
  }
}

// ดึงข้อมูล Lead รายตัว (GET /api/leads/:id)
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const lead = await prisma.lead.findUnique({ where: { id } })

    if (!lead) {
      return NextResponse.json(
        { error: "ไม่พบ Lead นี้" },
        { status: 404 }
      )
    }

    return NextResponse.json(lead)
  } catch (error: any) {
    console.error("Lead GET Error:", error)
    return NextResponse.json(
      { error: "เกิดข้อผิดพลาด" },
      { status: 500 }
    )
  }
}
```

> **API Endpoints ทั้งหมดสำหรับ Lead:**
> | Method | Endpoint | หน้าที่ |
> |--------|----------|--------|
> | `POST` | `/api/leads` | สร้าง Lead ใหม่ + ส่งแจ้งเตือน LINE |
> | `GET` | `/api/leads` | ดึง Lead ทั้งหมด (Admin) |
> | `GET` | `/api/leads/:id` | ดึง Lead รายตัว |
> | `PATCH` | `/api/leads/:id` | อัปเดตสถานะ Lead |

#### 4.11 สร้างหน้า Lead Management

สร้าง Page Route — ไฟล์ `app/(main)/management/lead/page.tsx`:

```tsx
import { Metadata } from "next"
import LeadContent from "@/app/(main)/management/lead/LeadContent"

export const metadata: Metadata = {
    title: "Leads",
    description: "จัดการ Lead ที่เข้ามาจากเว็บไซต์และช่องทางต่าง ๆ",
    keywords: ["Leads", "ลีด", "AI Native App", "Lead Management"],
}

export default function LeadPage() {
  return <LeadContent />
}
```

สร้าง Client Component — ไฟล์ `app/(main)/management/lead/LeadContent.tsx`:

```tsx
"use client"

import { useEffect, useState } from "react"
import {
  Search, Users, UserPlus, UserCheck, Star,
  Mail, Phone, Building2, Sparkles, Clock,
  ChevronDown, RefreshCw, Eye, X,
} from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

interface Lead {
  id: string
  name: string
  email: string
  phone: string | null
  company: string | null
  interest: string | null
  source: string
  status: string
  createdAt: string
  updatedAt: string
}

const statusConfig: Record<string, { label: string; color: string; bg: string; dotColor: string }> = {
  new:       { label: "ใหม่",          color: "text-blue-700 dark:text-blue-300",    bg: "bg-blue-50 dark:bg-blue-900/30",    dotColor: "bg-blue-500" },
  contacted: { label: "ติดต่อแล้ว",    color: "text-yellow-700 dark:text-yellow-300", bg: "bg-yellow-50 dark:bg-yellow-900/30", dotColor: "bg-yellow-500" },
  qualified: { label: "มีศักยภาพ",    color: "text-emerald-700 dark:text-emerald-300", bg: "bg-emerald-50 dark:bg-emerald-900/30", dotColor: "bg-emerald-500" },
  converted: { label: "เป็นลูกค้าแล้ว", color: "text-purple-700 dark:text-purple-300", bg: "bg-purple-50 dark:bg-purple-900/30", dotColor: "bg-purple-500" },
}

export default function LeadContent() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)

  // Fetch leads จาก API
  const fetchLeads = async () => {
    setLoading(true)
    const res = await fetch("/api/leads")
    if (res.ok) setLeads(await res.json())
    setLoading(false)
  }

  useEffect(() => { fetchLeads() }, [])

  // อัปเดตสถานะ Lead ผ่าน PATCH API
  const updateStatus = async (leadId: string, newStatus: string) => {
    const res = await fetch(`/api/leads/${leadId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    })
    if (res.ok) {
      setLeads((prev) =>
        prev.map((l) => (l.id === leadId ? { ...l, status: newStatus } : l))
      )
    }
  }

  // Filter & Search
  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (lead.company || "").toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = filterStatus === "all" || lead.status === filterStatus
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Leads</h2>
          <p className="text-muted-foreground mt-1">
            จัดการ Lead ที่เข้ามาจากเว็บไซต์และช่องทางต่าง ๆ
          </p>
        </div>
        <button onClick={fetchLeads} className="...">
          <RefreshCw className="h-4 w-4" /> รีเฟรช
        </button>
      </div>

      {/* Stats Cards — Lead ทั้งหมด, ใหม่, ติดต่อแล้ว, เป็นลูกค้าแล้ว */}
      {/* Search + Filter Buttons (ทั้งหมด / ใหม่ / ติดต่อแล้ว / มีศักยภาพ / เป็นลูกค้าแล้ว) */}
      {/* Table — ชื่อ/อีเมล, บริษัท, สนใจ, สถานะ (dropdown), เวลา, ปุ่มดู */}
      {/* Modal — รายละเอียด Lead + เปลี่ยนสถานะ + ปุ่มส่งอีเมล */}
    </div>
  )
}
```

> **หมายเหตุ:** โค้ดด้านบนเป็น **โครงสร้างหลัก** ของ component — ดูโค้ดเต็มได้ที่ไฟล์ `app/(main)/management/lead/LeadContent.tsx`

**ฟีเจอร์ของหน้า Lead Management:**
| ฟีเจอร์ | รายละเอียด |
|---------|------------|
| **Stats Overview** | แสดงจำนวน Lead แยกตามสถานะ (ใหม่ / ติดต่อแล้ว / มีศักยภาพ / เป็นลูกค้าแล้ว) |
| **ค้นหา** | ค้นหาด้วยชื่อ, อีเมล, บริษัท, เบอร์โทร |
| **กรองสถานะ** | กรอง Lead ตามสถานะ |
| **เปลี่ยนสถานะ** | เปลี่ยนสถานะได้ตรงจากตารางผ่าน dropdown (เรียก PATCH API) |
| **Modal รายละเอียด** | กดปุ่ม "ดู" เห็นข้อมูลครบ + ปุ่มส่งอีเมล |
| **Dark Mode** | รองรับ Dark Mode |

#### 4.12 เพิ่มเมนู Leads ใน Sidebar

แก้ไขไฟล์ `app/(main)/_components/sidebar/sidebar-data.ts` — เพิ่ม `UserCheck` icon และเมนู Leads ใต้ Teams:

```typescript
import {
    LayoutDashboard,
    FileText,
    Users,
    Settings,
    MessageCircle,
    HelpCircle,
    UserCheck,       // เพิ่ม icon สำหรับ Leads
    type LucideIcon,
} from "lucide-react"

// ... interface เดิม ...

export const sidebarData: NavSectionType[] = [
    // ... Dashboard, AI & Data ...
    {
        title: "Management",
        items: [
            { title: "Projects", href: "/management/projects", icon: FileText },
            { title: "Teams", href: "/management/teams", icon: Users },
            { title: "Leads", href: "/management/lead", icon: UserCheck },  // เพิ่ม
        ],
        allowedRoles: ["admin", "manager"],
    },
    // ... Admin ...
]
```

> **หมายเหตุ:** เมนู Leads จะแสดงเฉพาะผู้ใช้ที่มี role เป็น `admin` หรือ `manager` เท่านั้น (`allowedRoles`)

#### 4.13 ทดสอบหน้า Lead Management

1. รันแอปพลิเคชัน `npm run dev`
2. เข้าสู่ระบบด้วย Admin หรือ Manager
3. ไปที่เมนู **Management → Leads**
4. ทดสอบ:
   - ดู Lead ที่เข้ามาจากฟอร์ม Landing Page
   - ค้นหา Lead ด้วยชื่อ/อีเมล/บริษัท
   - กรอง Lead ตามสถานะ
   - เปลี่ยนสถานะ Lead (ใหม่ → ติดต่อแล้ว → มีศักยภาพ → เป็นลูกค้าแล้ว)
   - กด "ดู" เพื่อดูรายละเอียดและส่งอีเมลติดต่อ

#### 4.14 สร้างหน้า Admin จัดการกลุ่ม LINE

สร้าง Page Route — ไฟล์ `app/(main)/admin/line-groups/page.tsx`:

```tsx
import LineGroupsContent from "@/app/(main)/admin/line-groups/LineGroupsContent"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "LINE Groups",
    description: "จัดการกลุ่ม LINE ที่ Bot เข้าร่วม — เปิด/ปิดการแจ้งเตือน",
}

export default async function LineGroupsPage() {
    const session = await auth.api.getSession({
        headers: await headers(),
    })

    if (!session) {
        redirect("/dashboard")
    }

    // ตรวจสอบว่าเป็น Admin เท่านั้นที่เข้าถึงได้
    const userRoles = (session.user.role ?? "user").split(",").map((r: string) => r.trim())
    if (!userRoles.includes("admin")) {
        redirect("/dashboard")
    }

    return <LineGroupsContent />
}
```

สร้าง Client Component — ไฟล์ `app/(main)/admin/line-groups/LineGroupsContent.tsx`:

```tsx
"use client"

import { useEffect, useState } from "react"
import {
  Users, MessageCircle, RefreshCw, Power, PowerOff,
  Plus, X, CheckCircle, XCircle, Clock,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface LineGroup {
  id: string
  groupId: string
  groupName: string | null
  active: boolean
  joinedAt: string
  updatedAt: string
}

export default function LineGroupsContent() {
  const [groups, setGroups] = useState<LineGroup[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)

  // Fetch groups จาก API
  const fetchGroups = async () => {
    const res = await fetch("/api/line/groups")
    if (res.ok) setGroups(await res.json())
  }

  // Toggle active (เปิด/ปิดแจ้งเตือน)
  const toggleActive = async (group: LineGroup) => {
    const res = await fetch(`/api/line/groups/${group.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !group.active }),
    })
    if (res.ok) {
      setGroups((prev) =>
        prev.map((g) => g.id === group.id ? { ...g, active: !g.active } : g)
      )
    }
  }

  // เพิ่มกลุ่มด้วยมือ
  const addGroup = async (groupId: string, groupName: string | null) => {
    const res = await fetch("/api/line/groups", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ groupId, groupName }),
    })
    if (res.ok) fetchGroups()
  }

  // Stats
  const activeCount = groups.filter((g) => g.active).length
  const inactiveCount = groups.filter((g) => !g.active).length

  return (
    <div className="space-y-6">
      {/* Stats Cards: กลุ่มทั้งหมด / เปิดแจ้งเตือน / ปิดแจ้งเตือน */}
      {/* Group Cards: ชื่อกลุ่ม, Group ID, สถานะ, วันที่เข้าร่วม, ปุ่มเปิด/ปิดแจ้งเตือน */}
      {/* Info Box: วิธีเพิ่มกลุ่มอัตโนมัติ */}
      {/* Add Group Modal: เพิ่ม Group ID ด้วยมือ */}
    </div>
  )
}
```

> **หมายเหตุ:** โค้ดด้านบนเป็น **โครงสร้างหลัก** ของ component — ดูโค้ดเต็มได้ที่ไฟล์ `app/(main)/admin/line-groups/LineGroupsContent.tsx`

**ฟีเจอร์ของหน้า LINE Groups Management:**
| ฟีเจอร์ | รายละเอียด |
|---------|------------|
| **Stats Overview** | แสดงจำนวนกลุ่มทั้งหมด / เปิดแจ้งเตือน / ปิดแจ้งเตือน |
| **Group Cards** | แสดงชื่อกลุ่ม, Group ID, สถานะ (เปิด/ปิด), วันที่เข้าร่วม |
| **Toggle แจ้งเตือน** | เปิด/ปิดการส่ง Push Message ไปยังกลุ่มนั้น |
| **เพิ่มกลุ่มด้วยมือ** | กรอก Group ID + ชื่อกลุ่ม (สำหรับ migrate จาก ENV เดิม) |
| **Info Box** | คำแนะนำวิธีเพิ่มกลุ่มอัตโนมัติ (เชิญ Bot เข้ากลุ่ม) |
| **Dark Mode** | รองรับ Dark Mode |

> **Design Decision:** ไม่มีปุ่มลบกลุ่ม — ใช้ Soft Deactivate แทน (ปิดแจ้งเตือน) เพื่อเก็บประวัติว่า Bot เคยอยู่กลุ่มไหนบ้าง ถ้า Bot ถูกเตะออกจากกลุ่ม ระบบจะตั้ง `active = false` อัตโนมัติ

#### 4.15 เพิ่มเมนู LINE Groups ใน Sidebar

แก้ไขไฟล์ `app/(main)/_components/sidebar/sidebar-data.ts` — เพิ่ม `MessagesSquare` icon และเมนู LINE Groups ใต้ Knowledge ในหมวด Admin:

```typescript
import {
    LayoutDashboard,
    FileText,
    Users,
    Settings,
    MessageCircle,
    MessagesSquare,   // เพิ่ม icon สำหรับ LINE Groups
    HelpCircle,
    UserCheck,
    type LucideIcon,
} from "lucide-react"

// ... interface เดิม ...

export const sidebarData: NavSectionType[] = [
    // ... Dashboard, AI & Data, Management ...
    {
        title: "Admin",
        items: [
            { title: "Users", href: "/admin/users", icon: Users },
            { title: "Knowledge", href: "/admin/knowledge", icon: FileText },
            { title: "LINE Groups", href: "/admin/line-groups", icon: MessagesSquare },
            { title: "Settings", href: "/admin/settings", icon: Settings },
        ],
        allowedRoles: ["admin"],
    },
]
```

> **หมายเหตุ:** เมนู LINE Groups จะแสดงเฉพาะผู้ใช้ที่มี role เป็น `admin` เท่านั้น (`allowedRoles: ["admin"]`)

#### 4.16 ทดสอบหน้า LINE Groups Management

1. รันแอปพลิเคชัน `npm run dev`
2. เข้าสู่ระบบด้วย Admin
3. ไปที่เมนู **Admin → LINE Groups**
4. ทดสอบ:
   - ดูรายการกลุ่ม LINE ที่ Bot เข้าร่วม (บันทึกอัตโนมัติเมื่อเชิญ Bot เข้ากลุ่ม)
   - ปิดแจ้งเตือนกลุ่มที่ไม่ต้องการรับ Lead notification
   - เปิดแจ้งเตือนกลับ
   - เพิ่มกลุ่มด้วยมือ (กรอก Group ID + ชื่อกลุ่ม)
   - ตรวจสอบว่า Stats อัปเดตตามสถานะกลุ่ม


### สรุป Day 8: ระบบ Lead Capture + LINE Groups Management

ในวันนี้เราได้เรียนรู้:

| หัวข้อ | รายละเอียด |
|--------|------------|
| **ระบบ Lead Capture** | สร้าง API สำหรับรับข้อมูล Lead จากฟอร์มบนเว็บไซต์ → บันทึกลง PostgreSQL ผ่าน Prisma → ส่งแจ้งเตือนเข้ากลุ่ม LINE ผ่าน LINE Messaging API → ส่งข้อมูลไปยัง n8n Webhook (ถ้าตั้งค่าไว้) |
| **หน้า Lead Management** | สร้างหน้าใน Dashboard สำหรับดูและจัดการ Lead ทั้งหมด — ค้นหา, กรอง, เปลี่ยนสถานะ, ดูรายละเอียด |
| **ระบบจัดการกลุ่ม LINE** | Bot จะบันทึก Group ID อัตโนมัติเมื่อถูกเชิญเข้ากลุ่ม → สร้าง API และหน้าใน Dashboard สำหรับดูและจัดการกลุ่ม LINE ที่ Bot เข้าร่วม — เปิด/ปิดการแจ้งเตือน, เพิ่มกลุ่มด้วยมือ |
| **การออกแบบ API** | ใช้ RESTful API สำหรับ Lead และ LINE Groups — มีการจัดการข้อผิดพลาดและการตรวจสอบสิทธิ์อย่างเหมาะสม |
| **การออกแบบ UI** | ใช้ Tailwind CSS และ Lucide Icons ออกแบบหน้า Lead Management และ LINE Groups Management ให้ใช้งานง่ายและสวยงาม รองรับ Dark Mode |
| **การทดสอบ** | ทดสอบระบบ Lead Capture โดยกรอกฟอร์มบนหน้า Landing Page → ตรวจสอบข้อมูลใน Dashboard และกลุ่ม LINE → ทดสอบการจัดการ Lead และกลุ่ม LINE ในหน้า Admin |

**ไฟล์สำคัญที่สร้างในวันนี้:**
| ไฟล์ | รายละเอียด |
|------|------------|
| `app/api/leads/route.ts` | API สำหรับสร้าง Lead ใหม่และดึง Lead ทั้งหมด |
| `app/api/leads/[id]/route.ts` | API สำหรับอัปเดตสถานะ Lead และดึง Lead รายตัว |
| `app/api/line/groups/route.ts` | API สำหรับดูและเพิ่มกลุ่ม LINE |
| `app/api/line/groups/[id]/route.ts` | API สำหรับเปิด/ปิดการแจ้งเตือนและลบกลุ่ม LINE |
| `app/(landing)/LeadForm.tsx` | Component ฟอร์มสำหรับกรอกข้อมูล Lead บนหน้า Landing Page |
| `app/(main)/management/lead/page.tsx` | หน้า Lead Management ใน Dashboard |
| `app/(main)/management/lead/LeadContent.tsx` | Component สำหรับแสดงและจัดการ Lead ในหน้า Lead Management |
| `app/(main)/admin/line-groups/page.tsx` | หน้า LINE Groups Management ใน Admin Dashboard |
| `app/(main)/admin/line-groups/LineGroupsContent.tsx` | Component สำหรับแสดงและจัดการกลุ่ม LINE ในหน้า LINE Groups Management |
| `app/(main)/_components/sidebar/sidebar-data.ts` | เพิ่มเมนู Leads และ LINE Groups ใน Sidebar |
## Next.js 16: AI-Native Developer Masterclass - Day 9

1. [Section 1: n8n Lead Alert Automation](#section-1-n8n-lead-alert-automation)
    - แนะนำ n8n Workflow Automation
    - Webhook สำหรับส่งข้อมูลไปยัง n8n

2. [Section 2: Containerization ด้วย Podman](#section-2-containerization-ด้วย-podman)
    - ภาพรวม Architecture ของแอปพลิเคชัน
    - ทำไมต้อง Podman? (vs Docker)
    - การเขียน Dockerfile สำหรับ Next.js
    - Multi-Stage Build

3. [Section 3: Production Deployment](#section-3-production-deployment)
    - Docker Compose สำหรับ Single Container (ใช้ Neon Cloud)
    - Environment Variables ในระบบ Production
    - การทดสอบแอปพลิเคชันใน Container

4. [Section 4: Final Workshop & Best Practices](#section-4-final-workshop--best-practices)
    - รวม Checklist สำหรับ Production
    - Security Best Practices
    - Performance Optimization
    - Workshop: Deploy ระบบทั้งหมด

---

### Section 1: n8n Lead Alert Automation

#### 1.1 n8n คืออะไร?

**n8n** (pronounce: "n-eight-n") เป็น Workflow Automation Tool แบบ Open Source ที่ช่วยเชื่อมต่อแอปพลิเคชันและบริการต่างๆ เข้าด้วยกัน คล้ายกับ Zapier แต่สามารถ Self-host ได้

**ข้อดีของ n8n:**
- 🎯 แบบ Visual — ลาก-วาง สร้าง workflow ง่ายๆ
- 🔒 Self-hosted — ข้อมูลอยู่ในเครื่องเรา
- 💰 ฟรี — Open Source
- 🔌 400+ Integrations — เชื่อมต่อได้เกือบทุก service

#### 1.2 สมัครใช้งานบน n8n.cloud (n8n.io)

1. ไปที่ [n8n.io](https://n8n.io/) และสมัครบัญชี
2. สร้าง Workflow ใหม่ และเลือก Trigger เป็น Webhook

#### 1.3 ตั้งค่า n8n Workflow

**Workflow: Lead Alert**

1. **Webhook Node** — รับข้อมูล Lead จาก API
   - Method: POST
   - URL: จะได้จาก n8n (เช่น `http://localhost:5678/webhook/lead-alert`)

2. **IF Node** — ตรวจสอบข้อมูล
   - เงื่อนไข: `email` ไม่ว่าง

3. **HTTP Request Node** — ส่งข้อความเข้ากลุ่ม LINE ผ่าน LINE Messaging API
   - URL: `https://api.line.me/v2/bot/message/push`
   - Method: POST
   - Headers: `Authorization: Bearer YOUR_LINE_CHANNEL_ACCESS_TOKEN`, `Content-Type: application/json`
   - Body:
     ```json
     {
       "to": "YOUR_GROUP_ID",
       "messages": [{ "type": "text", "text": "🔔 Lead ใหม่! ชื่อ: {{$json.name}} อีเมล: {{$json.email}}" }]
     }
     ```

> **หมายเหตุ:** ข้อมูล Lead ถูกบันทึกลง PostgreSQL ผ่าน Prisma แล้วใน API route โดยตรง — n8n ทำหน้าที่จัดการ Notification pipeline เพิ่มเติมเท่านั้น

เพิ่มใน `.env`:
```env
N8N_WEBHOOK_URL="http://localhost:5678/webhook/lead-alert" # URL ของ n8n Webhook ที่สร้างไว้
```
---

#### 2.3 ทำไมต้อง Podman?

| คุณสมบัติ | Podman | Docker |
|---------|--------|--------|
| **Daemon** | ❌ ไม่ต้องมี (Daemonless) | ✅ ต้องรัน daemon |
| **Rootless** | ✅ รันได้โดยไม่ต้อง root | ⚠️ ต้อง root (default) |
| **Security** | 🛡️ ปลอดภัยกว่า | ⚠️ daemon รันเป็น root |
| **Docker Compatible** | ✅ ใช้ Dockerfile เดิมได้ | - |
| **Pod Support** | ✅ รองรับ Kubernetes Pod | ❌ |
| **ราคา** | ฟรี 100% | มี Desktop License |
| **องค์กร** | แนะนำ (RHEL, CentOS) | ทั่วไป |

> **สรุป:** Podman เป็นทางเลือกที่ปลอดภัยกว่า Docker เพราะ **ไม่ต้องรัน daemon เป็น root** ซึ่งเหมาะกับองค์กรที่เน้น Security

#### 2.4 คำสั่ง Podman พื้นฐาน

```bash
# ดึง image
podman pull docker.io/node:20-alpine

# สร้าง container
podman build -t my-app .

# รัน container
podman run -d -p 3000:3000 my-app

# ดู containers ที่รันอยู่
podman ps

# ดู logs
podman logs <container-id>

# หยุด container
podman stop <container-id>

# ลบ container
podman rm <container-id>
```

#### 2.5 เขียน Dockerfile สำหรับ Next.js

สร้างไฟล์ `Dockerfile` (ใช้ได้ทั้ง Docker Desktop และ Podman):

```dockerfile
# =============================================
# Stage 1: Base — shared Alpine + pnpm
# =============================================
FROM docker.io/node:22-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable pnpm && \
    apk add --no-cache libc6-compat

# =============================================
# Stage 2: Dependencies — install once, cleanly
# =============================================
FROM base AS deps
WORKDIR /app

COPY package.json pnpm-lock.yaml ./
COPY prisma ./prisma

# 1. ติดตั้งแบบไม่รัน scripts ก่อน
RUN pnpm install --frozen-lockfile --ignore-scripts

# 2. Approve เฉพาะ package ที่ต้องรัน build scripts
RUN pnpm approve-builds @prisma/engines prisma sharp unrs-resolver

# 3. Rebuild เพื่อรัน scripts ของตัวที่ถูก approve แล้ว
RUN pnpm rebuild

# =============================================
# Stage 3: Build — compile Next.js
# =============================================
FROM base AS builder
WORKDIR /app

# 1) Copy dependencies และ package.json (จำเป็นสำหรับ prisma)
COPY --from=deps /app/node_modules ./node_modules
COPY package.json ./

# 2) Copy prisma schema แล้ว generate client
COPY prisma ./prisma
RUN pnpm prisma generate

# 3) ตั้ง build-time env ก่อน copy source
ARG NEXT_PUBLIC_BETTER_AUTH_URL
ENV NEXT_PUBLIC_BETTER_AUTH_URL=$NEXT_PUBLIC_BETTER_AUTH_URL

# BETTER_AUTH_SECRET ไม่ควร bake ใน image
ENV BETTER_AUTH_SECRET="build-time-placeholder"
ENV BETTER_AUTH_URL=$NEXT_PUBLIC_BETTER_AUTH_URL

ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production
ENV STANDALONE_BUILD=true

# 4) Copy source code
COPY . .

# 5) Build Next.js
RUN pnpm build

# =============================================
# Stage 4: Runner — minimal production image
# =============================================
FROM docker.io/node:22-alpine AS runner
WORKDIR /app

RUN apk add --no-cache libc6-compat openssl && \
    addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# ติดตั้ง Prisma CLI สำหรับรัน sync schema ใน production
RUN npm install -g prisma@7.5.0

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Standalone output: เฉพาะไฟล์ที่จำเป็น
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Prisma: copy schema + custom generated client
COPY --from=builder --chown=nextjs:nodejs /app/prisma ./prisma
COPY --from=builder --chown=nextjs:nodejs /app/app/generated/prisma ./app/generated/prisma

# Copy entrypoint (Ensure LF line endings)
COPY --chown=nextjs:nodejs entrypoint.sh ./entrypoint.sh
RUN chmod +x ./entrypoint.sh

USER nextjs
EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

ENTRYPOINT ["/bin/sh", "/app/entrypoint.sh"]
```

#### 2.5.1 สร้าง entrypoint.sh

สร้างไฟล์ `entrypoint.sh` สำหรับรัน Prisma db push ก่อน start server:

```bash
#!/bin/sh
set -e

echo "==> [1/3] Checking environment..."
if [ -z "$DATABASE_URL" ]; then
  echo "ERROR: DATABASE_URL is not set."
  exit 1
fi

echo "==> [2/3] Syncing database schema..."
# รันการ sync schema
prisma db push --url "$DATABASE_URL"

echo "==> [3/3] Starting AI Native App..."
exec node server.js

```

#### 2.6 อัปเดต next.config.ts สำหรับ Standalone Build

เพิ่ม `output: "standalone"` ใน `next.config.ts`:

```typescript
// next.config.ts
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // ถ้าตัวแปร STANDALONE_BUILD เป็น 'true' ให้เปิด standalone
  // ถ้าไม่ใช่ (เช่นรันบนเครื่อง Local) ก็ไม่ต้องใส่ค่า output (เป็น undefined ไป)
  output: process.env.STANDALONE_BUILD === 'true' ? 'standalone' : undefined,
  serverExternalPackages: ["pdf-parse", "pdfjs-dist"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "profile.line-scdn.net",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "graph.facebook.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
}

export default nextConfig
```

อนุญาติ CORS สำหรับทุก origin ชั่วคราว (ปรับให้จำกัดใน production):
แก้ไข `lib/auth.ts`:

```typescript
export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    trustedOrigins: [
        "https://your.domain.com",
        "http://localhost:3000",
        "http://localhost:8810"
    ],
})
```


#### 2.7 สร้าง .dockerignore

สร้างไฟล์ `.dockerignore` เพื่อลดขนาด build context (ใช้ได้ทั้ง Docker และ Podman):

```
# Dependencies (install fresh in container)
node_modules
npm-debug.log*

# Build output
.next
out
build
dist

# Version control
.git
.gitignore

# Environment files — ส่งผ่าน docker-compose env_file เท่านั้น
.env
.env.*
!.env.example

# IDE / Editor
.vscode
.idea
*.swp
*.swo
.DS_Store
Thumbs.db

# Test & coverage
coverage
__tests__
*.test.ts
*.spec.ts
cypress
playwright

# SQLite / local DB
*.db
*.db-journal

# TypeScript build info
*.tsbuildinfo

# Documentation
*.md

# Misc
.vercel
.prettierrc
.eslintcache
.claude
example

# Docker files (ไม่ต้อง copy เข้า container)
.dockerignore
Dockerfile
Containerfile
docker-compose*.yml
podman-compose*.yml

# Backup DB (ใหญ่มาก ไม่ต้องส่งเข้า build context)
backupdb/
```

---

### Section 3: Production Deployment

#### 3.1 Docker Compose สำหรับ Single Container (ใช้ Neon Cloud)

เนื่องจากโปรเจ็กต์ใช้ **Neon PostgreSQL** บน cloud เป็น database หลัก จึงไม่จำเป็นต้องรัน postgres container บนเครื่อง — deploy เฉพาะ **Next.js app** เพียง container เดียว แล้วชี้ `DATABASE_URL` ไปยัง Neon โดยตรง

สร้างไฟล์ `docker-compose.yml`:

> **หมายเหตุ:** ไฟล์ `docker-compose.yml` และ `Dockerfile` ใช้ได้ทั้ง Docker Desktop และ Podman ไม่ต้องแก้ไขอะไร

```yaml
networks:
  app-network:
    driver: bridge

services:
  app:
    build:
      context: .
      dockerfile: Dockerfile
      args:
        # บังคับใช้ port 8810 สำหรับ production build ใน docker
        - NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:8810
    image: ghcr.io/${GITHUB_ACTOR:-iamsamitdev}/ai-native-app:latest
    container_name: ai-native-app
    ports:
      - "8810:3000"
    env_file:
      - .env.production
    networks:
      - app-network
    restart: unless-stopped
```

> **จุดสำคัญ:**
> - ไม่มี postgres container — ใช้ **Neon PostgreSQL** (พร้อม pgvector) บน cloud แทน
> - `DATABASE_URL` ใน `.env.production` ชี้ตรงไปยัง Neon endpoint
> - `entrypoint.sh` จะรัน `prisma db push` เพื่อ sync schema กับ Neon ก่อน start server
> - ไม่มี volume ที่ต้องจัดการ — ข้อมูลทั้งหมดอยู่บน Neon

**รัน Docker/Podman Compose:**
```bash
# รันด้วย Docker Desktop
docker compose up -d

# หรือรันด้วย Podman
podman compose up -d

# ดู logs ทั้งหมด
docker compose logs -f

# ดู logs เฉพาะ app
docker compose logs -f app

# หยุดทั้งหมด
docker compose down
```

#### 3.2 Environment Variables สำหรับ Production

สร้างไฟล์ `.env.production` (หรือ copy จาก `.env.example`):

```env
# ===========================================
# AI Native App - Production Environment
# ===========================================

# Database (Neon PostgreSQL — จะถูก override เมื่อใช้ Compose)
DATABASE_URL="postgresql://user:password@your-neon-host/dbname?sslmode=require&connection_limit=1"

# Better Auth
BETTER_AUTH_SECRET="production-secret-key-at-least-32-chars"
BETTER_AUTH_URL="https://your-domain.com"
NEXT_PUBLIC_BETTER_AUTH_URL="https://your-domain.com"

# OpenAI
OPENAI_API_KEY="sk-your-production-key"
OPENAI_EMBEDDING_MODEL="text-embedding-3-small"

# Google OAuth
GOOGLE_CLIENT_ID="production-google-client-id"
GOOGLE_CLIENT_SECRET="production-google-client-secret"

# GitHub OAuth
GITHUB_CLIENT_ID="production-github-client-id"
GITHUB_CLIENT_SECRET="production-github-client-secret"

# LINE Login
LINE_CLIENT_ID="production-line-channel-id"
LINE_CLIENT_SECRET="production-line-channel-secret"

# Facebook Login
FACEBOOK_CLIENT_ID="production-facebook-client-id"
FACEBOOK_CLIENT_SECRET="production-facebook-client-secret"

# Admin Email
ADMIN_EMAIL="admin@example.com"

# Gmail SMTP
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=465
GMAIL_USER="your-email@gmail.com"
GMAIL_APP_PASSWORD="production-gmail-app-password"

# LINE Messaging API
LINE_CHANNEL_ACCESS_TOKEN="production-line-access-token"
LINE_CHANNEL_SECRET="production-line-channel-secret"

# LINE Group IDs (comma separated for multiple groups)
LINE_GROUP_IDS="your_line_group_id_1,your_line_group_id_2"

# n8n Webhook (ใช้ n8n.io cloud)
N8N_WEBHOOK_URL="https://your-n8n-instance.app.n8n.cloud/webhook/lead-alert"
```

> ⚠️ **สำคัญ:** อย่า commit ไฟล์ `.env.production` ลง Git! เพิ่มในไฟล์ `.gitignore`
>
> **หมายเหตุ:** `DATABASE_URL` ในไฟล์นี้ชี้ตรงไปยัง Neon PostgreSQL cloud ทั้งใน container และ standalone mode — ไม่มีการ override ใดๆ

#### 3.3 Production Checklist

**ก่อน Deploy:**
```bash
# 1. ตรวจสอบ build สำเร็จ
npm run build

# 2. ตรวจสอบ TypeScript errors
npx tsc --noEmit

# 3. ตรวจสอบ ESLint
npm run lint

# 4. ตรวจสอบ Prisma Schema
npx prisma validate

# 5. Push Database Schema (ถ้ามีการเปลี่ยนแปลง)
npx prisma db push
```

---

### Section 4: Final Workshop & Best Practices

#### 4.1 Security Best Practices

| ด้าน | Best Practice |
|------|--------------|
| **API Keys** | เก็บใน Environment Variables เท่านั้น อย่าเขียนใน Code |
| **Database** | ใช้ `connection_limit=1` สำหรับ Serverless |
| **Auth** | ใช้ `BETTER_AUTH_SECRET` ที่ซับซ้อนอย่างน้อย 32 ตัวอักษร |
| **RBAC** | ตรวจสอบสิทธิ์ทั้ง Server-side และ API Route |
| **Container** | ใช้ non-root user ใน Container (Podman ทำให้อัตโนมัติ) |
| **CORS** | กำหนด allowed origins สำหรับ Production |
| **Rate Limit** | จำกัดจำนวน requests ต่อ IP/User |
| **Input Validation** | ตรวจสอบ input ทุก API endpoint |

#### 4.2 Performance Optimization

```typescript
// next.config.ts — Performance Settings
const nextConfig: NextConfig = {
  output: "standalone",

  // Image Optimization
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },

  // Headers for Caching
  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store" },
        ],
      },
      {
        source: "/:all*(svg|jpg|png|webp)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ]
  },
}
```

#### 4.3 Monitoring & Logging

```typescript
// lib/logger.ts
export function log(level: "info" | "warn" | "error", message: string, data?: any) {
  const timestamp = new Date().toISOString()
  const logEntry = {
    timestamp,
    level,
    message,
    ...(data && { data }),
  }

  if (level === "error") {
    console.error(JSON.stringify(logEntry))
  } else if (level === "warn") {
    console.warn(JSON.stringify(logEntry))
  } else {
    console.log(JSON.stringify(logEntry))
  }
}
```

#### 4.4 Workshop สุดท้าย: Deploy ระบบทั้งหมด

**ขั้นตอนการ Deploy:**

```bash
# 1. Build Container Image
docker build \
  --build-arg NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:8810 \
  -t ai-native-app:latest .

# 2. Start App Container (ชี้ไป Neon PostgreSQL โดยตรง)
docker compose up -d

# 3. ตรวจสอบ Container ที่รันอยู่
docker ps

# 4. ตรวจสอบ Logs
docker compose logs -f app   # ดู Next.js + Prisma db push logs

# 5. ทดสอบระบบ
# - เปิด http://localhost:8810 → ทดสอบ Login/Register
# - ทดสอบ Chat → ถามคำถามจากเอกสาร
# - ทดสอบ LINE Bot → ส่งข้อความผ่าน LINE
# - ทดสอบ Lead Form → กรอกฟอร์ม → ตรวจสอบแจ้งเตือนในกลุ่ม LINE
# - ตรวจสอบ n8n Workflow บน https://your-n8n-instance.app.n8n.cloud

# 6. ตรวจสอบ Resource Usage
docker stats
```

> **หมายเหตุ:** สามารถแทนที่ `docker` ด้วย `podman` ได้ทุกคำสั่ง

#### 4.5 การ Scale ระบบ

```bash
# ดู resource usage
docker stats

# เพิ่ม replicas (manual — ใช้ Neon database)
docker run -d --name app-2 -p 7301:3000 --env-file .env.production ai-native-app
docker run -d --name app-3 -p 7302:3000 --env-file .env.production ai-native-app

# ใช้ load balancer (เช่น nginx หรือ caddy) ด้านหน้า
```

---

### 🎉 สรุปหลักสูตรทั้ง 9 วัน

| วัน | หัวข้อ | สิ่งที่ได้ |
|-----|--------|----------|
| **Day 1** | Auth & Architecture | ระบบ Authentication ครบวงจร (Better Auth, Social Login, RBAC, MFA) |
| **Day 2** | Vector Database | ฐานความรู้ AI ด้วย pgVector, Embedding, Ingestion Pipeline |
| **Day 3** | RAG Chatbot API | AI Chatbot ที่ตอบจากเอกสารองค์กร, Streaming Response |
| **Day 4** | Frontend & LINE | Chat Widget, LINE Bot, Flex Message |
| **Day 5** | Automation & Deploy | n8n Workflow, Lead Database (Prisma), LINE Group Alert, Podman Container |
| **Day 6** | Performance & Monitoring | การปรับแต่งประสิทธิภาพ, การตรวจสอบและบันทึกข้อมูล |
| **Day 7** | Scaling & Load Balancing | การเพิ่ม replicas และการใช้ load balancer |
| **Day 8** | Security Best Practices | การรักษาความปลอดภัยของระบบ |
| **Day 9** | Final Workshop | การ Deploy ระบบทั้งหมดและทดสอบการทำงาน |
### 🛠️ Tech Stack ที่ใช้ทั้งหลักสูตร

| เทคโนโลยี | การใช้งาน |
|-----------|-----------|
| **Next.js 16** | Full-stack Framework (App Router, TypeScript, Tailwind CSS) |
| **Better Auth** | Authentication (Email, Social Login, MFA, RBAC) |
| **Prisma** | ORM สำหรับ PostgreSQL |
| **Neon** | PostgreSQL Serverless + pgVector |
| **OpenAI** | GPT-4o-mini + Text Embedding |
| **n8n** | Workflow Automation |
| **LINE API** | Messaging API (Bot + Push Message) |
| **Podman** | Rootless Container Runtime |

