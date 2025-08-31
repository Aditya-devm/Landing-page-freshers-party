"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CheckCircle2, Clock } from "lucide-react"

export function PassBookingSection() {
  return (
    <section id="passes" className="relative py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="mb-6 md:mb-8">
          <Badge className="bg-primary/20 text-primary" variant="secondary">
            Event Pass
          </Badge>
          <h2 className="mt-3 text-3xl md:text-4xl font-semibold text-balance">Get your Pass for the Night</h2>
          <p className="mt-2 text-muted-foreground max-w-2xl">
            One pass. Full access. Entry, DJ, games and refreshments included.
          </p>
        </div>

        <Card className="border-border/50 bg-card/70 backdrop-blur card-glow">
          <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle className="text-2xl">Single Entry Pass</CardTitle>
              <p className="text-sm text-muted-foreground">Valid for one person. Includes entry + DJ + refreshments.</p>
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
              <Button disabled className="w-full sm:w-auto">
                Booking Opens Soon
              </Button>
              <Button variant="outline" className="w-full sm:w-auto bg-transparent">
                How it works
              </Button>
            </div>

            <p className="text-xs text-muted-foreground">
              Remember to bring your valid college ID or the photo graph fee receipt for entry. Follow all safety
              guidelines for a memorable experience.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
