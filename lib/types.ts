export interface Shop {
    id: string
    name: string
    address: string
    coordinates: { lat: number; lng: number }
    distance: string
    rating: number
    availableProducts: string[]
    phone: string
}
