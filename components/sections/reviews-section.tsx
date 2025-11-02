import { Card, CardContent } from "@/components/ui/card"
import { Quote, Star } from "lucide-react"

const reviews = [
  {
    id: 1,
    name: "Andreas Müller",
    role: "CEO, Swiss Precision AG",
    content: "Local Studios transformed our online presence completely. Their attention to detail and understanding of Swiss business culture made the collaboration seamless. Highly recommended!",
    rating: 5,
    location: "Zürich",
  },
  {
    id: 2,
    name: "Sophie Dubois",
    role: "Owner, Restaurant Le Petit Bistro",
    content: "The online ordering system they built has increased our revenue by 40%. The team was professional, responsive, and delivered exactly what we needed. Merci beaucoup!",
    rating: 5,
    location: "Geneva",
  },
  {
    id: 3,
    name: "Dr. Hans Weber",
    role: "Medical Director, Gesundheitspraxis Bern",
    content: "Security and GDPR compliance were our top priorities. Local Studios delivered a patient portal that exceeds all requirements while being user-friendly. Excellent work!",
    rating: 5,
    location: "Bern",
  },
  {
    id: 4,
    name: "Maria Rossi",
    role: "Marketing Manager, Alpine Sports GmbH",
    content: "Working with Local Studios felt like having an in-house development team. They understood our vision and brought it to life with Swiss quality standards. Outstanding results!",
    rating: 5,
    location: "Lugano",
  },
]

export function ReviewsSection() {
  return (
    <section id="reviews" className="bg-white py-16">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-5xl font-bold leading-tight text-[#231e2d]">
            What Our Clients Say
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-[#666666] max-w-2xl mx-auto">
            Read testimonials from Swiss businesses who trust Local Studios for their digital success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {reviews.map((review) => (
            <Card key={review.id} className="relative border border-[#e0e0e0] shadow-sm">
              <CardContent className="pt-6 p-8">
                <div className="absolute top-4 right-4 text-[#ff871e] opacity-20">
                  <Quote className="h-12 w-12" aria-hidden="true" />
                </div>

                <div className="flex gap-1 mb-4" role="img" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-[#ff871e] text-[#ff871e]" aria-hidden="true" />
                  ))}
                </div>

                <p className="text-[#231e2d] text-base leading-relaxed mb-6 italic">
                  {review.content}
                </p>

                <div className="flex items-center justify-between border-t border-[#e0e0e0] pt-4">
                  <div>
                    <p className="font-bold text-[#231e2d]">{review.name}</p>
                    <p className="text-sm text-[#666666]">{review.role}</p>
                  </div>
                  <p className="text-sm text-[#666666]">{review.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
