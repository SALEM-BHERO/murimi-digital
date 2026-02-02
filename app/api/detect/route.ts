import { NextRequest, NextResponse } from 'next/server'
import { aiService } from '@/lib/ai-server-service'
import { supabase } from '@/lib/supabase'

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData() as any
        const image = formData.get('image') as File
        const userId = formData.get('userId') as string
        const cropType = formData.get('cropType') as string

        if (!image) {
            return NextResponse.json({ error: 'No image provided' }, { status: 400 })
        }

        const buffer = Buffer.from(await image.arrayBuffer())

        // Run real AI detection
        const prediction = await aiService.detectDisease(buffer)

        // Save to Database history
        const { data, error } = await supabase
            .from('detections')
            .insert({
                user_id: userId || null,
                image_url: 'placeholder_url', // In a real app, upload to Supabase Storage first
                disease_name: prediction.diseaseName,
                confidence: prediction.confidence * 100,
                crop_type: cropType
            })
            .select()
            .single()

        if (error) console.error('DB Save Error:', error)

        // Get detailed disease info from the database
        const { data: diseaseInfo } = await supabase
            .from('diseases')
            .select('*')
            .eq('name', prediction.diseaseName)
            .single()

        return NextResponse.json({
            ...prediction,
            historyId: data?.id,
            details: diseaseInfo || {
                description: `Detected ${prediction.diseaseName}. Please consult an expert for detailed treatment.`,
                treatment: ['Isolate affected plants', 'Check for moisture levels', 'Monitor spread']
            }
        })

    } catch (error: any) {
        console.error('Detection API Error:', error)
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
