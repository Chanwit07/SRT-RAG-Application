import { Search, MessageSquare, Database, FileText, BookOpen, Shield } from "lucide-react"

const features = [
    {
        icon: Search,
        title: "Intelligent Search",
        description: "ค้นหาข้อมูลและองค์ความรู้ที่เกี่ยวข้องได้อย่างแม่นยำ ด้วยเทคโนโลยี Semantic Search",
    },
    {
        icon: MessageSquare,
        title: "AI Chat Assistant",
        description: "ถามตอบข้อมูลด้วยภาษาธรรมชาติภาษาไทย ได้คำตอบที่ชัดเจนและเข้าใจง่าย",
    },
    {
        icon: Database,
        title: "Knowledge Retrieval",
        description: "ดึงข้อมูลจากคลังความรู้ภายในหน่วยงานได้อย่างครอบคลุมและรวดเร็ว",
    },
    {
        icon: FileText,
        title: "Document Guidance",
        description: "ช่วยค้นหาคู่มือการปฏิบัติงาน ระเบียบ และเอกสารอ้างอิงที่ต้องการได้ทันที",
    },
    {
        icon: BookOpen,
        title: "Learning Support",
        description: "สนับสนุนการเรียนรู้และพัฒนาความรู้ของบุคลากรใหม่และบุคลากรปัจจุบัน",
    },
    {
        icon: Shield,
        title: "Secure Internal Usage",
        description: "ออกแบบสำหรับการใช้งานภายในองค์กร ปลอดภัย เหมาะสำหรับข้อมูลราชการ",
    },
]

export default function Features() {
    return (
        <section id="features" className="py-24 bg-black">
            <div className="mx-auto max-w-7xl px-6">
                <div className="mb-16 text-center reveal">
                    <h2 className="mb-4 text-3xl font-bold tracking-tight text-white">
                        ความสามารถหลัก
                    </h2>
                    <p className="mx-auto max-w-2xl text-white/60">
                        SRT-RAG Application รวบรวมฟังก์ชันที่จำเป็นสำหรับการจัดการองค์ความรู้ในหน่วยงาน
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature, i) => (
                        <div
                            key={feature.title}
                            className="reveal group rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 transition-all hover:border-blue-500/50 hover:bg-white/8 hover:shadow-lg hover:shadow-blue-500/10"
                            style={{ transitionDelay: `${i * 80}ms` }}
                        >
                            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                                <feature.icon className="h-6 w-6" />
                            </div>
                            <h3 className="mb-2 font-semibold text-white">{feature.title}</h3>
                            <p className="text-sm text-white/60">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
