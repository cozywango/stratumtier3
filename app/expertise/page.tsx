import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function ExpertisePage() {
    return (
        <div className="pt-24 pb-16 min-h-screen">
            <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-4xl mb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <h1 className="text-5xl md:text-7xl font-serif text-white mb-6">
                        Methodologies for <br /> the Modern Market.
                    </h1>
                    <p className="text-xl text-zinc-400 font-light max-w-2xl">
                        Our three-pillared approach to organizational resilience. We don't just advise; we architect the future of your business.
                    </p>
                </div>

                <div className="space-y-32">
                    {/* Section 1: The Operations Audit (Image Left / Text Right) */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-900 border border-white/5">
                            <Image
                                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
                                alt="Operations Audit"
                                fill
                                className="object-cover opacity-80"
                            />
                        </div>
                        <div className="space-y-6">
                            <span className="text-blue-500 font-mono text-sm tracking-widest uppercase">01 — Operations</span>
                            <h2 className="text-4xl font-serif text-white">The Operations Audit</h2>
                            <p className="text-lg text-zinc-400 leading-relaxed">
                                We don't just look at spreadsheets; we analyze workflows. Our 2-week deep dive identifies bottlenecks in your supply chain and communication structures, delivering a prioritized roadmap for immediate efficiency gains.
                            </p>
                            <ul className="space-y-3 text-zinc-500 border-l border-white/10 pl-6 my-6">
                                <li>• 2-Week Timeline</li>
                                <li>• SWOT Analysis</li>
                                <li>• Efficiency Roadmap</li>
                            </ul>
                            <Button variant="outline" className="rounded-none border-white/20 text-white hover:bg-white hover:text-black">
                                Request Proposal
                            </Button>
                        </div>
                    </div>

                    {/* Section 2: Growth Sprint (Text Left / Image Right) */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="lg:order-2 relative aspect-[4/3] w-full overflow-hidden bg-zinc-900 border border-white/5">
                            <Image
                                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2069&auto=format&fit=crop"
                                alt="Growth Sprint"
                                fill
                                className="object-cover opacity-80"
                            />
                        </div>
                        <div className="space-y-6 lg:order-1">
                            <span className="text-blue-500 font-mono text-sm tracking-widest uppercase">02 — Strategy</span>
                            <h2 className="text-4xl font-serif text-white">Growth Sprint</h2>
                            <p className="text-lg text-zinc-400 leading-relaxed">
                                Speed without direction is dangerous. We validate market entry points using real-time consumer data, ensuring your capital is deployed only where high-yield returns are projected.
                            </p>
                            <ul className="space-y-3 text-zinc-500 border-l border-white/10 pl-6 my-6">
                                <li>• Market Entry Plan</li>
                                <li>• Competitor Analysis</li>
                                <li>• 3-Month Support</li>
                            </ul>
                            <Button variant="outline" className="rounded-none border-white/20 text-white hover:bg-white hover:text-black">
                                Request Proposal
                            </Button>
                        </div>
                    </div>

                    {/* Section 3: Digital Transformation (Image Left / Text Right) */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-900 border border-white/5">
                            <Image
                                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
                                alt="Digital Transformation"
                                fill
                                className="object-cover opacity-80"
                            />
                        </div>
                        <div className="space-y-6">
                            <span className="text-blue-500 font-mono text-sm tracking-widest uppercase">03 — Digital</span>
                            <h2 className="text-4xl font-serif text-white">Digital Transformation</h2>
                            <p className="text-lg text-zinc-400 leading-relaxed">
                                Modernization is more than software. It's culture. We guide your team through the adoption of enterprise-grade tech stacks, ensuring 100% adoption rates and minimized downtime.
                            </p>
                            <ul className="space-y-3 text-zinc-500 border-l border-white/10 pl-6 my-6">
                                <li>• Tech Stack Review</li>
                                <li>• Implementation</li>
                                <li>• Crisis Management</li>
                            </ul>
                            <Button variant="outline" className="rounded-none border-white/20 text-white hover:bg-white hover:text-black">
                                Request Proposal
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
