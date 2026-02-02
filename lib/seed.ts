import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
)

async function seed() {
    console.log('Seeding data...')

    // 1. Seed Diseases
    const { error: dError } = await supabase.from('diseases').upsert([
        {
            name: 'Maize_Leaf_Blight',
            scientific_name: 'Exserohilum turcicum',
            crops_affected: ['Maize'],
            symptoms: 'Large, cigar-shaped grey-green lesions on leaves.',
            treatment: 'Apply fungicides containing strobilurins. Rotate crops.',
            prevention: 'Use resistant varieties. Manage residue.'
        },
        {
            name: 'Maize_Streak_Virus',
            scientific_name: 'MSV',
            crops_affected: ['Maize'],
            symptoms: 'Broken yellow streaks along the veins of the leaves.',
            treatment: 'Apply systemic insecticides for leafhopper control. Early planting.',
            prevention: 'Use MSV resistant hybrids. Remove alternate hosts.'
        },
        {
            name: 'Healthy',
            scientific_name: 'N/A',
            crops_affected: ['All'],
            symptoms: 'Vibrant green leaves, strong stalks, no visible pests.',
            treatment: 'Continue regular fertilization and watering.',
            prevention: 'Regular scouting.'
        }
    ])
    if (dError) console.error('Diseases error:', dError)

    // 2. Seed Shops (Note: location needs to be handled via raw SQL or manual entry in dashboard for GEOGRAPHY type)
    // This is a simplified version for the seed script
    console.log('Please add shops via the Supabase SQL editor using the schema.sql examples.')

    // 3. Seed Articles
    const { error: aError } = await supabase.from('articles').upsert([
        {
            title: 'Managing Fall Armyworm',
            content: 'Fall Armyworm (Spodoptera frugiperda) is a major threat to maize production in Zimbabwe...',
            category: 'Pest & Disease',
            crop_types: ['Maize'],
            image_url: 'https://images.unsplash.com/photo-1628172825854-463234dfa86a'
        },
        {
            title: 'Optimal Planting Dates for Wheat',
            content: 'Early planting is crucial for winter wheat to ensure maximum yield before the summer rains...',
            category: 'Best Practices',
            crop_types: ['Wheat'],
            image_url: 'https://images.unsplash.com/photo-1544723049-74e2cd3cae89'
        }
    ])
    if (aError) console.error('Articles error:', aError)

    console.log('Seeding complete!')
}

seed()
