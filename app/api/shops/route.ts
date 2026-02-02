import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url)
    const lat = searchParams.get('lat')
    const lng = searchParams.get('lng')
    const radius = searchParams.get('radius') || '10' // km

    if (!lat || !lng) {
        return NextResponse.json({ error: 'Latitude and Longitude are required' }, { status: 400 })
    }

    try {
        // Use Supabase RPC for complex spatial queries (must be defined in schema.sql)
        // For simple spatial search, we can use raw SQL if available, or a specialized filter
        const { data, error } = await supabase
            .rpc('get_nearby_shops', {
                user_lat: parseFloat(lat),
                user_lng: parseFloat(lng),
                radius_km: parseFloat(radius)
            })

        if (error) throw error

        return NextResponse.json(data)
    } catch (error: any) {
        console.error('Shops API Error:', error)
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
