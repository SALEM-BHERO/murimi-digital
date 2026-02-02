'use client'

import { User, Bell, Shield, CircleHelp, LogOut, ChevronRight, Globe, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"

export default function SettingsPage() {
    return (
        <div className="flex flex-col min-h-screen p-6 pb-24">
            <div className="mb-6 mt-2">
                <h1 className="text-3xl font-bold text-foreground">Settings</h1>
                <p className="text-muted-foreground mt-1">Manage your account and preferences</p>
            </div>

            {/* Profile Section */}
            <div className="bg-card rounded-2xl p-4 shadow-sm border border-border/50 mb-6">
                <div className="flex items-center gap-4">
                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary border-2 border-primary/20">
                        <User className="h-8 w-8" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg">Farmer Zimbabwe</h3>
                        <p className="text-sm text-muted-foreground">Mashonaland Central • ID: 8829</p>
                    </div>
                    <Button variant="ghost" size="icon" className="ml-auto">
                        <ChevronRight className="h-5 w-5" />
                    </Button>
                </div>
            </div>

            {/* Preferences */}
            <h3 className="text-sm font-semibold text-muted-foreground mb-3 px-2 uppercase tracking-wider">Preferences</h3>
            <div className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border/50 mb-6">
                <div className="flex items-center justify-between p-4 border-b border-border/50">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                            <Globe className="h-5 w-5" />
                        </div>
                        <div>
                            <p className="font-medium">Language</p>
                            <p className="text-xs text-muted-foreground">English, Shona, Ndebele</p>
                        </div>
                    </div>
                    <span className="text-sm font-medium text-primary">English</span>
                </div>

                <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                            <Moon className="h-5 w-5" />
                        </div>
                        <div>
                            <p className="font-medium">Dark Mode</p>
                            <p className="text-xs text-muted-foreground">Reduce eye strain at night</p>
                        </div>
                    </div>
                    <Switch />
                </div>
            </div>

            {/* Account & Security */}
            <h3 className="text-sm font-semibold text-muted-foreground mb-3 px-2 uppercase tracking-wider">Account</h3>
            <div className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border/50 mb-6">
                <button className="w-full flex items-center justify-between p-4 border-b border-border/50 hover:bg-secondary/20 transition-colors">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                            <Bell className="h-5 w-5" />
                        </div>
                        <p className="font-medium">Notifications</p>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </button>

                <button className="w-full flex items-center justify-between p-4 border-b border-border/50 hover:bg-secondary/20 transition-colors">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                            <Shield className="h-5 w-5" />
                        </div>
                        <p className="font-medium">Security</p>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </button>

                <button className="w-full flex items-center justify-between p-4 hover:bg-secondary/20 transition-colors">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                            <CircleHelp className="h-5 w-5" />
                        </div>
                        <p className="font-medium">Help & Support</p>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </button>
            </div>

            <Button variant="ghost" className="w-full mt-auto text-destructive hover:bg-destructive/10 hover:text-destructive py-6 rounded-2xl">
                <LogOut className="h-5 w-5 mr-2" /> Sign Out
            </Button>

            <div className="mt-6 text-center">
                <p className="text-xs text-muted-foreground font-medium">Murimi Digital v1.0.4</p>
                <p className="text-xs text-muted-foreground/60 mt-1">Made with ❤️ in Zimbabwe</p>
            </div>
        </div>
    )
}
