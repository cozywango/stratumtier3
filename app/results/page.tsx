import Image from "next/image"

const caseStudies = [
    {
        id: 1,
        client: "Project Nova",
        industry: "FinTech",
        headline: "Reduced customer acquisition costs by 40% within 90 days.",
        description: "Via targeted algorithmic marketing and streamlined onboarding flows.",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2000&auto=format&fit=crop"
    },
    {
        id: 2,
        client: "Logistics Co.",
        industry: "Supply Chain",
        headline: "Recovered 15% of lost revenue by closing leakage points.",
        description: "Identified inefficiencies in the fulfillment cycle using our proprietary audit tools.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2000&auto=format&fit=crop"
    },
    {
        id: 3,
        client: "HealthStream",
        industry: "Healthcare",
        headline: "300% ROI in 6 months post-digital transformation.",
        description: "We pivoted the entire digital strategy based on predictive market forecasting.",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=2000&auto=format&fit=crop"
    }
];

export default function ResultsPage() {
    return (
        <div className="pt-24 pb-16 min-h-screen">
            <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-4xl mb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <h1 className="text-5xl md:text-7xl font-serif text-white mb-6">
                        Evidence of Impact.
                    </h1>
                    <p className="text-xl text-zinc-400 font-light max-w-2xl">
                        We don't sell hours. We sell outcomes. Proven results for industry leaders.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {caseStudies.map((study) => (
                        <div key={study.id} className="group cursor-pointer">
                            <div className="relative aspect-[4/5] overflow-hidden bg-zinc-900 mb-6 border border-white/5">
                                <Image
                                    src={study.image}
                                    alt={study.client}
                                    fill
                                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                                <div className="absolute bottom-6 left-6 right-6">
                                    <span className="text-xs font-mono text-white/80 uppercase tracking-widest border border-white/20 px-2 py-1 bg-black/50 backdrop-blur-sm">
                                        {study.industry}
                                    </span>
                                </div>
                            </div>
                            <div className="space-y-4 pr-4">
                                <h3 className="text-xl font-medium text-white leading-tight group-hover:text-blue-400 transition-colors">
                                    {study.headline}
                                </h3>
                                <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-500 ease-in-out">
                                    <p className="text-zinc-500 text-sm pt-2">
                                        {study.description}
                                    </p>
                                </div>
                                <p className="text-zinc-600 text-xs font-mono uppercase tracking-wide pt-2">
                                    Client: {study.client}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
