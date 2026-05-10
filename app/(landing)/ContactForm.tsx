"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

interface FormData {
  name: string
  phone: string
  service: string
  message: string
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    service: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")

    try {
      // 1. ส่งข้อมูลไปยัง API (ซึ่งจะยิงไป n8n)
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Failed to submit form")
      }

      // 2. แสดงข้อความสำเร็จ
      setIsSuccess(true)
      setFormData({ name: "", phone: "", service: "", message: "" })
    } catch (err) {
      setError("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง")
      console.error("Form submission error:", err)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="rounded-2xl max-w-lg mx-auto my-12 bg-green-500/10 border border-green-500/20 p-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20">
          <svg
            className="h-8 w-8 text-green-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="mb-2 text-xl font-semibold text-green-300">
          ส่งข้อมูลสำเร็จ!
        </h3>
        <p className="text-green-400">
          ขอบคุณที่สนใจ ทีมงานจะติดต่อกลับโดยเร็ว
        </p>
        <Button
          onClick={() => setIsSuccess(false)}
          variant="outline"
          className="mt-4"
        >
          ส่งข้อมูลอีกครั้ง
        </Button>
      </div>
    )
  }

  return (
    <section id="contact" className="py-24 bg-black">
        <div className="mx-auto max-w-7xl px-6 text-center mb-12">
            <div className="reveal">
                <h2 className="mb-4 text-3xl font-bold tracking-tight text-white">
                    ยกระดับการเข้าถึงองค์ความรู้
                    <br />
                    <span className="bg-gradient-to-r from-blue-400 to-sky-400 bg-clip-text text-transparent">
                        ของฝ่ายการช่างกลด้วย AI Chatbot
                    </span>
                </h2>
                <p className="mx-auto max-w-2xl text-white/60 mb-8">
                    สนับสนุนการเรียนรู้ การค้นหาข้อมูล และการใช้ประโยชน์จากองค์ความรู้ของหน่วยงานให้เกิดประสิทธิภาพมากยิ่งขึ้น
                </p>
                <div className="flex items-center justify-center gap-4 mb-12">
                    <a href="/auth/signup" className="inline-flex items-center gap-2 rounded-lg bg-red-600 hover:bg-red-700 px-6 py-3 text-sm font-semibold text-white transition-colors">
                        เริ่มใช้งาน
                    </a>
                    <a href="#contact-form" className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 hover:bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors">
                        ติดต่อผู้ดูแลระบบ
                    </a>
                </div>
            </div>
        </div>
        <div id="contact-form">
        <h3 className="mb-6 text-center text-xl font-semibold text-white">
            ติดต่อผู้ดูแลระบบ
        </h3>
        <form onSubmit={handleSubmit} className="reveal space-y-6 max-w-lg mx-auto rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-6">
        {error && (
            <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-4 text-red-400">
            {error}
            </div>
        )}

        <div>
            <label
            htmlFor="name"
            className="mb-2 block text-sm font-medium text-white/80"
            >
            ชื่อ-นามสกุล *
            </label>
            <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white placeholder-white/30 focus:border-purple-500 focus:outline-none transition"
            placeholder="กรอกชื่อของคุณ"
            />
        </div>

        <div>
            <label
            htmlFor="phone"
            className="mb-2 block text-sm font-medium text-white/80"
            >
            เบอร์โทรศัพท์ *
            </label>
            <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            pattern="[0-9]{10}"
            className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white placeholder-white/30 focus:border-purple-500 focus:outline-none transition"
            placeholder="08x-xxx-xxxx"
            />
        </div>

        <div>
            <label
            htmlFor="service"
            className="mb-2 block text-sm font-medium text-white/80"
            >
            บริการที่สนใจ *
            </label>
            <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-white/15 bg-black/80 px-4 py-3 text-white focus:border-purple-500 focus:outline-none transition"
            >
            <option value="">เลือกบริการ</option>
            <option value="ai-chatbot">AI Chatbot สำหรับธุรกิจ</option>
            <option value="ai-automation">AI Automation</option>
            <option value="ai-consulting">AI Consulting</option>
            <option value="ai-training">AI Training Course</option>
            </select>
        </div>

        <div>
            <label
            htmlFor="message"
            className="mb-2 block text-sm font-medium text-white/80"
            >
            ข้อความเพิ่มเติม
            </label>
            <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={4}
            className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white placeholder-white/30 focus:border-purple-500 focus:outline-none transition"
            placeholder="บอกเราเพิ่มเติมเกี่ยวกับความต้องการของคุณ"
            />
        </div>

        <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 text-lg"
        >
            {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
                <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24">
                <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                />
                <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
                </svg>
                กำลังส่ง...
            </span>
            ) : (
            "ส่งข้อมูล"
            )}
        </Button>
        </form>
        </div>
    </section>
  )
}