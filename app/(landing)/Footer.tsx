import Link from "next/link"
import { Train } from "lucide-react"

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black py-12">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid gap-8 md:grid-cols-3">
                    {/* Brand */}
                    <div>
                        <div className="mb-3 flex items-center gap-2">
                            <Train className="h-5 w-5 text-red-500" />
                            <span className="text-lg font-bold text-white">SRT-RAG Application</span>
                        </div>
                        <p className="text-sm text-white/50 leading-relaxed">
                            ระบบ AI Chatbot สำหรับงาน Knowledge Management
                            ของฝ่ายการช่างกล
                        </p>
                        <p className="mt-2 text-sm font-medium text-white/40">
                            ฝ่ายการช่างกล การรถไฟแห่งประเทศไทย
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="mb-3 font-semibold text-white">เมนูหลัก</h3>
                        <ul className="space-y-2 text-sm text-white/50">
                            <li>
                                <Link href="/#features" className="hover:text-white transition-colors">
                                    ความสามารถ
                                </Link>
                            </li>
                            <li>
                                <Link href="/#team" className="hover:text-white transition-colors">
                                    การใช้งาน
                                </Link>
                            </li>
                            <li>
                                <Link href="/#tech-stack" className="hover:text-white transition-colors">
                                    คลังความรู้
                                </Link>
                            </li>
                            <li>
                                <Link href="/#lead" className="hover:text-white transition-colors">
                                    คำถามที่พบบ่อย
                                </Link>
                            </li>
                            <li>
                                <Link href="/auth/signin" className="hover:text-white transition-colors">
                                    เข้าสู่ระบบ
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="mb-3 font-semibold text-white">ข้อมูลหน่วยงาน</h3>
                        <ul className="space-y-2 text-sm text-white/50">
                            <li>ฝ่ายการช่างกล</li>
                            <li>การรถไฟแห่งประเทศไทย</li>
                            <li className="pt-2 text-white/30 italic">
                                — ข้อมูลติดต่อหน่วยงาน —
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-white/40">
                    <p>© 2567 SRT-RAG Application — ระบบ AI สำหรับการจัดการองค์ความรู้</p>
                    <p className="mt-1">ฝ่ายการช่างกล การรถไฟแห่งประเทศไทย</p>
                </div>
            </div>
        </footer>
    )
}
