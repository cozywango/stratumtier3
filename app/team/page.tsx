import Image from "next/image"

export default function TeamPage() {
    return (
        <div className="pt-24 pb-16 min-h-screen">
            <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-4xl mb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <h1 className="text-5xl md:text-7xl font-serif text-white mb-6">
                        Architects of Change.
                    </h1>
                    <p className="text-xl text-zinc-400 font-light max-w-2xl">
                        Decades of combined experience in Fortune 500 leadership. We build the teams that build the future.
                    </p>
                </div>

                {/* Leader Spotlight */}
                <div className="flex flex-col lg:flex-row gap-16 mb-32 items-center lg:items-start animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                    <div className="relative w-full lg:w-1/2 aspect-[3/4] overflow-hidden bg-zinc-900 border border-white/5 grayscale">
                        <Image
                            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2000&auto=format&fit=crop"
                            alt="Elena Vance"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="w-full lg:w-1/2 space-y-8">
                        <div>
                            <h2 className="text-4xl font-serif text-white">Elena Vance</h2>
                            <p className="text-blue-500 font-medium">Managing Partner</p>
                        </div>
                        <div className="space-y-6 text-lg text-zinc-400 leading-relaxed">
                            <p>
                                Formerly VP of Operations at TechGiant, Elena oversaw a $2B supply chain restructuring. She founded Stratum to bring enterprise-level rigor to mid-market challengers.
                            </p>
                            <p>
                                Elena sits on the board of three fintech startups and is a frequent keynote speaker on organizational resilience in volatile markets.
                            </p>
                        </div>
                        <div className="pt-8 border-t border-white/10 grid grid-cols-2 gap-8">
                            <div>
                                <span className="block text-2xl font-serif text-white">15+</span>
                                <span className="text-xs text-zinc-500 uppercase tracking-wide">Years Experience</span>
                            </div>
                            <div>
                                <span className="block text-2xl font-serif text-white">$2B</span>
                                <span className="text-xs text-zinc-500 uppercase tracking-wide">Managed Assets</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Team Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
                    {/* David */}
                    <div className="group">
                        <div className="relative aspect-[3/4] overflow-hidden bg-zinc-900 border border-white/5 grayscale mb-6">
                            <Image
                                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=2000&auto=format&fit=crop"
                                alt="David Omondi"
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>
                        <div>
                            <h3 className="text-xl font-serif text-white">David Omondi</h3>
                            <p className="text-sm text-blue-500 mb-2">Senior Strategist</p>
                            <p className="text-sm text-zinc-400">
                                David spent 10 years in London's financial district optimizing M&A integration. His specialty is cultural alignment during high-stakes mergers.
                            </p>
                        </div>
                    </div>

                    {/* Sarah */}
                    <div className="group">
                        <div className="relative aspect-[3/4] overflow-hidden bg-zinc-900 border border-white/5 grayscale mb-6">
                            <Image
                                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=2000&auto=format&fit=crop"
                                alt="Sarah Lin"
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>
                        <div>
                            <h3 className="text-xl font-serif text-white">Sarah Lin</h3>
                            <p className="text-sm text-blue-500 mb-2">Head of Research</p>
                            <p className="text-sm text-zinc-400">
                                A dual PhD in Data Science and Economics. Sarah leads our proprietary 'Stratum Index'—a predictive modeling engine that forecasts market volatility.
                            </p>
                        </div>
                    </div>

                    {/* Placeholder 3 */}
                    <div className="group">
                        <div className="relative aspect-[3/4] overflow-hidden bg-zinc-900 border border-white/5 grayscale mb-6 flex items-center justify-center">
                            <span className="text-zinc-700 font-serif text-xl">Join Us</span>
                        </div>
                        <div>
                            <h3 className="text-xl font-serif text-zinc-600">Open Position</h3>
                            <p className="text-sm text-zinc-700 mb-2">Analyst</p>
                            <p className="text-sm text-zinc-600">
                                We are always looking for exceptional talent to join our advisory team.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}
