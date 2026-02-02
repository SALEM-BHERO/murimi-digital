import { Home, ScanLine, Map, BookOpen, Settings } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useTranslation } from "@/lib/contexts/language-context"

export function MobileNav() {
    const pathname = usePathname()
    const { t } = useTranslation();

    const navItems = [
        { name: t('home'), href: "/", icon: Home },
        { name: t('shops'), href: "/shops", icon: Map },
        { name: t('scan'), href: "/scan", icon: ScanLine, isPrimary: true },
        { name: t('learn'), href: "/learn", icon: BookOpen },
        { name: t('settings'), href: "/settings", icon: Settings },
    ]

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 h-20 bg-background/80 backdrop-blur-lg border-t pb-2">
            <nav className="h-full max-w-md mx-auto flex items-center justify-around px-4">
                {navItems.map((item) => {
                    const isActive = pathname === item.href

                    if (item.isPrimary) {
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="relative -top-6 flex flex-col items-center"
                            >
                                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-110 active:scale-95 ring-4 ring-background">
                                    <item.icon className="h-8 w-8" />
                                </div>
                                <span className="mt-1 text-xs font-medium text-primary">{item.name}</span>
                            </Link>
                        )
                    }

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex flex-col items-center justify-center space-y-1 transition-colors hover:text-primary",
                                isActive ? "text-primary" : "text-muted-foreground"
                            )}
                        >
                            <item.icon className={cn("h-6 w-6", isActive && "fill-current")} />
                            <span className="text-[10px] font-medium">{item.name}</span>
                        </Link>
                    )
                })}
            </nav>
        </div>
    )
}
