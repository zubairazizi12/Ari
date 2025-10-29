"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Hero() {
  const { t } = useLanguage()

  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const scrollToServices = () => {
    const element = document.getElementById("services")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative pt-12 lg:pt-14">
      <div className="relative h-[180px] sm:h-[220px] md:h-[280px] lg:h-[320px] overflow-hidden">
        <img
          src="/ariana-cargo-cover-orange-blue.jpg"
          alt="Ariana Cargo Cover"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-background" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-12 sm:-mt-14 md:-mt-16 lg:-mt-20">
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 sm:gap-6">
            <div className="relative shrink-0">
              <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 rounded-full border-4 border-background bg-white shadow-2xl overflow-hidden">
                <img
                  src="/ariana-cargo-company-logo-blue-orange.jpg"
                  alt="Ariana Cargo Logo"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="flex-1 pb-4 sm:pb-6 text-center sm:text-right w-full">
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2 text-balance">
                {t.companyName}
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-3 text-pretty px-2 sm:px-0">
                {t.heroSubtitle}
              </p>

              <div className="flex flex-wrap justify-center sm:justify-start gap-2 sm:gap-3 text-xs text-muted-foreground mb-4">
                <div className="flex items-center gap-1.5 bg-muted/50 px-2.5 py-1 rounded-full">
                  <span className="font-bold text-primary">15+</span>
                  <span>{t.yearsExperience}</span>
                </div>
                <div className="flex items-center gap-1.5 bg-muted/50 px-2.5 py-1 rounded-full">
                  <span className="font-bold text-accent">150+</span>
                  <span>{t.countries}</span>
                </div>
                <div className="flex items-center gap-1.5 bg-muted/50 px-2.5 py-1 rounded-full">
                  <span className="font-bold text-primary">99.8%</span>
                  <span>{t.satisfaction}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
                <Button
                  size="default"
                  className="bg-primary hover:bg-primary/90 text-white w-full sm:w-auto shadow-lg"
                  onClick={scrollToContact}
                >
                  {t.getQuote}
                  <ArrowRight className="mr-2 h-4 w-4" />
                </Button>
                <Button
                  size="default"
                  className="bg-accent hover:bg-accent/90 text-white w-full sm:w-auto shadow-lg"
                  onClick={scrollToServices}
                >
                  {t.learnMore}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mt-6 sm:mt-8 mb-8 sm:mb-12">
          {[
            {
              title: t.services,
              description: "خدمات حمل و نقل بین‌المللی",
              icon: "🚢",
            },
            {
              title: t.about,
              description: "بیش از 15 سال تجربه",
              icon: "⭐",
            },
            {
              title: t.contact,
              description: "پشتیبانی 24/7",
              icon: "📞",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-4 sm:p-5 bg-card border border-border rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <div className="text-2xl sm:text-3xl mb-2">{item.icon}</div>
              <h3 className="text-sm sm:text-base font-bold text-foreground mb-1.5">{item.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
