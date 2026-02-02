'use client'

import { useState } from "react"
import { CameraInterface } from "@/components/diagnosis/camera-interface"
import { detectDisease, type DiagnosisResult } from "@/lib/ai-service"
import { Loader2, AlertTriangle, CheckCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useTranslation } from "@/lib/contexts/language-context"

export default function ScanPage() {
    const [capturedImage, setCapturedImage] = useState<string | null>(null)
    const [isAnalyzing, setIsAnalyzing] = useState(false)
    const [result, setResult] = useState<DiagnosisResult | null>(null)
    const { t } = useTranslation();

    const handleCapture = async (imageSrc: string) => {
        // ... (rest of handleCapture and resetScan stay the same)
        setCapturedImage(imageSrc)
        setIsAnalyzing(true)
        try {
            const diagnosis = await detectDisease(imageSrc)
            setResult(diagnosis)
        } finally {
            setIsAnalyzing(false)
        }
    }

    const resetScan = () => {
        setCapturedImage(null)
        setResult(null)
    }

    if (capturedImage && result) {
        return (
            <div className="flex flex-col min-h-screen p-6 pb-24 animate-in slide-in-from-bottom-10 duration-500">
                <div className="relative w-full h-64 rounded-3xl overflow-hidden shadow-xl mb-6 shrink-0">
                    <Image src={capturedImage} alt="Scanned Crop" fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                        <span className="text-white font-medium bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-sm border border-white/20">
                            {new Date().toLocaleDateString()}
                        </span>
                    </div>
                </div>

                <div className="bg-card rounded-3xl p-6 shadow-lg border border-border/50 flex-1">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-emerald-600">
                                {result.diseaseName}
                            </h2>
                            <div className="flex items-center gap-2 mt-2">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                          ${result.severity === 'high' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                                    {result.severity === 'high' ? <AlertTriangle className="w-3 h-3 mr-1" /> : <CheckCircle className="w-3 h-3 mr-1" />}
                                    {t('severity')}: {result.severity}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                    {(result.confidence * 100).toFixed(0)}% {t('confidence')}
                                </span>
                            </div>
                        </div>
                    </div>

                    <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                        {result.description}
                    </p>

                    <div className="space-y-4">
                        <h3 className="font-semibold text-foreground flex items-center">
                            {t('treatment')}
                        </h3>
                        <ul className="space-y-3">
                            {result.treatment.map((step, i) => (
                                <li key={i} className="flex gap-3 text-sm text-foreground/80 bg-secondary/50 p-3 rounded-xl">
                                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold">
                                        {i + 1}
                                    </span>
                                    {step}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <Button onClick={resetScan} className="w-full mt-8" size="lg">
                        {t('scan_another')} <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className="flex flex-col h-full p-6">
            <div className="mb-6 mt-2">
                <h1 className="text-3xl font-bold text-foreground">{t('diagnosis')}</h1>
                <p className="text-muted-foreground mt-1">{t('ai_doctor')}</p>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center">
                {isAnalyzing ? (
                    <div className="flex flex-col items-center justify-center animate-pulse">
                        <div className="h-48 w-48 rounded-full bg-primary/5 flex items-center justify-center relative">
                            <div className="absolute inset-0 rounded-full border-4 border-t-primary border-r-transparent border-b-primary/30 border-l-transparent animate-spin" />
                            <Loader2 className="h-16 w-16 text-primary animate-pulse" />
                        </div>
                        <h3 className="mt-8 text-xl font-semibold text-primary">{t('analyzing')}</h3>
                        <p className="text-sm text-muted-foreground mt-2">{t('identifying')}</p>
                    </div>
                ) : (
                    <CameraInterface onCapture={handleCapture} />
                )}
            </div>
        </div>
    )
}
