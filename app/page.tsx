import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Code2, Database, Layers } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-24 md:py-32">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-12">
            <div className="flex-1 space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">Dru Jensen</h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl text-balance">
                Principal Architect specializing in software development and system design
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Button asChild size="lg">
                  <Link href="/blog">
                    Read My Blog <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/projects">View Projects</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href="https://linkedin.com/in/drujensen" target="_blank" rel="noopener noreferrer">
                    LinkedIn Profile
                  </a>
                </Button>
              </div>
            </div>
            <div className="flex-shrink-0">
              <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden ring-4 ring-border">
                <Image src="/images/mugshot.png" alt="Dru Jensen" fill className="object-cover" priority />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-16 md:py-24">
          <h2 className="text-3xl font-bold mb-8">About</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-muted-foreground leading-relaxed">
              With over 25 years of experience in software development, I specialize in architecting scalable systems
              and leading engineering teams. As a Principal Architect at Origence, I focus on designing robust software
              solutions that solve complex business problems.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mt-4">
              My expertise spans across system architecture, software engineering best practices, and technical
              leadership. I'm passionate about building elegant solutions and sharing knowledge with the development
              community.
            </p>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-16 md:py-24">
          <h2 className="text-3xl font-bold mb-12">Core Capabilities</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 space-y-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Layers className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">System Architecture</h3>
              <p className="text-muted-foreground leading-relaxed">
                Designing scalable, maintainable systems that stand the test of time and adapt to changing business
                needs.
              </p>
            </Card>

            <Card className="p-6 space-y-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Code2 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Software Development</h3>
              <p className="text-muted-foreground leading-relaxed">
                Full-stack development expertise with a focus on clean code, best practices, and engineering excellence.
              </p>
            </Card>

            <Card className="p-6 space-y-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Database className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Technical Leadership</h3>
              <p className="text-muted-foreground leading-relaxed">
                Guiding engineering teams with strategic vision, mentorship, and hands-on technical direction.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section>
        <div className="max-w-5xl mx-auto px-6 py-16 md:py-24">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold">Read My Thoughts</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Explore my blog for insights on software architecture, development practices, and technical leadership.
            </p>
            <Button asChild size="lg">
              <Link href="/blog">
                View All Posts <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
