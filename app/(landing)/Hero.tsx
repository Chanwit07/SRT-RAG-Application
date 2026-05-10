"use client"

import Link from "next/link"
import { ArrowRight, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useRef } from "react"

export default function Hero() {
    const badgeRef = useRef<HTMLDivElement>(null)
    const headingRef = useRef<HTMLHeadingElement>(null)
    const descRef = useRef<HTMLParagraphElement>(null)
    const buttonsRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const els = [badgeRef, headingRef, descRef, buttonsRef]
        els.forEach((ref, i) => {
            if (!ref.current) return
            ref.current.style.opacity = "0"
            ref.current.style.transform = "translateY(28px)"
            setTimeout(() => {
                if (!ref.current) return
                ref.current.style.transition = "opacity 0.7s ease, transform 0.7s ease"
                ref.current.style.opacity = "1"
                ref.current.style.transform = "translateY(0)"
            }, 200 + i * 150)
        })
    }, [])

    return (
        <section id="home" className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-14 overflow-hidden">
            {/* Video background */}
            <video
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover -z-20"
            >
                <source src="/Train.mp4" type="video/mp4" />
            </video>

            {/* Dark overlays for readability */}
            <div className="absolute inset-0 -z-10 bg-black/55" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/30 via-transparent to-black" />

            <div className="mx-auto max-w-4xl text-center relative z-10">
                <div
                    ref={badgeRef}
                    className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm backdrop-blur-sm text-white/90"
                >
                    <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                    <span>AI Chatbot for Mechanical Knowledge Management</span>
                </div>

                <h1
                    ref={headingRef}
                    className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl text-white"
                >
                    <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-blue-400 bg-clip-text text-transparent">
                        SRT-RAG App
                    </span>
                    <br />
                    <span className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white/90">
                        ผู้ช่วย AI สำหรับองค์ความรู้
                    </span>
                    <br />
                    <span className="text-2xl sm:text-3xl lg:text-4xl font-medium text-white/75">
                        ของฝ่ายการช่างกล
                    </span>
                </h1>

                <p
                    ref={descRef}
                    className="mx-auto mb-10 max-w-2xl text-base text-white/70 leading-relaxed"
                >
                    เข้าถึงองค์ความรู้ คู่มือ ขั้นตอนปฏิบัติงาน และข้อมูลสำคัญของหน่วยงานได้อย่างรวดเร็ว
                    ผ่านระบบ AI Chatbot ที่ออกแบบเพื่อสนับสนุนการเรียนรู้และการทำงานของบุคลากรฝ่ายการช่างกล
                </p>

                <div ref={buttonsRef} className="flex items-center justify-center gap-4">
                    <Link href="/auth/signup">
                        <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white px-8">
                            เริ่มใช้งานระบบ
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </Link>
                    <Link href="/#features">
                        <Button
                            variant="outline"
                            size="lg"
                            className="px-8 border-white/30 text-white hover:bg-white/10 hover:text-white bg-transparent"
                        >
                            ดูความสามารถ
                            <ChevronDown className="ml-2 h-4 w-4" />
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    )
}
