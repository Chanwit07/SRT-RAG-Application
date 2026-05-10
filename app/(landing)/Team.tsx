import { Wrench, Cpu, Users } from "lucide-react"

const useCases = [
    {
        icon: Wrench,
        title: "ค้นหาคู่มือและขั้นตอนงาน",
        category: "การค้นหาเอกสาร",
        description: "ช่างเทคนิคสามารถค้นหาคู่มือการซ่อมบำรุง ขั้นตอนการตรวจสอบ และเอกสารมาตรฐานการปฏิบัติงานได้ทันที โดยไม่ต้องเสียเวลาค้นหาเอกสารด้วยตนเอง",
    },
    {
        icon: Cpu,
        title: "สอบถามข้อมูลเพื่อเตรียมงานซ่อมบำรุง",
        category: "การเตรียมความพร้อม",
        description: "ก่อนปฏิบัติงาน บุคลากรสามารถสอบถามข้อมูลทางเทคนิค รายการอะไหล่ เครื่องมือที่ต้องใช้ และข้อควรระวังด้านความปลอดภัยได้อย่างครอบคลุม",
    },
    {
        icon: Users,
        title: "สนับสนุนการถ่ายทอดความรู้",
        category: "การเรียนรู้องค์กร",
        description: "ช่วยรักษาและถ่ายทอดองค์ความรู้จากผู้เชี่ยวชาญสู่บุคลากรรุ่นใหม่ เพื่อให้ความรู้ขององค์กรไม่สูญหายไปพร้อมกับการเกษียณอายุ",
    },
]

export default function Team() {
    return (
        <section id="team" className="py-24 bg-black">
            <div className="mx-auto max-w-7xl px-6">
                <div className="mb-16 text-center reveal">
                    <h2 className="mb-4 text-3xl font-bold tracking-tight text-white">กรณีการใช้งาน</h2>
                    <p className="mx-auto max-w-2xl text-white/60">
                        ตัวอย่างการนำ SRT-RAG App ไปใช้งานจริงในงานประจำวันของฝ่ายการช่างกล
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {useCases.map((item, i) => (
                        <div
                            key={item.title}
                            className="reveal group rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 transition-all hover:border-blue-500/50 hover:bg-white/8 hover:shadow-lg hover:shadow-blue-500/10"
                            style={{ transitionDelay: `${i * 100}ms` }}
                        >
                            {/* Icon */}
                            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500/20 text-blue-400 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                                <item.icon className="h-7 w-7" />
                            </div>

                            {/* Category badge */}
                            <span className="mb-3 inline-block rounded-full border border-white/10 bg-white/5 px-3 py-0.5 text-xs font-medium text-white/50">
                                {item.category}
                            </span>

                            {/* Info */}
                            <h3 className="mb-3 text-lg font-semibold text-white leading-snug">{item.title}</h3>
                            <p className="text-sm text-white/60 leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
