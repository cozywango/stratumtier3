import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"

/*
  Simplified Testimonials for Home Page
*/
const testimonials = [
    {
        id: 1,
        quote: "Stratum didn't just give us a deck; they gave us a roadmap that doubled our efficiency in Q3.",
        author: "CEO, FinTech Nova",
        industry: "FinTech",
    },
    {
        id: 2,
        quote: "The depth of market insight was unparalleled. They saw trends we completely missed.",
        author: "Director, Logistics Co.",
        industry: "Logistics",
    },
    {
        id: 3,
        quote: "We pivoted our entire digital strategy based on their forecast. The ROI has been 300% in 6 months.",
        author: "VP Product, HealthStream",
        industry: "Healthcare",
    }
];

export function Testimonials() {
    return (
        <section className="py-24 px-4 md:px-6 bg-zinc-950/50">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <h2 className="text-4xl md:text-5xl font-serif text-white text-center md:text-left">Client Impact</h2>
                    <Button asChild variant="outline" className="border-white/20 text-white hover:bg-white hover:text-black">
                        <Link href="/results">View Case Studies</Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((item) => (
                        <div key={item.id} className="group cursor-pointer p-8 border border-white/5 bg-zinc-900/30 hover:bg-zinc-900/50 transition-colors">
                            <div className="space-y-4">
                                <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest px-2 py-1 border border-zinc-800 inline-block">
                                    {item.industry}
                                </span>
                                <h3 className="text-lg font-medium text-zinc-200 italic leading-relaxed group-hover:text-white transition-colors">
                                    &ldquo;{item.quote}&rdquo;
                                </h3>
                                <p className="text-zinc-500 text-sm font-medium">
                                    &mdash; {item.author}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
