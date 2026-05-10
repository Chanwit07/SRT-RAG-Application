import { Zap, MessageCircle, FolderOpen, BookOpen } from "lucide-react"

export default function About() {
    const highlights = [
        {
            icon: Zap,
            title: "ค้นหาความรู้ได้รวดเร็ว",
            description: "เข้าถึงข้อมูลที่ต้องการได้ทันทีโดยไม่ต้องค้นหาเอกสารด้วยตนเอง ประหยัดเวลาและเพิ่มประสิทธิภาพการทำงาน",
        },
        {
            icon: MessageCircle,
            title: "ถาม-ตอบภาษาไทยได้สะดวก",
            description: "ใช้ภาษาไทยในการสื่อสารกับระบบ AI ได้อย่างเป็นธรรมชาติ ไม่ต้องเรียนรู้คำสั่งพิเศษ",
        },
        {
            icon: FolderOpen,
            title: "เข้าถึงคู่มือและเอกสารสำคัญได้ง่าย",
            description: "รวบรวมคู่มือการปฏิบัติงาน ระเบียบ และเอกสารอ้างอิงไว้ในที่เดียว พร้อมให้ค้นหาตลอดเวลา",
        },
        {
            icon: BookOpen,
            title: "สนับสนุนการเรียนรู้และถ่ายทอดองค์ความรู้",
            description: "ช่วยให้บุคลากรใหม่เรียนรู้ได้เร็วขึ้น และรักษาองค์ความรู้ขององค์กรให้ไม่สูญหาย",
        },
    ]

    return (
        <section id="about" className="py-24 bg-black">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                    {/* Left - Text */}
                    <div className="reveal">
                        <h2 className="mb-4 text-3xl font-bold tracking-tight text-white">
                            ทำไมต้อง{" "}
                            <span className="bg-gradient-to-r from-blue-400 to-sky-400 bg-clip-text text-transparent">
                                SRT-RAG App
                            </span>
                            ?
                        </h2>
                        <p className="mb-6 text-white/60 leading-relaxed">
                            SRT-RAG Application คือระบบ AI Chatbot สำหรับงาน Knowledge Management (KM)
                            ของฝ่ายการช่างกล การรถไฟแห่งประเทศไทย ออกแบบมาเพื่อช่วยให้บุคลากร
                            ค้นหาองค์ความรู้ เอกสาร คู่มือ และขั้นตอนปฏิบัติงานได้ง่ายและรวดเร็ว
                        </p>
                        <p className="text-white/60 leading-relaxed">
                            ระบบใช้เทคโนโลยี Retrieval-Augmented Generation (RAG) ที่นำข้อมูลจริง
                            ขององค์กรมาสร้างคำตอบที่แม่นยำ เชื่อถือได้ และเหมาะสมกับบริบทงานของหน่วยงาน
                        </p>
                    </div>

                    {/* Right - Highlights */}
                    <div className="space-y-6 reveal">
                        {highlights.map((item) => (
                            <div key={item.title} className="flex gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400">
                                    <item.icon className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="mb-1 font-semibold text-white">{item.title}</h3>
                                    <p className="text-sm text-white/60">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
