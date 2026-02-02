import { Shop } from "./types"

export const MOCK_SHOPS: Shop[] = [
    {
        id: "1",
        name: "Windmill Fertilizer",
        address: "704 Stirling Rd, Workington, Harare",
        coordinates: { lat: -17.8428, lng: 31.0210 },
        distance: "1.2 km",
        rating: 4.8,
        availableProducts: ["Compound D", "Ammonium Nitrate", "Cotton Fert", "Gypsum"],
        phone: "+263 24 275 3900"
    },
    {
        id: "2",
        name: "ZFC Limited (Mbare)",
        address: "Mbare Musika, Harare",
        coordinates: { lat: -17.8596, lng: 31.0475 },
        distance: "3.5 km",
        rating: 4.5,
        availableProducts: ["Pesticides", "Herbicides", "Knapsack Sprayers", "Urea"],
        phone: "+263 24 262 0381"
    },
    {
        id: "3",
        name: "Farm-Vix Agrochemicals",
        address: "Cnr Samora Machel & 4th St, Harare",
        coordinates: { lat: -17.8280, lng: 31.0550 },
        distance: "2.1 km",
        rating: 4.6,
        availableProducts: ["Vegetable Seeds", "Fungicides", "Drippers", "Mulch"],
        phone: "+263 77 240 1234"
    },
    {
        id: "4",
        name: "Omnia Fertilizer Zim",
        address: "Westgate, Harare",
        coordinates: { lat: -17.7650, lng: 30.9500 },
        distance: "8.5 km",
        rating: 4.7,
        availableProducts: ["Speciality Fertilizers", "Liquid Nutrients", "Soil Analysis"],
        phone: "+263 24 245 4231"
    }
]

export async function getNearbyShops(): Promise<Shop[]> {
    try {
        // Get user location
        const coords = await new Promise<GeolocationCoordinates>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(
                (pos) => resolve(pos.coords),
                (err) => reject(err),
                { enableHighAccuracy: true }
            )
        })

        const response = await fetch(`/api/shops?lat=${coords.latitude}&lng=${coords.longitude}`)

        if (!response.ok) {
            throw new Error('Failed to fetch shops')
        }

        const data = await response.json()

        return data.map((item: any) => ({
            id: item.id,
            name: item.name,
            address: item.address,
            coordinates: { lat: item.latitude, lng: item.longitude },
            distance: `${item.distance_km.toFixed(1)} km`,
            rating: parseFloat(item.rating),
            availableProducts: item.available_products,
            phone: item.phone_number
        }))
    } catch (error) {
        console.error('getNearbyShops failed, falling back to mock data:', error)
        return MOCK_SHOPS
    }
}
