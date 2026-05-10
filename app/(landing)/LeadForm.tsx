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
    <section id="lead" className="py-24 bg-black">
        <div className="mx-auto max-w-7xl px-6">
            <div className="reveal mb-16 text-center">
                <h2 className="mb-4 text-3xl font-bold tracking-tight text-white">คำถามที่พบบ่อย</h2>
                <p className="mb-0 text-white/60 mx-auto max-w-2xl">คำถามและคำตอบที่พบบ่อยเกี่ยวกับ SRT-RAG Application</p>
            </div>

            {/* FAQ items */}
            <div className="mx-auto max-w-3xl mb-16 space-y-4 reveal">
                {[
                    { q: "SRT-RAG App คืออะไร?", a: "SRT-RAG App คือระบบ AI Chatbot สำหรับงาน Knowledge Management (KM) ของฝ่ายการช่างกล ที่ช่วยให้บุคลากรค้นหาองค์ความรู้ เอกสาร และคู่มือการปฏิบัติงานได้อย่างรวดเร็วผ่านการถามตอบภาษาธรรมชาติ" },
                    { q: "ใช้งานอย่างไร?", a: "เพียงพิมพ์คำถามด้วยภาษาไทยธรรมชาติ ระบบจะค้นหาข้อมูลจากคลังความรู้และสรุปคำตอบให้โดยอัตโนมัติ ไม่ต้องเรียนรู้คำสั่งพิเศษ" },
                    { q: "เหมาะกับใครบ้าง?", a: "เหมาะสำหรับบุคลากรทุกระดับในฝ่ายการช่างกล ทั้งวิศวกร ช่างเทคนิค ผู้ควบคุมงาน และบุคลากรใหม่ที่ต้องการเรียนรู้องค์ความรู้ขององค์กร" },
                    { q: "ใช้ค้นหาข้อมูลประเภทใดได้บ้าง?", a: "สามารถค้นหาคู่มือการปฏิบัติงาน ขั้นตอนการซ่อมบำรุง ระเบียบและข้อบังคับ เอกสารทางเทคนิค และองค์ความรู้ที่หน่วยงานได้บันทึกไว้ในระบบ" },
                    { q: "ระบบนี้ช่วยงาน KM อย่างไร?", a: "ระบบช่วยรักษาและถ่ายทอดองค์ความรู้ขององค์กร ทำให้บุคลากรเข้าถึงความรู้สะสมได้ง่าย ลดการสูญหายของความรู้เมื่อบุคลากรเกษียณ และเพิ่มประสิทธิภาพการเรียนรู้ขององค์กร" },
                ].map((faq, i) => (
                    <div key={i} className="rounded-xl border border-white/10 bg-white/5 p-5 text-left">
                        <h3 className="mb-2 font-semibold text-white">Q: {faq.q}</h3>
                        <p className="text-sm text-white/60 leading-relaxed">A: {faq.a}</p>
                    </div>
                ))}
            </div>

            <div className="text-center">
                <h3 className="mb-3 text-xl font-semibold text-white">สนใจใช้งานระบบ?</h3>
                <p className="mb-8 text-white/60">กรอกข้อมูลด้านล่างเพื่อให้ผู้ดูแลระบบติดต่อกลับ</p>
            </div>

        <form onSubmit={handleSubmit} className="reveal max-w-lg mx-auto space-y-4 p-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm">

        <div className="grid grid-cols-2 gap-4">
            <div>
            <label className="block text-sm font-medium text-white/80 mb-1">ชื่อ *</label>
            <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full px-4 py-2.5 border border-white/15 rounded-lg bg-white/5 text-white placeholder-white/30 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                placeholder="ชื่อ-นามสกุล"
            />
            </div>
            <div>
            <label className="block text-sm font-medium text-white/80 mb-1">อีเมล *</label>
            <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full px-4 py-2.5 border border-white/15 rounded-lg bg-white/5 text-white placeholder-white/30 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                placeholder="email@company.com"
            />
            </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
            <div>
            <label className="block text-sm font-medium text-white/80 mb-1">เบอร์โทร</label>
            <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2.5 border border-white/15 rounded-lg bg-white/5 text-white placeholder-white/30 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                placeholder="08x-xxx-xxxx"
            />
            </div>
            <div>
            <label className="block text-sm font-medium text-white/80 mb-1">บริษัท</label>
            <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-4 py-2.5 border border-white/15 rounded-lg bg-white/5 text-white placeholder-white/30 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                placeholder="ชื่อบริษัท"
            />
            </div>
        </div>

        <div>
            <label className="block text-sm font-medium text-white/80 mb-1">สนใจบริการ</label>
            <select
            value={formData.interest}
            onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
            className="w-full px-4 py-2.5 border border-white/15 rounded-lg bg-black/80 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
            >
            <option value="">เลือกบริการที่สนใจ</option>
            <option value="ai-chatbot">AI Chatbot สำหรับองค์กร</option>
            <option value="web-development">พัฒนาเว็บไซต์</option>
            <option value="consulting">ที่ปรึกษา IT</option>
            <option value="training">อบรมบุคลากร</option>
            </select>
        </div>

        {status === "success" && (
            <div className="bg-green-500/10 text-green-400 border border-green-500/20 p-3 rounded-lg text-sm">{message}</div>
        )}
        {status === "error" && (
            <div className="bg-red-500/10 text-red-400 border border-red-500/20 p-3 rounded-lg text-sm">{message}</div>
        )}

        <button
            type="submit"
            disabled={status === "loading"}
            className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition disabled:opacity-50"
        >
            {status === "loading" ? "กำลังส่ง..." : "ส่งข้อมูล"}
        </button>
        </form>
        </div>

    </section>
  )
}