'use client'

import { useState, useRef, useCallback } from "react"
import { Camera, Upload, X, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface CameraInterfaceProps {
    onCapture: (imageSrc: string) => void
}

export function CameraInterface({ onCapture }: CameraInterfaceProps) {
    const [isCameraActive, setIsCameraActive] = useState(false)
    const videoRef = useRef<HTMLVideoElement>(null)
    const [error, setError] = useState<string | null>(null)

    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: "environment" }
            })
            if (videoRef.current) {
                videoRef.current.srcObject = stream
                setIsCameraActive(true)
                setError(null)
            }
        } catch (err) {
            console.error("Camera access denied:", err)
            setError("Camera access denied. Please allow camera permissions or upload an image.")
        }
    }

    const stopCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream
            stream.getTracks().forEach(track => track.stop())
            videoRef.current.srcObject = null
            setIsCameraActive(false)
        }
    }

    const captureImage = useCallback(() => {
        if (videoRef.current) {
            const canvas = document.createElement("canvas")
            canvas.width = videoRef.current.videoWidth
            canvas.height = videoRef.current.videoHeight
            const ctx = canvas.getContext("2d")
            if (ctx) {
                ctx.drawImage(videoRef.current, 0, 0)
                const imageSrc = canvas.toDataURL("image/jpeg")
                stopCamera()
                onCapture(imageSrc)
            }
        }
    }, [onCapture])

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            const reader = new FileReader()
            reader.onloadend = () => {
                onCapture(reader.result as string)
            }
            reader.readAsDataURL(file)
        }
    }

    return (
        <div className="flex flex-col items-center justify-center w-full min-h-[60vh] bg-black/5 rounded-3xl overflow-hidden relative border-2 border-dashed border-primary/20">

            {isCameraActive ? (
                <div className="relative w-full h-full flex flex-col items-center bg-black">
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-8 flex gap-8 items-center z-10">
                        <Button variant="secondary" size="icon" onClick={stopCamera} className="rounded-full h-12 w-12 bg-white/20 backdrop-blur-md text-white border-none hover:bg-white/40">
                            <X className="h-6 w-6" />
                        </Button>
                        <button
                            onClick={captureImage}
                            className="h-20 w-20 rounded-full border-4 border-white bg-transparent flex items-center justify-center relative group"
                        >
                            <div className="h-16 w-16 rounded-full bg-white group-active:scale-90 transition-transform" />
                        </button>
                        <Button variant="secondary" size="icon" className="rounded-full h-12 w-12 bg-white/20 backdrop-blur-md text-white border-none hover:bg-white/40 opacity-0 pointer-events-none">
                            <RefreshCw className="h-6 w-6" />
                        </Button>
                    </div>
                </div>
            ) : (
                <div className="flex flex-col items-center p-8 text-center animate-in fade-in zoom-in duration-300">
                    <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                        <Camera className="h-10 w-10" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Scan Your Crop</h3>
                    <p className="text-muted-foreground mb-8 max-w-[250px]">
                        Take a clear photo of the affected leaf or plant part for instant diagnosis.
                    </p>

                    <div className="flex gap-4 w-full">
                        <Button onClick={startCamera} className="flex-1 h-12 text-base rounded-xl shadow-lg shadow-primary/20">
                            <Camera className="mr-2 h-5 w-5" /> Open Camera
                        </Button>
                        <div className="relative">
                            <input
                                type="file"
                                accept="image/*"
                                className="absolute inset-0 opacity-0 cursor-pointer w-full"
                                onChange={handleFileUpload}
                            />
                            <Button variant="outline" className="h-12 w-12 rounded-xl border-2">
                                <Upload className="h-5 w-5 opacity-50" />
                            </Button>
                        </div>
                    </div>
                    {error && (
                        <p className="text-destructive text-sm mt-4 bg-destructive/10 px-4 py-2 rounded-lg">{error}</p>
                    )}
                </div>
            )}
        </div>
    )
}
