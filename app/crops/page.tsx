'use client'

import { useState, useEffect } from "react"
import { Calendar, ChevronRight, AlertTriangle, CheckCircle, Search, Filter } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface DetectionHistory {
    id: string
    date: string
    cropType: string
    disease: string
    severity: 'low' | 'medium' | 'high'
    confidence: number
}

const MOCK_HISTORY: DetectionHistory[] = [
    {
        id: "1",
        date: "2026-01-20",
        cropType: "Maize",
        disease: "Healthy",
        severity: "low",
        confidence: 0.98
    },
    {
        id: "2",
        date: "2026-01-18",
        cropType: "Maize",
        disease: "Northern Leaf Blight",
        severity: "high",
        confidence: 0.92
    },
    {
        id: "3",
        date: "2026-01-15",
        cropType: "Wheat",
        disease: "Leaf Rust",
        severity: "medium",
        confidence: 0.88
    },
    {
        id: "4",
        date: "2026-01-10",
        cropType: "Sorghum",
        disease: "Healthy",
        severity: "low",
        confidence: 0.95
    }
]

export default function HistoryPage() {
    const [history, setHistory] = useState<DetectionHistory[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        // Mocking API fetch
        const timer = setTimeout(() => {
            setHistory(MOCK_HISTORY)
            setIsLoading(false)
        }, 800)
        return () => clearTimeout(timer)
    }, [])

    return (
        <div className="flex flex-col min-h-screen p-6 pb-24">
            <div className="mb-6 mt-2">
                <h1 className="text-3xl font-bold text-foreground">Detection History</h1>
                <p className="text-muted-foreground mt-1">Review your past crop diagnoses</p>
            </div>

            <div className="flex gap-2 mb-6">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <input
                        placeholder="Search history..."
                        className="w-full pl-9 pr-4 py-2 bg-card border rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    />
                </div>
                <Button variant="outline" size="icon" className="rounded-xl">
                    <Filter className="h-4 w-4" />
                </Button>
            </div>

            {isLoading ? (
                <div className="space-y-4">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="h-24 bg-muted/40 animate-pulse rounded-2xl" />
                    ))}
                </div>
            ) : (
                <div className="grid gap-4">
                    {history.map((item) => (
                        <div key={item.id} className="bg-card rounded-2xl p-4 shadow-sm border border-border/50 flex items-center gap-4 hover:shadow-md transition-shadow">
                            <div className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 
                                ${item.severity === 'high' ? 'bg-red-50 text-red-600' :
                                    item.severity === 'medium' ? 'bg-amber-50 text-amber-600' :
                                        'bg-emerald-50 text-emerald-600'}`}>
                                {item.severity === 'high' ? <AlertTriangle className="h-6 w-6" /> :
                                    item.severity === 'medium' ? <ChevronRight className="h-6 w-6" /> :
                                        <CheckCircle className="h-6 w-6" />}
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-0.5">
                                    <h3 className="font-bold text-foreground truncate">{item.disease}</h3>
                                    <span className="text-[10px] text-muted-foreground font-medium uppercase">{item.cropType}</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                    <Calendar className="h-3 w-3" />
                                    <span>{new Date(item.date).toLocaleDateString()}</span>
                                    <span className="mx-1">•</span>
                                    <span>{(item.confidence * 100).toFixed(0)}% confidence</span>
                                </div>
                            </div>

                            <ChevronRight className="h-5 w-5 text-muted-foreground shrink-0" />
                        </div>
                    ))}

                    {history.length === 0 && (
                        <div className="py-20 text-center">
                            <div className="h-20 w-20 bg-muted/30 rounded-full flex items-center justify-center mx-auto mb-4 text-muted-foreground">
                                <Calendar className="h-10 w-10" />
                            </div>
                            <h3 className="font-semibold text-lg">No detections found</h3>
                            <p className="text-muted-foreground text-sm">Start by scanning your first crop.</p>
                            <Link href="/scan" className="inline-block mt-4 text-primary font-medium hover:underline">
                                Go to Scan
                            </Link>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}
