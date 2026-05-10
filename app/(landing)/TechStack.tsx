const knowledgeSources = [
    "คู่มือการปฏิบัติงาน",
    "เอกสารภายในหน่วยงาน",
    "ขั้นตอนและแนวทางปฏิบัติ",
    "ข้อบังคับและระเบียบ",
    "บันทึกการซ่อมบำรุง",
    "มาตรฐานความปลอดภัย",
    "คู่มือเทคนิคการซ่อม",
    "รายการอะไหล่และวัสดุ",
    "องค์ความรู้จากประสบการณ์",
    "เอกสารการฝึกอบรม",
    "รายงานทางวิศวกรรม",
]

export default function TechStack() {
    return (
        <section id="tech-stack" className="py-24 bg-black">
            <div className="mx-auto max-w-7xl px-6 text-center">
                <div className="reveal">
                    <h2 className="mb-4 text-3xl font-bold tracking-tight text-white">คลังองค์ความรู้</h2>
                    <p className="mb-12 text-white/60">
                        SRT-RAG App เชื่อมโยงการเข้าถึงองค์ความรู้จากแหล่งข้อมูลภายในหน่วยงานหลากหลายประเภท
                    </p>
                </div>

                <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-4 reveal">
                    {knowledgeSources.map((source) => (
                        <span
                            key={source}
                            className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/80 backdrop-blur-sm transition-all hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-white"
                        >
                            {source}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    )
}
