"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Calendar,
  MapPin,
  Users,
  Trophy,
  Shield,
  Utensils,
  Music,
  Star,
  Clock,
  Sparkles,
  Heart,
  Award,
  ExternalLink,
  CheckCircle2,
} from "lucide-react"
import { useEffect, useRef } from "react"

export default function FreshersPartyLandingPage() {
  const heroRef = useRef<HTMLElement>(null)

  const MAP_URL = "https://maps.app.goo.gl/P6MJ4srEZesFfsP69?g_st=iwb"

  useEffect(() => {
    if (typeof window === "undefined") return

    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in")
        }
      })
    }, observerOptions)

    // Track which elements we observe so we can unobserve them precisely on cleanup
    const observed: Element[] = []
    const animatableElements =
      document.querySelectorAll(".fade-in-up, .fade-in-left, .fade-in-right, .stagger-children > *") || []

    animatableElements.forEach((el) => {
      observer.observe(el)
      observed.push(el)
    })

    return () => {
      // Unobserve each element first, then disconnect the observer
      observed.forEach((el) => {
        try {
          observer.unobserve(el)
        } catch (_) {
          // swallow in case element is already gone
        }
      })
      observer.disconnect()
    }
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <section id="hero" ref={heroRef} className="relative py-24 px-4 hero-gradient">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="text-base px-6 py-2 font-semibold">
                <Sparkles className="w-4 h-4 mr-2" />
                Organized by Student Union
              </Badge>

              <h1 className="text-6xl md:text-8xl font-black tracking-tight">
                <span className="text-gradient">FRESHER'S</span>
                <br />
                <span className="text-foreground">PARTY</span>
              </h1>

              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                A Safe and Exciting Welcome for the <span className="font-bold text-primary">Class of 2025</span>
              </p>

              <div className="inline-flex items-center gap-2 bg-accent/10 rounded-full px-6 py-3 border">
                <Heart className="w-5 h-5 text-accent fill-current" />
                <span className="text-lg font-medium">You bring the vibe, we bring the night</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Card className="p-4 bg-card/50 backdrop-blur border-primary/20 card-glow">
                <div className="flex items-center gap-3">
                  <Calendar className="w-6 h-6 text-primary" />
                  <div className="text-left">
                    <p className="font-semibold">September 12, 2025</p>
                    <p className="text-sm text-muted-foreground">Save the date</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-card/50 backdrop-blur border-primary/20 card-glow">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-6 h-6 text-primary" />
                    <div className="text-left">
                      <p className="font-semibold">Tilak Farm near S.P Ring Road</p>
                      <p className="text-sm text-muted-foreground">Premium venue</p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" asChild>
                    <a
                      href={MAP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open venue location in Google Maps"
                    >
                      View Map
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </Card>

              <Card className="p-4 bg-gradient-to-r from-accent/20 to-primary/20 backdrop-blur border-accent/30 card-glow">
                <div className="flex items-center gap-3">
                  <Trophy className="w-6 h-6 text-accent" />
                  <div className="text-left">
                    <p className="font-semibold">Mr., Mrs. & Miss Fresher's</p>
                    <p className="text-sm text-muted-foreground">Prize worth ₹11,000</p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="space-y-4">
              <Button
                size="lg"
                className="text-lg px-12 py-6 font-bold shadow-lg hover:shadow-xl transition-all btn-gradient border-0"
                asChild
              >
                <a href="https://form.jotform.com/252406614199460" target="_blank" rel="noopener noreferrer">
                  Participate in Fresher&apos;s Competition
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="event-pass" className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-10">
            <Badge variant="secondary" className="mb-3">
              Event Pass
            </Badge>
            <h2 className="text-3xl md:text-4xl font-black">Get Your Pass</h2>
            <p className="text-muted-foreground mt-2">
              One pass. Full access. Entry, DJ, games and refreshments included.
            </p>
          </div>

          <Card className="border-border/50 bg-card/70 backdrop-blur card-glow">
            <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <CardTitle className="text-2xl">Single Entry Pass</CardTitle>
                <CardDescription>Valid for one person. Includes entry + DJ + refreshments.</CardDescription>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-4xl font-semibold">₹599</span>
                <Badge variant="outline" className="gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  Booking opens soon
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <Separator />
              <ul className="grid gap-3 md:grid-cols-2">
                {[
                  "Fast e-pass via email",
                  "Access to DJ & Games",
                  "Unlimited Food & drinks",
                  "On-site security & medical",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Button disabled className="w-full sm:w-auto btn-gradient border-0">
                  Booking Opens Soon
                </Button>
                <Button variant="outline" className="w-full sm:w-auto bg-transparent">
                  How it works
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Remember to bring your valid college ID or the photograph fee receipt for entry. Follow all safety
                guidelines for a memorable experience.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">
              <Star className="w-4 h-4 mr-2" />
              Special Guest
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Meet Your Celebrity Host</h2>
            <Separator className="w-24 mx-auto" />
          </div>

          <Card className="overflow-hidden shadow-2xl card-glow">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="relative h-96 lg:h-auto">
                <img src="/raja-yadav-new.jpg" alt="Raja Yadav - Bihar Tarzan" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent lg:hidden" />
              </div>

              <CardContent className="p-8 lg:p-12 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="w-16 h-16 neon-ring">
                      <AvatarImage src="/raja-yadav-new.jpg" />
                      <AvatarFallback>RY</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-3xl font-black">RAJA YADAV</h3>
                      <p className="text-muted-foreground">Fitness Influencer & Youth Icon</p>
                    </div>
                  </div>

                  <p className="text-lg leading-relaxed">
                    Renowned fitness influencer who has inspired thousands of youngsters to adopt a healthy and
                    disciplined lifestyle. A true youth icon for health, positivity, and self-growth.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Card className="p-4 text-center bg-primary/5">
                    <div className="text-2xl font-bold text-primary">4M+</div>
                    <div className="text-sm text-muted-foreground">Instagram Followers</div>
                  </Card>
                  <Card className="p-4 text-center bg-accent/5">
                    <div className="text-2xl font-bold text-accent">400K+</div>
                    <div className="text-sm text-muted-foreground">YouTube Subscribers</div>
                  </Card>
                </div>

                <Card className="p-6 bg-muted/50 border-l-4 border-primary">
                  <blockquote className="italic text-lg">
                    "To have this energy, you have to practice every day. Run, wrestle, do yoga and then eat well."
                  </blockquote>
                  <footer className="mt-3 text-sm font-semibold text-primary">— Baba Ramdev, Yoga Guru</footer>
                </Card>
              </CardContent>
            </div>
          </Card>
        </div>
      </section>

      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">Why This Party is Special</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience the perfect blend of safety, entertainment, and unforgettable memories
            </p>
            <Separator className="w-24 mx-auto mt-6" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Safety First",
                description:
                  "Professional security, medical aid room with trained paramedic, CCTV surveillance, and strict entry protocols.",
              },
              {
                icon: Trophy,
                title: "Competitions & Prizes",
                description:
                  "Mr. & Mrs. Fresher competitions with ₹11,000 prize money, plus interactive games and activities.",
              },
              {
                icon: Utensils,
                title: "Multi-Cuisine Food",
                description:
                  "Italian, Chinese, and Indian cuisine from certified vendors with quality checks and fresh water.",
              },
              {
                icon: Music,
                title: "Live Entertainment",
                description:
                  "Professional anchor, live Q&A with Raja Yadav, meet & greet opportunities, and stage activities.",
              },
              {
                icon: Users,
                title: "Crowd Management",
                description:
                  "Strict capacity management, multiple entry points, professional security, and organized systems.",
              },
              {
                icon: Star,
                title: "VIP Experience",
                description:
                  "Dedicated meet & greet sessions, photo opportunities, and exclusive backstage access areas.",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 card-glow"
              >
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 p-3 rounded-full bg-primary/10 w-fit">
                    <feature.icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <Badge variant="outline" className="mb-6">
            Our Mission
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black mb-8">Setting New Standards</h2>
          <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
            To host a never-before freshers' party that not only welcomes new students but also sets a new standard for
            campus events with professional execution and unforgettable experiences.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Safety First", desc: "Secure environment for all", icon: Shield },
              { title: "Unforgettable", desc: "Dynamic and engaging", icon: Sparkles },
              { title: "Professional", desc: "Meticulous execution", icon: Award },
            ].map((item, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-all card-glow">
                <item.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Participation Section ===== */}
      <section id="participate" className="py-20 px-4 bg-muted/20">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-10">
            <Badge variant="outline" className="mb-4 text-base px-4 py-2">
              <Trophy className="w-4 h-4 mr-2" />
              Mrs. & Miss Fresher's 2025
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Are You Ready To Shine?</h2>
            <Separator className="w-24 mx-auto" />
          </div>

          <Card className="overflow-hidden">
            <CardContent className="p-6 md:p-10 space-y-6 text-pretty">
              <p className="text-lg leading-relaxed">
                Are you ready to shine? The Gandhinagar University Student Union proudly presents the highly anticipated
                <span className="font-semibold"> Mrs. & Miss Fresher's 2025!</span> This is your chance to showcase your
                talent, style, and wit in an unforgettable event.
              </p>
              <p className="text-lg leading-relaxed">
                We're looking for individuals who are not only confident and charismatic but also ready to have fun. The
                competition will feature a series of engaging games and a fashion round where your dress will be your
                ultimate statement.
              </p>
              <p className="text-lg leading-relaxed">
                The stakes are high, with a grand prize of <span className="font-semibold">₹11,000</span> on the line
                for the winner! But more than just the prize money, this is an opportunity to make new friends, create
                lasting memories, and be crowned the next Mrs. or Miss Fresher.
              </p>
              <p className="text-lg leading-relaxed">
                Don't miss out on this incredible opportunity. Fill out the form below to secure your spot. We can't
                wait to see you there!
              </p>
              <div className="text-right text-muted-foreground">
                Best regards,
                <br />
                Student Union
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="px-8 py-6 font-bold btn-gradient border-0" asChild>
                  <a href="https://form.jotform.com/252406614199460" target="_blank" rel="noopener noreferrer">
                    Participate Now
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="px-8 py-6 font-bold bg-transparent" asChild>
                  <a href="#hero">Learn More</a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Optional lightweight placeholder "form" anchor the button can jump to */}
          <div id="participation-form" className="mt-10">
            <Card className="bg-card/50">
              <CardHeader>
                <CardTitle>{"IMPORTANT NOTE"}</CardTitle>
                <CardDescription>
                  Only those can participate in the mrs. and miss freshers competition who have purchased the pass.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-muted-foreground">
                  If you already have a form link, share it with us and we’ll wire it to the Participate button.
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-r from-primary to-accent text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-6">Step On Stage This Fresher’s!</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Be part of the spotlight at Tilak Farm near S.P Ring Road. Confidence, charisma, and fun—this is your
            moment.
          </p>
          <Button size="lg" className="text-lg px-12 py-6 font-bold btn-gradient border-0" asChild>
            <a href="https://form.jotform.com/252406614199460" target="_blank" rel="noopener noreferrer">
              Participate in Mrs. & Miss Fresher's
            </a>
          </Button>
          <div className="mt-6 text-sm opacity-80">
            <Clock className="w-4 h-4 inline mr-2" />
            Limited slots. Bring your college ID on event day.
          </div>
        </div>
      </section>

      <footer className="py-12 px-4 bg-card border-t">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-4">
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <span className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                Student Union
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                September 12, 2025
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Tilak Farm near S.P Ring Road
              </span>
            </div>
            <Separator className="w-32 mx-auto" />
            <p className="text-sm text-muted-foreground">
              Remember to bring your valid college ID or the photograph fee receipt for entry. Follow all safety
              guidelines for a memorable experience.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
