'use client'

import { useEffect, useState } from "react"
import { Search, MapPin, Phone, Star, Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getNearbyShops, MOCK_SHOPS } from "@/lib/shop-service"
import type { Shop } from "@/lib/types"

export default function ShopsPage() {
    const [shops, setShops] = useState<Shop[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState("")

    useEffect(() => {
        async function loadShops() {
            const data = await getNearbyShops()
            setShops(data)
            setIsLoading(false)
        }
        loadShops()
    }, [])

    const filteredShops = shops.filter(shop =>
        shop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        shop.availableProducts.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()))
    )

    return (
        <div className="flex flex-col min-h-screen pb-24">
            <div className="p-6">
                <div className="mb-6 mt-2">
                    <h1 className="text-3xl font-bold text-foreground">Shop Finder</h1>
                    <p className="text-muted-foreground mt-1">Locate nearby agrochemical dealers</p>
                </div>

                <div className="relative mb-6">
                    <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search for fertilizers, seeds..."
                        className="w-full h-12 pl-10 pr-4 rounded-xl border bg-card text-foreground focus:ring-2 focus:ring-primary focus:outline-none shadow-sm transition-all"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-48 bg-secondary/30 relative overflow-hidden mb-6 border-y border-border/50">
                <div className="absolute inset-0 flex items-center justify-center flex-col text-muted-foreground bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
                    <div className="h-10 w-10 bg-background rounded-full flex items-center justify-center shadow-lg text-primary mb-2">
                        <MapPin className="h-5 w-5" />
                    </div>
                    <p className="text-xs font-medium">Interactive Map (Leaflet Integration Pending)</p>
                </div>
                {/* Simulated Pins */}
                <div className="absolute top-1/2 left-1/3 bg-primary h-3 w-3 rounded-full ring-4 ring-primary/20 animate-pulse" />
                <div className="absolute top-1/4 right-1/4 bg-blue-500 h-3 w-3 rounded-full ring-4 ring-blue-500/20" />
            </div>

            <div className="px-6">

                {isLoading ?
                    <div className="space-y-4">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="h-40 rounded-2xl bg-muted/40 animate-pulse" />
                        ))}
                    </div>
                    :
                    <div className="grid gap-4">
                        {filteredShops.map((shop) => (
                            <div key={shop.id} className="bg-card rounded-2xl p-5 shadow-sm border border-border/50 transition-all hover:shadow-md">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h3 className="font-bold text-lg">{shop.name}</h3>
                                        <div className="flex items-center text-sm text-muted-foreground mt-1">
                                            <MapPin className="h-3 w-3 mr-1" />
                                            {shop.distance} • {shop.address}
                                        </div>
                                    </div>
                                    <div className="flex items-center bg-yellow-100 text-yellow-800 px-2 py-1 rounded-lg text-xs font-bold">
                                        <Star className="h-3 w-3 mr-1 fill-current" /> {shop.rating}
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2 my-3">
                                    {shop.availableProducts.map(prod => (
                                        <span key={prod} className="text-xs px-2 py-1 bg-secondary text-secondary-foreground rounded-md">
                                            {prod}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-3 mt-4">
                                    <Button variant="outline" className="flex-1 h-10 rounded-xl" size="sm">
                                        <Phone className="h-4 w-4 mr-2" /> Call
                                    </Button>
                                    <Button className="flex-1 h-10 rounded-xl" size="sm">
                                        <Navigation className="h-4 w-4 mr-2" /> Directions
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                }
            </div>
        </div>
    )
}
