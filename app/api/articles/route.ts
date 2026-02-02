import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url)
    const category = searchParams.get('category')
    const crop = searchParams.get('crop')

    try {
        let query = supabase.from('articles').select('*')

        if (category && category !== 'All') {
            query = query.eq('category', category)
        }

        if (crop) {
            query = query.contains('crop_types', [crop])
        }

        const { data, error } = await query.order('created_at', { ascending: false })

        if (error) throw error

        return NextResponse.json(data)
    } catch (error: any) {
        console.error('Articles API Error:', error)
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}
