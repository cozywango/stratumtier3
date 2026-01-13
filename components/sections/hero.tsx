import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Hero() {
    return (
        <section className="relative h-screen flex flex-col justify-center items-center text-center px-4 md:px-6 pt-16">
            <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000">
                <span className="inline-block text-sm tracking-[0.2em] font-medium text-blue-400 uppercase">
                    Strategic Advisory Q1
                </span>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium tracking-tight text-white leading-[1.1]">
                    Clarity in <br /> Complexity.
                </h1>
                <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto leading-relaxed">
                    Data-driven strategies for scalable growth. We help market leaders navigate uncertainty with precision.
                </p>
                <div className="pt-8">
                    <Button
                        asChild
                        size="lg"
                        className="h-14 px-8 text-lg bg-white text-black hover:bg-zinc-200 rounded-none transform transition-transform duration-200 hover:scale-105"
                    >
                        <Link href="/expertise">View Expertise</Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}
