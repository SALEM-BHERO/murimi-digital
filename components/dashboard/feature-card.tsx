import Link from "next/link"
import { ArrowRight, type LucideIcon } from "lucide-react"

interface FeatureCardProps {
    title: string
    description: string
    icon: LucideIcon
    href: string
    color?: string
}

export function FeatureCard({ title, description, icon: Icon, href, color = "bg-card" }: FeatureCardProps) {
    return (
        <Link href={href} className="group relative overflow-hidden rounded-xl bg-card p-6 shadow-sm transition-all hover:shadow-md border border-border/50">
            <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity ${color}`}>
                <Icon className="h-24 w-24" />
            </div>

            <div className="relative z-10">
                <div className={`mb-4 inline-flex items-center justify-center rounded-lg p-3 ${color} bg-opacity-10 text-primary`}>
                    <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold tracking-tight">{title}</h3>
                <p className="mb-4 text-sm text-muted-foreground">{description}</p>

                <span className="inline-flex items-center text-xs font-medium text-primary group-hover:underline">
                    Open <ArrowRight className="ml-1 h-3 w-3" />
                </span>
            </div>
        </Link>
    )
}
