"use client"

import { useEffect, useState } from "react"
import { TrendingUp, Users, Package, Globe } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Stats() {
  const [isVisible, setIsVisible] = useState(false)
  const { t } = useLanguage()

  const stats = [
    {
      icon: Package,
      value: 50000,
      suffix: "+",
      label: t.deliveries,
      color: "text-primary",
      bgColor: "from-primary/10 to-primary/5",
    },
    {
      icon: Users,
      value: 15,
      suffix: "+",
      label: t.yearsExperience,
      color: "text-accent",
      bgColor: "from-accent/10 to-accent/5",
    },
    {
      icon: Globe,
      value: 150,
      suffix: "+",
      label: t.countries,
      color: "text-primary",
      bgColor: "from-primary/10 to-primary/5",
    },
    {
      icon: TrendingUp,
      value: 99.8,
      suffix: "%",
      label: t.satisfaction,
      color: "text-accent",
      bgColor: "from-accent/10 to-accent/5",
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("stats")
    if (element) {
      observer.observe(element)
    }

    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [])

  return (
    <section
      id="stats"
      className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-background via-muted/20 to-background relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
                className="text-center group"
                style={{
                  animation: isVisible ? `fadeInUp 0.6s ease-out ${index * 0.1}s both` : "none",
                }}
              >
                <div
                  className={`inline-flex p-3 sm:p-4 lg:p-5 bg-gradient-to-br ${stat.bgColor} border-2 border-border rounded-xl sm:rounded-2xl mb-3 sm:mb-4 group-hover:scale-110 group-hover:border-${stat.color.replace("text-", "")}/50 transition-all duration-300 shadow-lg`}
                >
                  <Icon className={`h-6 w-6 sm:h-8 sm:w-8 lg:h-10 lg:w-10 ${stat.color}`} />
                </div>
                <div
                  className={`text-2xl sm:text-3xl lg:text-5xl font-bold mb-1 sm:mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent`}
                >
                  {isVisible && <CountUp end={stat.value} suffix={stat.suffix} />}
                </div>
                <div className="text-xs sm:text-sm lg:text-base text-muted-foreground font-semibold px-1">
                  {stat.label}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function CountUp({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const duration = 2000
  const isDecimal = end % 1 !== 0

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const current = easeOutQuart * end

      setCount(current)

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationFrame)
  }, [end])

  return (
    <>
      {isDecimal ? count.toFixed(1) : Math.floor(count)}
      {suffix}
    </>
  )
}
