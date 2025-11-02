import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "Swiss Manufacturing Website",
    description: "Modern corporate website with product catalog and multilingual support for a Swiss precision engineering company.",
    tags: ["Next.js", "TypeScript", "E-Commerce"],
    image: "/placeholder-project-1.jpg",
  },
  {
    id: 2,
    title: "Local Restaurant Platform",
    description: "Online ordering system with reservation management and menu administration for a Zurich restaurant chain.",
    tags: ["React", "Node.js", "Payment Integration"],
    image: "/placeholder-project-2.jpg",
  },
  {
    id: 3,
    title: "Medical Practice Portal",
    description: "Patient portal with appointment booking, secure messaging, and document management for healthcare providers.",
    tags: ["Next.js", "Security", "GDPR Compliant"],
    image: "/placeholder-project-3.jpg",
  },
  {
    id: 4,
    title: "Swiss Retail E-Commerce",
    description: "Full-featured online store with inventory management, Swiss payment methods, and logistics integration.",
    tags: ["Shopify", "Custom Development", "API Integration"],
    image: "/placeholder-project-4.jpg",
  },
  {
    id: 5,
    title: "Financial Services Dashboard",
    description: "Client portal for financial advisors with real-time data visualization and reporting capabilities.",
    tags: ["React", "Data Visualization", "Security"],
    image: "/placeholder-project-5.jpg",
  },
  {
    id: 6,
    title: "Tourism Booking Platform",
    description: "Multilingual booking system for Swiss tourism experiences with integrated payment and calendar management.",
    tags: ["Next.js", "i18n", "Booking System"],
    image: "/placeholder-project-6.jpg",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="bg-[#f7f7f7] py-16">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-5xl font-bold leading-tight text-[#231e2d]">
            Our Recent Projects
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-[#666666] max-w-2xl mx-auto">
            Discover how we have helped Swiss businesses succeed with tailored web and IT solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project) => (
            <Card key={project.id} className="flex flex-col shadow-sm border border-[#e0e0e0] hover:-translate-y-1 transition-transform duration-300">
              <CardHeader>
                <div className="aspect-video bg-gradient-to-br from-[#f093fb] to-[#f5576c] rounded-xl mb-4 flex items-center justify-center" aria-label={`${project.title} project preview`}>
                  <span className="text-white text-sm font-semibold">Project Preview</span>
                </div>
                <CardTitle className="text-xl">{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="default">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full gap-2" aria-label={`View ${project.title} case study`}>
                  View Case Study
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
