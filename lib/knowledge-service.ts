export interface Article {
    id: string
    title: string
    category: "Pest & Disease" | "Best Practices" | "Harvesting"
    crop: "Maize" | "Sorghum" | "Wheat"
    summary: string
    content: string
    readTime: string
    imageUrl?: string
}

export const MOCK_ARTICLES: Article[] = [
    {
        id: "1",
        title: "Combating Fall Armyworm in Maize",
        category: "Pest & Disease",
        crop: "Maize",
        summary: "Early detection and control methods for the devastating Fall Armyworm pest in Zimbabwe's corn fields.",
        content: "Fall Armyworm (FAW) is a persistent threat to maize production in Zimbabwe. To effectively manage it, farmers should: 1. Scout fields twice a week. 2. Look for 'window pane' damage on young leaves. 3. Use registered chemicals like Emamectin benzoate early in the morning when larvae are active. 4. Encourage natural predators like wasps and ants.",
        readTime: "5 min",
        imageUrl: "https://images.unsplash.com/photo-1628172825854-463234dfa86a?q=80&w=1000&auto=format&fit=crop"
    },
    {
        id: "2",
        title: "Best Sorghum Varieties for Region 5",
        category: "Best Practices",
        crop: "Sorghum",
        summary: "Choosing the right seed varieties for low-rainfall regions like Chiredzi and Beitbridge.",
        content: "In Region 4 and 5, sorghum is more reliable than maize. Varieties like Macia and SV-2 are popular for their drought tolerance. Ensure planting happens immediately after the first effective rains to maximize the short season. Spacing of 75cm between rows and 20cm within rows is recommended for optimal yield.",
        readTime: "3 min",
        imageUrl: "https://images.unsplash.com/photo-1596238864704-586df68393e9?q=80&w=1000&auto=format&fit=crop"
    },
    {
        id: "3",
        title: "Maximizing Winter Wheat Yields",
        category: "Best Practices",
        crop: "Wheat",
        summary: "Key irrigation and fertilization timings for Zimbabwe's winter wheat crop.",
        content: "For a successful winter wheat crop in Zimbabwe, irrigation management is critical. The most vital stages for watering are tillering and grain filling. Ensure you apply Top Dressing (AN/Urea) in two splits: half at 3 weeks and half at 6 weeks post-emergence. Monitor for leaf rust especially during humid periods.",
        readTime: "6 min",
        imageUrl: "https://images.unsplash.com/photo-1544723049-74e2cd3cae89?q=80&w=1000&auto=format&fit=crop"
    },
    {
        id: "4",
        title: "Safe Storage for Post-Harvest Success",
        category: "Harvesting",
        crop: "Maize",
        summary: "Protecting your harvest from weevils and moisture damage using localized storage techniques.",
        content: "Proper storage is just as important as the growing season. Use hermetic bags (like PICS bags) to prevent weevil infestation without heavy chemicals. Ensure grain moisture is below 12.5% before storage to prevent aflatoxin contamination. Keep storage areas clean and well-ventilated.",
        readTime: "4 min",
        imageUrl: "https://images.unsplash.com/photo-1530508943348-b8f90636fb43?q=80&w=1000&auto=format&fit=crop"
    }
]

interface DbArticle {
    id: string;
    title: string;
    category: "Pest & Disease" | "Best Practices" | "Harvesting";
    content: string;
    image_url?: string;
    crop_types?: string[];
}

export async function getArticles(category?: string): Promise<Article[]> {
    try {
        const url = new URL('/api/articles', window.location.origin)
        if (category) url.searchParams.append('category', category)

        const response = await fetch(url.toString())

        if (!response.ok) {
            throw new Error('Failed to fetch articles')
        }

        const data = await response.json()

        return data.map((item: DbArticle) => ({
            id: item.id,
            title: item.title,
            category: item.category,
            crop: (item.crop_types?.[0] as any) || 'Maize',
            summary: item.content.substring(0, 100) + '...',
            content: item.content,
            readTime: '5 min',
            imageUrl: item.image_url
        }))
    } catch (error) {
        console.error('getArticles failed, falling back to mock data:', error)
        return MOCK_ARTICLES
    }
}
