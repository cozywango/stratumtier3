import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

/*
  Data Structure Update:
  Replaces product array with servicesData.
*/
const servicesData = [
    {
        id: 1,
        title: "The Operations Audit",
        category: "Operations",
        deliverables: "Health Check • Efficiency Roadmap",
        price: "$2,500 One-time",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" // Abstract Architecture
    },
    {
        id: 2,
        title: "Growth Sprint",
        category: "Strategy",
        deliverables: "Market Entry • Acquisition Plan",
        price: "$8,000 / Month",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2069&auto=format&fit=crop" // Modern Office
    },
    {
        id: 3,
        title: "Digital Transformation",
        category: "Digital",
        deliverables: "Tech Stack Review • Implementation",
        price: "Custom Quote",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" // Tech/Abstract
    }
];

export function ServicesGrid() {
    return (
        <section className="py-24 px-4 md:px-6 bg-zinc-950/50">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">Advisory Services</h2>
                        <p className="text-zinc-400 max-w-xl">
                            From operational audits to digital transformation, we provide the blueprint for scalable growth.
                        </p>
                    </div>
                    <Button asChild variant="outline" className="border-white/20 text-white hover:bg-white hover:text-black">
                        <Link href="/expertise">View All Expertise</Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {servicesData.map((service) => (
                        <div key={service.id} className="group cursor-pointer">
                            <div className="relative aspect-[3/4] overflow-hidden bg-zinc-900 mb-6">
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-xl font-medium text-white group-hover:text-blue-400 transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-zinc-500 text-sm">
                                    {service.deliverables}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

