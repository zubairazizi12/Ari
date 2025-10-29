"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Package } from "lucide-react"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useLanguage } from "@/lib/language-context"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { t } = useLanguage()

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMenuOpen(false)
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-12 lg:h-14">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <Package className="h-5 w-5 lg:h-6 lg:w-6 text-white" />
            </div>
            <span className="text-lg lg:text-xl font-bold text-primary">{t.companyName}</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-6">
            <button
              onClick={() => scrollToSection("services")}
              className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
            >
              {t.services}
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
            >
              {t.about}
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
            >
              {t.contact}
            </button>
            <LanguageSwitcher />
            <Button
              onClick={() => scrollToSection("contact")}
              size="sm"
              className="bg-accent hover:bg-accent/90 text-white"
            >
              {t.getQuote}
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <LanguageSwitcher />
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-foreground" aria-label="Toggle menu">
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("services")}
                className="text-right py-2 text-muted-foreground hover:text-primary transition-colors font-medium"
              >
                {t.services}
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-right py-2 text-muted-foreground hover:text-primary transition-colors font-medium"
              >
                {t.about}
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-right py-2 text-muted-foreground hover:text-primary transition-colors font-medium"
              >
                {t.contact}
              </button>
              <Button
                onClick={() => scrollToSection("contact")}
                className="w-full bg-accent hover:bg-accent/90 text-white"
              >
                {t.getQuote}
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
