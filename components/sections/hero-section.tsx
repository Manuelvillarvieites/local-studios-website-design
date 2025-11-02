import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="bg-[#231e2d] text-white py-8 md:py-16">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center space-y-8 max-w-[900px] mx-auto">
          <Badge variant="glass" className="mb-2" aria-label="Swiss Quality Badge">
            Swiss Quality. Local Expertise.
          </Badge>

          <h1 className="text-2xl md:text-[1.875rem] lg:text-5xl font-bold leading-tight">
            Professional Web & IT Solutions for Swiss SMEs
          </h1>

          <p className="text-base md:text-lg leading-relaxed max-w-2xl">
            Empowering small and medium-sized Swiss companies with reliable,
            high-quality websites and IT solutions. Built with Swiss precision,
            backed by local support.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Button size="lg" className="gap-2" aria-label="Get Started with Local Studios">
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" aria-label="View Our Projects">
              View Projects
            </Button>
          </div>

          <div className="pt-8 flex flex-wrap justify-center gap-8">
            <div className="flex flex-col items-center bg-white rounded-2xl p-8 text-center min-w-[200px]">
              <span className="text-5xl md:text-6xl font-bold text-[#ff871e] mb-2" aria-label="Years of experience">5+</span>
              <span className="text-base text-[#231e2d]">Years Experience</span>
            </div>
            <div className="flex flex-col items-center bg-white rounded-2xl p-8 text-center min-w-[200px]">
              <span className="text-5xl md:text-6xl font-bold text-[#ff871e] mb-2" aria-label="Projects completed">50+</span>
              <span className="text-base text-[#231e2d]">Projects Completed</span>
            </div>
            <div className="flex flex-col items-center bg-white rounded-2xl p-8 text-center min-w-[200px]">
              <span className="text-5xl md:text-6xl font-bold text-[#ff871e] mb-2" aria-label="Happy clients">40+</span>
              <span className="text-base text-[#231e2d]">Happy Clients</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
