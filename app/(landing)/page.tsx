"use client"

import { useEffect } from "react"
import Navbar from "@/app/(landing)/Navbar"
import Footer from "@/app/(landing)/Footer"
import Hero from "@/app/(landing)/Hero"
import Features from "@/app/(landing)/Features"
import About from "@/app/(landing)/About"
import Team from "@/app/(landing)/Team"
import TechStack from "@/app/(landing)/TechStack"
import Testimonial from "@/app/(landing)/Testimonial"
import LeadForm from "@/app/(landing)/LeadForm"
import ContactForm from "@/app/(landing)/ContactForm"
import ChatButton from "@/components/chat/ChatButton"
import ScrollReveal from "@/components/scroll-reveal"
import { themeStore } from "@/lib/theme-store"

export default function HomePage() {
    useEffect(() => {
        themeStore.setTheme(true)
    }, [])

    return (
        <>
            <Navbar />
            <Hero />
            <Features />
            <About />
            <Team />
            <TechStack />
            <Testimonial />
            <LeadForm />
            <ContactForm />
            <Footer />
            <ChatButton />
            <ScrollReveal />
        </>
    )
}
