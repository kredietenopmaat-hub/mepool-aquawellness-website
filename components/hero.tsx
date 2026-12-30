"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useEffect, useState } from "react"

// One temporary, opt-in campaign. Set enabled=false if the participating stock is sold out.
const WINTER_ACTION_ENABLED = true
// End of 13 January 2027, Europe/Brussels (CET).
const WINTER_ACTION_END = Date.parse("2027-01-14T00:00:00+01:00")

function WinterAction() {
  const [active, setActive] = useState(false)

  useEffect(() => {
    const refresh = () => setActive(WINTER_ACTION_ENABLED && Date.now() < WINTER_ACTION_END)
    refresh()
    const timer = window.setInterval(refresh, 60_000)
    return () => window.clearInterval(timer)
  }, [])

  if (!active) return null

  return (
    <section
      id="winteractie"
      aria-labelledby="winteractie-title"
      className="mb-12 scroll-mt-28 overflow-hidden rounded-2xl bg-[#163650] px-5 py-7 text-left text-white shadow-xl sm:px-8 sm:py-9 lg:scroll-mt-32"
    >
      <div className="mx-auto max-w-3xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#f4c27a] sm:text-sm">
          Winteractie · Nieuwe voorraad infraroodcabines
        </p>
        <h2 id="winteractie-title" className="font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
          Buiten is het koud. <span className="text-[#f4c27a]">Thuis wacht de warmte.</span>
        </h2>
        <p className="mt-4 text-xl font-bold text-white sm:text-2xl">
          Gratis levering &amp; standaardplaatsing
        </p>
        <p className="mt-3 text-base leading-relaxed text-white/90">
          Gun uzelf een warm moment van rust, alleen, met z&apos;n tweeën of samen. Ontdek onze nieuwe voorraad van 1-, 2- en 3–4-persoonsinfraroodcabines.
        </p>
        <div className="mt-6 grid items-center gap-5 rounded-xl border border-white/15 bg-white/5 p-3 sm:grid-cols-[minmax(0,200px)_1fr] sm:p-4">
          <video
            controls
            playsInline
            preload="none"
            poster="/videos/winteractie-taiyi-v4-poster.jpg"
            width={1080}
            height={1920}
            aria-label="Winteractie: de drie TAIYI-infraroodcabines"
            className="mx-auto aspect-[9/16] w-full max-w-[220px] rounded-lg bg-black object-contain"
          >
            <source src="/videos/winteractie-taiyi-v4.mp4" type="video/mp4" />
            Uw browser ondersteunt geen video. <a href="/videos/winteractie-taiyi-v4.mp4" className="underline">Bekijk de video</a>.
          </video>
          <div className="space-y-3">
            <h3 className="font-serif text-xl font-semibold text-[#f4c27a] sm:text-2xl">Blader door onze wintercollectie</h3>
            <p className="text-sm leading-relaxed text-white/90 sm:text-base">Ontdek in 20 seconden de TAIYI MP-6103 (1 persoon), MP-6203 (2 personen) en de ruime hoekcabine MP-6403.</p>
            <p className="text-xs leading-relaxed text-white/85">Productbeelden: AI-kleurreconstructies op basis van leveranciersbeelden. Kleur, uitvoering, capaciteit en beschikbaarheid te bevestigen.</p>
          </div>
        </div>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href="https://wa.me/32470246430?text=Hallo%20Tom%2C%20ik%20heb%20interesse%20in%20de%20winteractie%20voor%20infraroodcabines."
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#f4c27a] px-5 py-3 text-sm font-bold text-[#163650] hover:bg-[#ffda9d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Vraag uw offerte aan
          </a>
          <Link
            href="/afspraak"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-white/60 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Plan een showroombezoek
          </Link>
          <Link
            href="/producten#infrarood"
            className="inline-flex min-h-11 items-center justify-center rounded-md px-4 py-3 text-sm font-semibold text-white underline underline-offset-4 hover:text-[#f4c27a]"
          >
            Bekijk infraroodcabines
          </Link>
        </div>
        <p className="mt-5 text-xs leading-relaxed text-white/85 sm:text-sm">
          Bij aankoop van deelnemende modellen uit voorraad. Gratis levering en standaardplaatsing op een normaal bereikbare locatie binnen 30 km rijafstand vanaf onze showroom in Bonheiden. Langere afstanden, bijzonder transport en bijkomende werkzaamheden: vooraf afzonderlijke offerte. Geldig t/m 13 januari 2027, zolang de voorraad strekt.
        </p>
      </div>
    </section>
  )
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 lg:pt-20">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/pool-hero.jpg"
          alt="Luxe zwembad bij avondschemering"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>
      
      {/* Water wave pattern overlay */}
      <div className="absolute inset-0 opacity-30">
        <svg className="absolute bottom-0 w-full h-64" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path
            fill="currentColor"
            className="text-accent/20"
            d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <WinterAction />
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Premium Zwembad & Wellness Specialist
          </div>

          {/* Heading */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-foreground leading-tight mb-6 text-balance">
            Perfecte harmonie tussen water en welzijn
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed text-pretty">
            AquaWellness brengt luxe en comfort naar uw thuis met professioneel zwembadonderhoud, warmtepompen en infrarood cabines. Ontdek de ultieme wellness ervaring.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild className="min-w-[200px]">
              <Link href="#contact">
                Vraag offerte aan
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="min-w-[200px]">
              <Link href="#diensten">
                Ontdek onze diensten
              </Link>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground mb-6">Vertrouwd door honderden tevreden klanten in België</p>
            <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
              <div className="text-center">
                <span className="block text-3xl font-serif font-semibold text-foreground">15+</span>
                <span className="text-sm text-muted-foreground">Jaar Ervaring</span>
              </div>
              <div className="text-center">
                <span className="block text-3xl font-serif font-semibold text-foreground">500+</span>
                <span className="text-sm text-muted-foreground">Projecten</span>
              </div>
              <div className="text-center">
                <span className="block text-3xl font-serif font-semibold text-foreground">100%</span>
                <span className="text-sm text-muted-foreground">Klanttevredenheid</span>
              </div>
              <div className="text-center">
                <span className="block text-3xl font-serif font-semibold text-foreground">24/7</span>
                <span className="text-sm text-muted-foreground">Service Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
