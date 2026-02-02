import Link from "next/link"
import Image from "next/image"
import { Clock, Tag } from "lucide-react"
import { Article } from "@/lib/knowledge-service"

export function ArticleCard({ article }: { article: Article }) {
    return (
        <Link href={`/learn/${article.id}`} className="group block h-full">
            <div className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border/50 h-full flex flex-col transition-all hover:shadow-md">
                <div className="relative h-40 w-full bg-secondary">
                    {article.imageUrl ? (
                        <Image
                            src={article.imageUrl}
                            alt={article.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex items-center justify-center h-full text-muted-foreground">No Image</div>
                    )}
                    <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-md font-medium">
                        {article.crop}
                    </div>
                </div>

                <div className="p-4 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs text-primary font-medium mb-2">
                        <Tag className="h-3 w-3" /> {article.category}
                    </div>

                    <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                        {article.title}
                    </h3>

                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">
                        {article.summary}
                    </p>

                    <div className="flex items-center text-xs text-muted-foreground mt-auto">
                        <Clock className="h-3 w-3 mr-1" />
                        {article.readTime} read
                    </div>
                </div>
            </div>
        </Link>
    )
}
