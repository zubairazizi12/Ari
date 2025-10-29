"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar, Package } from "lucide-react"

const projects = [
  {
    title: "Automotive Parts Export",
    client: "Global Auto Corp",
    route: "Germany → USA",
    date: "March 2024",
    weight: "45 Tons",
    image: "/automotive-parts-cargo-container.jpg",
    tags: ["Ocean Freight", "Customs Clearance"],
  },
  {
    title: "Electronics Distribution",
    client: "Tech Solutions Ltd",
    route: "China → Europe",
    date: "February 2024",
    weight: "12 Tons",
    image: "/electronics-air-cargo-shipping.jpg",
    tags: ["Air Freight", "Express"],
  },
  {
    title: "Pharmaceutical Delivery",
    client: "MediCare International",
    route: "India → Middle East",
    date: "January 2024",
    weight: "8 Tons",
    image: "/pharmaceutical-temperature-controlled-cargo.jpg",
    tags: ["Temperature Controlled", "Air Freight"],
  },
  {
    title: "Industrial Equipment",
    client: "Manufacturing Pro",
    route: "USA → Australia",
    date: "December 2023",
    weight: "120 Tons",
    image: "/heavy-industrial-equipment-cargo-ship.jpg",
    tags: ["Ocean Freight", "Heavy Cargo"],
  },
  {
    title: "Fashion & Textiles",
    client: "Style Brands Inc",
    route: "Italy → Asia",
    date: "November 2023",
    weight: "25 Tons",
    image: "/fashion-textiles-cargo-warehouse.jpg",
    tags: ["Ocean Freight", "Warehousing"],
  },
  {
    title: "Food & Beverage",
    client: "Global Foods Co",
    route: "Brazil → Europe",
    date: "October 2023",
    weight: "60 Tons",
    image: "/food-beverage-refrigerated-cargo-container.jpg",
    tags: ["Refrigerated", "Ocean Freight"],
  },
]

export function Portfolio() {
  return (
    <section id="portfolio" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Recent Projects
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Showcasing our successful cargo deliveries across the globe
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:bg-primary/5"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex gap-2 flex-wrap">
                    {project.tags.map((tag, i) => (
                      <Badge key={i} variant="secondary" className="bg-background/80 backdrop-blur-sm">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">{project.client}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>{project.route}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span>{project.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Package className="h-4 w-4 text-primary" />
                    <span>{project.weight}</span>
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
