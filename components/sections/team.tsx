import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Team() {
    return (
        <section id="team" className="py-24 px-4 md:px-6 border-t border-white/5">
            <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="relative aspect-square lg:aspect-[4/5] overflow-hidden bg-zinc-900">
                    <Image
                        src="https://images.unsplash.com/photo-1497215842964-222bfc60a669?q=80&w=2070&auto=format&fit=crop" // Boardroom
                        alt="Stratum Boardroom"
                        fill
                        className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    />
                </div>
                <div className="space-y-8">
                    <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">
                        Insight born from <br /> experience.
                    </h2>
                    <div className="space-y-6 text-lg text-zinc-400 leading-relaxed font-light">
                        <p>
                            Our team consists of former C-suite executives and data scientists. We don't just advise; we partner with you to execute.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-white/10 mb-8">
                        <div>
                            <h4 className="text-white font-serif text-lg">Elena Vance</h4>
                            <p className="text-zinc-500 text-sm">Managing Partner</p>
                        </div>
                        <div>
                            <h4 className="text-white font-serif text-lg">David Omondi</h4>
                            <p className="text-zinc-500 text-sm">Senior Strategist</p>
                        </div>
                    </div>

                    <Button asChild variant="default" className="bg-white text-black hover:bg-zinc-200">
                        <Link href="/team">Meet the Partners</Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}
