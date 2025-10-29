"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Phone, MapPin } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function Contact() {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="py-12 lg:py-16 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2 text-balance">{t.contactTitle}</h2>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto text-pretty">
            {t.contactSubtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-5 max-w-6xl mx-auto">
          {/* Left Column - Engineer and Contact Info */}
          <div className="lg:col-span-4 space-y-3">
            <div className="relative w-full max-w-[180px] mx-auto lg:mx-0">
              <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden">
                <Image
                  src="/ariana-cargo-young-engineer.jpg"
                  alt="Ariana Cargo Engineer"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="mt-2 text-center lg:text-left">
                <h3 className="font-bold text-sm text-foreground mb-0.5">{t.contactEngineerTitle}</h3>
                <p className="text-xs text-muted-foreground">{t.contactEngineerSubtitle}</p>
              </div>
            </div>

            <Card className="shadow-sm hover:shadow-md transition-all hover:bg-primary/5">
              <CardContent className="p-3">
                <div className="flex items-start gap-2.5">
                  <div className="p-1.5 bg-primary/10 rounded-md">
                    <Phone className="h-3.5 w-3.5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-xs text-foreground mb-0.5">{t.contactPhone}</h3>
                    <p className="text-xs text-muted-foreground">+93 (0) 799 123 456</p>
                    <p className="text-xs text-muted-foreground">+93 (0) 700 987 654</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm hover:shadow-md transition-all hover:bg-primary/5">
              <CardContent className="p-3">
                <div className="flex items-start gap-2.5">
                  <div className="p-1.5 bg-primary/10 rounded-md">
                    <Mail className="h-3.5 w-3.5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-xs text-foreground mb-0.5">{t.contactEmail}</h3>
                    <p className="text-xs text-muted-foreground">info@arianacargo.com</p>
                    <p className="text-xs text-muted-foreground">support@arianacargo.com</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm hover:shadow-md transition-all hover:bg-primary/5">
              <CardContent className="p-3">
                <div className="flex items-start gap-2.5">
                  <div className="p-1.5 bg-primary/10 rounded-md">
                    <MapPin className="h-3.5 w-3.5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-xs text-foreground mb-0.5">{t.contactAddress}</h3>
                    <p className="text-xs text-muted-foreground">{t.contactAddressLine1}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Contact Form */}
          <Card className="lg:col-span-8 shadow-sm">
            <CardContent className="p-4 lg:p-5">
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label htmlFor="name" className="text-xs font-medium text-foreground">
                      {t.contactFormName}
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder={t.contactFormNamePlaceholder}
                      className="h-8 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="email" className="text-xs font-medium text-foreground">
                      {t.contactFormEmail}
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder={t.contactFormEmailPlaceholder}
                      className="h-8 text-sm"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label htmlFor="phone" className="text-xs font-medium text-foreground">
                      {t.contactFormPhone}
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder={t.contactFormPhonePlaceholder}
                      className="h-8 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="company" className="text-xs font-medium text-foreground">
                      {t.contactFormCompany}
                    </label>
                    <Input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder={t.contactFormCompanyPlaceholder}
                      className="h-8 text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="message" className="text-xs font-medium text-foreground">
                    {t.contactFormMessage}
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder={t.contactFormMessagePlaceholder}
                    rows={4}
                    className="text-sm resize-none"
                  />
                </div>

                <Button type="submit" size="sm" className="w-full sm:w-auto">
                  {t.contactFormSubmit}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
