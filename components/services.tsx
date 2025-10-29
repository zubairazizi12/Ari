"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Ship, Plane, Truck, Package, FileCheck, Shield } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Services() {
  const { t } = useLanguage()

  const services = [
    {
      icon: Plane,
      title: t.airFreight,
      description: t.airFreightDesc,
      bgColor: "bg-gradient-to-br from-[#FF8C42] to-[#FFA726]",
      iconBg: "bg-[#FF8C42]/20",
      iconColor: "text-[#FF8C42]",
      borderColor: "border-[#FF8C42]/30",
    },
    {
      icon: Ship,
      title: t.seaFreight,
      description: t.seaFreightDesc,
      bgColor: "bg-gradient-to-br from-[#4A90E2] to-[#64B5F6]",
      iconBg: "bg-[#4A90E2]/20",
      iconColor: "text-[#4A90E2]",
      borderColor: "border-[#4A90E2]/30",
    },
    {
      icon: Truck,
      title: t.landTransport,
      description: t.landTransportDesc,
      bgColor: "bg-gradient-to-br from-[#FF8C42] to-[#FFA726]",
      iconBg: "bg-[#FF8C42]/20",
      iconColor: "text-[#FF8C42]",
      borderColor: "border-[#FF8C42]/30",
    },
    {
      icon: Package,
      title: t.warehousing,
      description: t.warehousingDesc,
      bgColor: "bg-gradient-to-br from-[#4A90E2] to-[#64B5F6]",
      iconBg: "bg-[#4A90E2]/20",
      iconColor: "text-[#4A90E2]",
      borderColor: "border-[#4A90E2]/30",
    },
    {
      icon: FileCheck,
      title: t.customsClearance,
      description: t.customsClearanceDesc,
      bgColor: "bg-gradient-to-br from-[#FF8C42] to-[#FFA726]",
      iconBg: "bg-[#FF8C42]/20",
      iconColor: "text-[#FF8C42]",
      borderColor: "border-[#FF8C42]/30",
    },
    {
      icon: Shield,
      title: t.insurance,
      description: t.insuranceDesc,
      bgColor: "bg-gradient-to-br from-[#4A90E2] to-[#64B5F6]",
      iconBg: "bg-[#4A90E2]/20",
      iconColor: "text-[#4A90E2]",
      borderColor: "border-[#4A90E2]/30",
    },
  ]

  return (
    <section id="services" className="py-16 md:py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#FF8C42] rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-[#4A90E2] rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3 text-balance">{t.servicesTitle}</h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            {t.servicesSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className={`group overflow-hidden border-2 ${service.borderColor} hover:shadow-2xl hover:scale-105 transition-all duration-300 ${service.bgColor}`}
              >
                <CardContent className="p-6 relative">
                  <div
                    className={`mb-4 inline-flex p-4 ${service.iconBg} rounded-xl group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className={`h-10 w-10 ${service.iconColor}`} />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:scale-105 transition-transform">
                    {service.title}
                  </h3>
                  <p className="text-sm text-white/90 leading-relaxed">{service.description}</p>

                  <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-bl-full" />
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
