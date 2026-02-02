// This is a mock service. In the future, this will be replaced by TensorFlow.js

export interface DiagnosisResult {
    diseaseName: string
    confidence: number
    description: string
    treatment: string[]
    severity: "low" | "medium" | "high"
}

const MOCK_DISEASES: Record<string, DiagnosisResult> = {
    maize_blight: {
        diseaseName: "Northern Corn Leaf Blight",
        confidence: 0.94,
        description: "Fungal infection causing large, cigar-shaped grey-green lesions on leaves.",
        treatment: [
            "Apply fungicides containing strobilurins or triazoles.",
            "Rotate crops with non-host plants like soybeans.",
            "Use resistant maize varieties in future planting."
        ],
        severity: "high"
    },
    maize_healthy: {
        diseaseName: "Healthy Maize",
        confidence: 0.98,
        description: "The plant appears healthy with no visible signs of stress or disease.",
        treatment: ["Continue regular watering and monitoring."],
        severity: "low"
    }
}

export async function detectDisease(imageSrc: string): Promise<DiagnosisResult> {
    // Convert base64 to File object
    const res = await fetch(imageSrc)
    const blob = await res.blob()
    const file = new File([blob], 'scan.jpg', { type: 'image/jpeg' })

    const formData = new FormData()
    formData.append('image', file)

    const response = await fetch('/api/detect', {
        method: 'POST',
        body: formData
    })

    if (!response.ok) {
        throw new Error('Detection failed')
    }

    const data = await response.json()

    return {
        diseaseName: data.diseaseName,
        confidence: data.confidence,
        description: data.details.description,
        treatment: data.details.treatment,
        severity: data.severity
    }
}
