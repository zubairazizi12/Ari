"use client"

import { Package, Facebook, Twitter, Linkedin, Instagram, Youtube, MessageCircle, MapPin } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { Card, CardContent } from "@/components/ui/card"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-foreground text-background py-10 lg:py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-4 text-center">{t.officesTitle}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-6xl mx-auto">
            <Card className="bg-background/10 border-background/20 hover:bg-background/15 transition-colors">
              <CardContent className="p-3">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-sm text-background mb-0.5">{t.officeKabul}</h4>
                    <p className="text-xs text-background/80">{t.officeKabulAddress}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-background/10 border-background/20 hover:bg-background/15 transition-colors">
              <CardContent className="p-3">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-sm text-background mb-0.5">{t.officeHerat}</h4>
                    <p className="text-xs text-background/80">{t.officeHeratAddress}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-background/10 border-background/20 hover:bg-background/15 transition-colors">
              <CardContent className="p-3">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-sm text-background mb-0.5">{t.officeMazar}</h4>
                    <p className="text-xs text-background/80">{t.officeMazarAddress}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-background/10 border-background/20 hover:bg-background/15 transition-colors">
              <CardContent className="p-3">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-sm text-background mb-0.5">{t.officeDubai}</h4>
                    <p className="text-xs text-background/80">{t.officeDubaiAddress}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-bold mb-4 text-center">{t.socialTitle}</h3>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://facebook.com/arianacargo"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-background/10 hover:bg-background/20 rounded-lg transition-colors"
              aria-label={t.facebook}
            >
              <Facebook className="h-4 w-4" />
              <span className="text-sm font-medium">{t.facebook}</span>
            </a>
            <a
              href="https://twitter.com/arianacargo"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-background/10 hover:bg-background/20 rounded-lg transition-colors"
              aria-label={t.twitter}
            >
              <Twitter className="h-4 w-4" />
              <span className="text-sm font-medium">{t.twitter}</span>
            </a>
            <a
              href="https://instagram.com/arianacargo"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-background/10 hover:bg-background/20 rounded-lg transition-colors"
              aria-label={t.instagram}
            >
              <Instagram className="h-4 w-4" />
              <span className="text-sm font-medium">{t.instagram}</span>
            </a>
            <a
              href="https://linkedin.com/company/arianacargo"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-background/10 hover:bg-background/20 rounded-lg transition-colors"
              aria-label={t.linkedin}
            >
              <Linkedin className="h-4 w-4" />
              <span className="text-sm font-medium">{t.linkedin}</span>
            </a>
            <a
              href="https://youtube.com/@arianacargo"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-background/10 hover:bg-background/20 rounded-lg transition-colors"
              aria-label={t.youtube}
            >
              <Youtube className="h-4 w-4" />
              <span className="text-sm font-medium">{t.youtube}</span>
            </a>
            <a
              href="https://wa.me/93799123456"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-background/10 hover:bg-background/20 rounded-lg transition-colors"
              aria-label={t.whatsapp}
            >
              <MessageCircle className="h-4 w-4" />
              <span className="text-sm font-medium">{t.whatsapp}</span>
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-background/20 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Package className="h-5 w-5" />
            <span className="text-lg font-bold">{t.companyName}</span>
          </div>
          <p className="text-sm text-background/80">
            &copy; {new Date().getFullYear()} {t.companyName}. {t.allRightsReserved}
          </p>
        </div>
      </div>
    </footer>
  )
}
