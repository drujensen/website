import Link from "next/link"
import { Card } from "@/components/ui/card"
import { getAllPosts } from "@/lib/posts"
import { ArrowLeft, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Blog - Dru Jensen",
  description: "Insights on software architecture, development practices, and technical leadership",
}

export default async function BlogPage() {
  const posts = await getAllPosts()

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8">
          <Button asChild variant="ghost" size="sm" className="mb-6">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
          <p className="text-lg text-muted-foreground">
            Thoughts on software architecture, development, and technical leadership
          </p>
        </div>

        <div className="space-y-6">
          {posts.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">No blog posts yet. Check back soon!</p>
            </Card>
          ) : (
            posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <Card className="p-6 hover:border-primary/50 transition-colors">
                  <div className="space-y-3">
                    <h2 className="text-2xl font-semibold hover:text-primary transition-colors">{post.title}</h2>
                    {post.description && <p className="text-muted-foreground leading-relaxed">{post.description}</p>}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </time>
                    </div>
                  </div>
                </Card>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
