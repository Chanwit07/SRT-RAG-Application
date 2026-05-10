const workflowSteps = [
    {
        step: "01",
        label: "Ask",
        title: "ถามคำถาม",
        description: "บุคลากรพิมพ์คำถามด้วยภาษาไทยธรรมชาติ เช่น \"ขั้นตอนการตรวจสอบระบบเบรกรถจักรดีเซลคืออะไร?\" หรือ \"คู่มือการซ่อมบำรุงหัวรถจักรมีอยู่ที่ไหน?\"",
        color: "blue",
    },
    {
        step: "02",
        label: "Retrieve",
        title: "ค้นข้อมูลองค์ความรู้",
        description: "ระบบ AI ค้นหาและดึงข้อมูลที่เกี่ยวข้องที่สุดจากคลังเอกสารและองค์ความรู้ภายในหน่วยงาน โดยใช้เทคโนโลยี Vector Search ที่เข้าใจความหมาย",
        color: "sky",
    },
    {
        step: "03",
        label: "Generate",
        title: "สรุปคำตอบให้เข้าใจง่าย",
        description: "AI สังเคราะห์ข้อมูลจากแหล่งที่เกี่ยวข้องและสร้างคำตอบที่ครบถ้วน ชัดเจน พร้อมอ้างอิงแหล่งที่มาของข้อมูลอย่างโปร่งใส",
        color: "blue",
    },
    {
        step: "04",
        label: "Apply",
        title: "นำความรู้ไปใช้ในการปฏิบัติงาน",
        description: "บุคลากรนำคำตอบและองค์ความรู้ที่ได้รับไปใช้งานจริงได้ทันที ช่วยให้การปฏิบัติงานมีประสิทธิภาพและลดข้อผิดพลาด",
        color: "sky",
    },
]

export default function Testimonial() {
    return (
        <section id="testimonial" className="py-24 bg-black">
            <div className="mx-auto max-w-7xl px-6">
                <div className="mb-16 text-center reveal">
                    <h2 className="mb-4 text-3xl font-bold tracking-tight text-white">
                        ขั้นตอนการทำงานของระบบ
                    </h2>
                    <p className="mx-auto max-w-2xl text-white/60">
                        กระบวนการ 4 ขั้นตอนที่เปลี่ยนคำถามของคุณให้เป็นคำตอบที่แม่นยำและนำไปใช้ได้จริง
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {workflowSteps.map((item, i) => (
                        <div
                            key={item.step}
                            className="reveal relative rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 transition-all hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10"
                            style={{ transitionDelay: `${i * 100}ms` }}
                        >
                            {/* Step number */}
                            <div className="mb-4 flex items-center gap-3">
                                <span className="text-4xl font-black text-white/10">{item.step}</span>
                                <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-0.5 text-xs font-bold text-blue-400 uppercase tracking-widest">
                                    {item.label}
                                </span>
                            </div>

                            {/* Title */}
                            <h3 className="mb-3 text-lg font-semibold text-white">{item.title}</h3>

                            {/* Description */}
                            <p className="text-sm leading-relaxed text-white/60">
                                {item.description}
                            </p>

                            {/* Connector arrow (except last) */}
                            {i < workflowSteps.length - 1 && (
                                <div className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-white/20 lg:block">
                                    →
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
