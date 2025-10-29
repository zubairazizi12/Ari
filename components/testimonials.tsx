"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Supply Chain Director",
    company: "Global Auto Corp",
    image: "/professional-woman-portrait.png",
    content:
      "Outstanding service! They handled our automotive parts shipment with exceptional care and delivered ahead of schedule. The real-time tracking gave us complete peace of mind.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Operations Manager",
    company: "Tech Solutions Ltd",
    image: "/professional-asian-man-portrait.png",
    content:
      "We've been working with them for 3 years now. Their air freight service is unmatched in speed and reliability. Highly recommended for time-sensitive shipments.",
    rating: 5,
  },
  {
    name: "Emma Rodriguez",
    role: "Logistics Coordinator",
    company: "MediCare International",
    image: "/professional-woman-portrait-hispanic.jpg",
    content:
      "Temperature-controlled pharmaceutical shipping requires expertise and precision. They exceeded our expectations with their specialized handling and documentation.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Client Testimonials
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Hear what our clients say about our services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative overflow-hidden hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <Quote className="h-10 w-10 text-primary/20 mb-4" />
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6 italic">{testimonial.content}</p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
                  />
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
