'use client'

import { useEffect, useState } from "react"
import { BookOpen, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getArticles, Article } from "@/lib/knowledge-service"
import { ArticleCard } from "@/components/learn/article-card"

const CATEGORIES = ["All", "Pest & Disease", "Best Practices", "Harvesting"]

export default function LearnPage() {
    const [articles, setArticles] = useState<Article[]>([])
    const [activeCategory, setActiveCategory] = useState("All")
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        async function load() {
            setIsLoading(true)
            const data = await getArticles()
            setArticles(data)
            setIsLoading(false)
        }
        load()
    }, [])

    const filteredArticles = activeCategory === "All"
        ? articles
        : articles.filter(a => a.category === activeCategory)

    return (
        <div className="flex flex-col min-h-screen p-6 pb-24">
            <div className="mb-6 mt-2">
                <h1 className="text-3xl font-bold text-foreground">Farming Guide</h1>
                <p className="text-muted-foreground mt-1">Expert knowledge for better yields</p>
            </div>

            {/* Category Filter */}
            <div className="flex overflow-x-auto pb-4 mb-2 gap-2 scrollbar-hide -mx-6 px-6">
                {CATEGORIES.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === cat
                            ? "bg-primary text-primary-foreground shadow-md"
                            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {isLoading ? (
                <div className="grid gap-6">
                    {[1, 2].map(i => (
                        <div key={i} className="h-64 rounded-2xl bg-muted/20 animate-pulse" />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col gap-6">
                    <div className="flex items-center justify-between px-2">
                        <div className="flex items-center gap-2">
                            <span className="flex h-2 w-2 rounded-full bg-primary" />
                            <span className="text-sm font-bold text-foreground">
                                {filteredArticles.length} Resources Found
                            </span>
                        </div>
                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                            <Filter className="h-4 w-4 mr-2" /> Filter
                        </Button>
                    </div>

                    <div className="grid gap-6">
                        {filteredArticles.map(article => (
                            <ArticleCard key={article.id} article={article} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}
