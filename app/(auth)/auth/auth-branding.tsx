"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { Wrench, SearchCheck, ShieldCheck } from "lucide-react"

interface SlideData {
    icon: React.ElementType
    title: string
    description: string
    image: string
}

const slides: SlideData[] = [
    {
        icon: Wrench,
        title: "นวัตกรรมการซ่อมบำรุง",
        description:
            "ยกระดับการจัดการรถจักรด้วยระบบดิจิทัลที่ทันสมัย — ลดเวลาซ่อม เพิ่มประสิทธิภาพการให้บริการ",
        image: "/images/srt-workshop.png",
    },
    {
        icon: SearchCheck,
        title: "ระบบตรวจสอบอัจฉริยะ",
        description:
            "วิเคราะห์สภาพรถจักรแบบเรียลไทม์ด้วย AI และ IoT Sensors — คาดการณ์ปัญหาก่อนเกิดขัดข้อง",
        image: "/images/srt-inspection.png",
    },
    {
        icon: ShieldCheck,
        title: "ความปลอดภัยระดับสูง",
        description:
            "มาตรฐานความปลอดภัยระดับสากล — การรถไฟแห่งประเทศไทย พร้อมให้บริการอย่างมั่นใจ",
        image: "/images/srt-locomotive.png",
    },
]

const FADE_DURATION = 500 // ms — ต้องตรงกับ duration-500 ใน Tailwind

export function AuthBranding() {
    const [activeIndex, setActiveIndex] = useState(0)
    const [contentVisible, setContentVisible] = useState(true)

    const goToSlide = useCallback((index: number) => {
        setContentVisible(false)
        setTimeout(() => {
            setActiveIndex(index)
            setContentVisible(true)
        }, FADE_DURATION)
    }, [])

    useEffect(() => {
        const interval = setInterval(() => {
            setContentVisible(false)
            setTimeout(() => {
                setActiveIndex((prev) => (prev + 1) % slides.length)
                setContentVisible(true)
            }, FADE_DURATION)
        }, 6000)
        return () => clearInterval(interval)
    }, [])

    const current = slides[activeIndex]
    const Icon = current.icon

    return (
        <div className="relative h-full w-full overflow-hidden">
            {/* Background Images — all rendered, opacity controls fade */}
            <div className="absolute inset-0">
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={cn(
                            "absolute inset-0 transition-opacity duration-500 ease-in-out",
                            activeIndex === index ? "opacity-100" : "opacity-0"
                        )}
                    >
                        <Image
                            src={slide.image}
                            alt={slide.title}
                            fill
                            className="object-cover"
                            priority={index === 0}
                            sizes="50vw"
                        />
                    </div>
                ))}
                {/* Dark overlay gradient — deep navy tones */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#011627]/95 via-[#022448]/60 to-[#1e3a5f]/30" />
            </div>

            {/* Content — fade in/out on slide change */}
            <div className="relative flex h-full flex-col justify-end p-12">
                <div
                    className={cn(
                        "space-y-6 transition-opacity duration-500 ease-in-out",
                        contentVisible ? "opacity-100" : "opacity-0"
                    )}
                >
                    {/* Feature Icon + Label */}
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#D4A843]/20 backdrop-blur-sm">
                            <Icon className="h-5 w-5 text-[#D4A843]" />
                        </div>
                        <span className="text-lg font-light text-[#D4A843]">
                            ระบบบำรุงรักษารถจักร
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

                    {/* Tech Tags — Railway themed */}
                    <div className="flex flex-wrap gap-2 pt-2">
                        {["ระบบซ่อมบำรุง", "การรถไฟฯ", "Smart Maintenance", "IoT Sensors", "AI Analytics"].map(
                            (tech) => (
                                <span
                                    key={tech}
                                    className="rounded-full border border-[#D4A843]/30 bg-[#D4A843]/10 px-3 py-1 text-sm text-[#D4A843] backdrop-blur-sm"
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
                            onClick={() => goToSlide(index)}
                            className={cn(
                                "h-2 rounded-full transition-all duration-300",
                                activeIndex === index
                                    ? "w-8 bg-[#D4A843]"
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