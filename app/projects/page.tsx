import { Github, Star, GitFork, ExternalLink } from "lucide-react"

const projects = [
  {
    name: "Amber Framework",
    repo: "amberframework/amber",
    url: "https://github.com/amberframework/amber",
    description:
      "A Crystal web framework that makes building applications fast, simple, and enjoyable. Get started with quick prototyping, less bugs, and blazing fast performance.",
    language: "Crystal",
    stars: "2.6k",
    forks: "201",
    featured: true,
  },
  {
    name: "Granite ORM",
    repo: "amberframework/granite",
    url: "https://github.com/amberframework/granite",
    description: "ORM Model with Adapters for mysql, pg, sqlite in the Crystal Language.",
    language: "Crystal",
    stars: "307",
    forks: "88",
  },
  {
    name: "Fib Performance Benchmark",
    repo: "drujensen/fib",
    url: "https://github.com/drujensen/fib",
    description: "Performance Benchmark of top Github languages",
    language: "Ruby",
    stars: "906",
    forks: "102",
  },
  {
    name: "AI Agent in Go",
    repo: "drujensen/aiagent",
    url: "https://github.com/drujensen/aiagent",
    description: "Build an AI Agent using Go Language",
    language: "Go",
    stars: "2",
    forks: "0",
  },
  {
    name: "EvolveNet Go",
    repo: "drujensen/evolvenet-go",
    url: "https://github.com/drujensen/evolvenet-go",
    description: "Go version of evolvenet. Evolutionary Strategy for training a neural network",
    language: "Go",
    stars: "0",
    forks: "0",
  },
  {
    name: "Eater-One",
    repo: "drujensen/eater-one",
    url: "https://github.com/drujensen/eater-one",
    description: "Modifications to the Ben Eater's C6502 Breadboard Project to add a Keyboard and Monitor.",
    language: "Assembly",
    stars: "0",
    forks: "0",
  },
]

const languageColors: Record<string, string> = {
  Crystal: "bg-black text-white",
  Ruby: "bg-red-600 text-white",
  Go: "bg-cyan-500 text-black",
  Assembly: "bg-gray-600 text-white",
}

export default function ProjectsPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4 text-balance">Open Source Projects</h1>
        <p className="text-lg text-muted-foreground text-pretty">
          A collection of my open source contributions and personal projects. Co-Creator of the Amber Framework for
          Crystal.
        </p>
        <a
          href="https://github.com/drujensen"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-4 text-primary hover:underline"
        >
          <Github className="w-5 h-5" />
          View all on GitHub
        </a>
      </div>

      <div className="space-y-6">
        {projects.map((project) => (
          <article
            key={project.repo}
            className={`border rounded-lg p-6 hover:shadow-lg transition-shadow ${
              project.featured ? "border-primary bg-card" : "border-border"
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {project.featured && (
                    <span className="px-2 py-1 text-xs font-semibold bg-primary text-primary-foreground rounded">
                      Featured
                    </span>
                  )}
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-2xl font-bold hover:text-primary transition-colors inline-flex items-center gap-2"
                  >
                    {project.name}
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{project.repo}</p>
              </div>
            </div>

            <p className="text-foreground mb-4 text-pretty">{project.description}</p>

            <div className="flex items-center gap-4 text-sm">
              <span className={`px-2 py-1 rounded text-xs font-medium ${languageColors[project.language]}`}>
                {project.language}
              </span>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Star className="w-4 h-4" />
                <span>{project.stars}</span>
              </div>
              {Number.parseInt(project.forks) > 0 && (
                <div className="flex items-center gap-1 text-muted-foreground">
                  <GitFork className="w-4 h-4" />
                  <span>{project.forks}</span>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 p-6 border border-border rounded-lg bg-muted/50">
        <h2 className="text-xl font-bold mb-2">About Amber Framework</h2>
        <p className="text-muted-foreground text-pretty">
          As co-creator of the Amber Framework, I've helped build one of the leading web frameworks for the Crystal
          programming language. Amber combines the speed of compiled languages with the elegance of Ruby-like syntax,
          making it perfect for building high-performance web applications with developer happiness in mind.
        </p>
      </div>
    </main>
  )
}
