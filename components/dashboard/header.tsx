import { Bell, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LanguageSelector } from "@/components/layout/language-selector"
import { useTranslation } from "@/lib/contexts/language-context"

export function DashboardHeader() {
    const { t, language } = useTranslation();

    // Custom logic for time-based greeting could go here, but using the dictionary for now
    const getTimeGreeting = () => {
        if (language === 'sn') return "Mangwanani";
        if (language === 'nd') return "Livuke njani";
        return "Good Morning";
    }

    return (
        <header className="flex flex-col gap-4 px-6 pt-6 pb-8 bg-primary text-primary-foreground rounded-b-[2rem] shadow-lg">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold">Murimi Digital</h1>
                    <p className="text-sm opacity-90">{getTimeGreeting()}, Farmer</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="ghost" size="icon" className="hover:bg-primary-foreground/20 text-primary-foreground">
                        <Bell className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="hover:bg-primary-foreground/20 text-primary-foreground">
                        <User className="h-5 w-5" />
                    </Button>
                </div>
            </div>
            <div className="flex justify-start">
                <LanguageSelector />
            </div>
        </header>
    )
}
