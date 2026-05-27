import Link from "next/link"
import { 
  Heart, 
  Stethoscope, 
  MapPin, 
  AlertTriangle, 
  Pill, 
  ShieldCheck,
  ArrowRight,
  Activity,
  Clock,
  Users
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const features = [
  {
    icon: Stethoscope,
    title: "AI Symptom Checker",
    description: "Describe your symptoms and get AI-powered analysis with possible conditions and severity assessment.",
    href: "/dashboard/symptoms",
    color: "text-primary"
  },
  {
    icon: MapPin,
    title: "Find Healthcare",
    description: "Discover nearby doctors, hospitals, and clinics with ratings and reviews from real patients.",
    href: "/dashboard/providers",
    color: "text-accent"
  },
  {
    icon: AlertTriangle,
    title: "Emergency Guides",
    description: "Step-by-step first aid instructions for emergencies - CPR, choking, fractures, and more.",
    href: "/dashboard/emergency",
    color: "text-destructive"
  },
  {
    icon: Pill,
    title: "Pharmacy & Delivery",
    description: "Find pharmacies and medical van services for home delivery of medicines and supplies.",
    href: "/dashboard/pharmacy",
    color: "text-chart-4"
  },
  {
    icon: ShieldCheck,
    title: "Medical Tools",
    description: "Recommendations for essential medical equipment every household should have.",
    href: "/dashboard/tools",
    color: "text-chart-2"
  },
  {
    icon: Clock,
    title: "Checkup Reminders",
    description: "Set reminders for routine checkups and never miss an important health appointment.",
    href: "/dashboard/reminders",
    color: "text-chart-5"
  }
]

const stats = [
  { value: "24/7", label: "AI Available" },
  { value: "100+", label: "Emergency Guides" },
  { value: "Instant", label: "Symptom Analysis" },
  { value: "Secure", label: "Data Protection" }
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Heart className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">MedCare</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="ghost">Dashboard</Button>
              </Link>
              <Link href="/dashboard/symptoms">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Activity className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Healthcare</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight text-balance">
              Your Personal Health Assistant
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed text-pretty">
              Get instant symptom analysis, find the best doctors nearby, access emergency guides, 
              and manage your health journey - all in one place.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/dashboard/symptoms">
                <Button size="lg" className="px-8">
                  Start Free <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/dashboard/emergency">
                <Button size="lg" variant="outline" className="px-8">
                  <AlertTriangle className="mr-2 h-4 w-4 text-destructive" />
                  Emergency Help
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-primary">{stat.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Everything You Need for Better Health
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Comprehensive healthcare tools powered by AI, designed to help you make informed decisions.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Link key={feature.title} href={feature.href}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer border-border hover:border-primary/30">
                  <CardHeader>
                    <feature.icon className={`h-10 w-10 ${feature.color}`} />
                    <CardTitle className="mt-4">{feature.title}</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="text-sm font-medium text-primary flex items-center">
                      Learn more <ArrowRight className="ml-1 h-3 w-3" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Users className="h-12 w-12 text-primary-foreground mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground">
            Join Thousands Taking Control of Their Health
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Sign up today and get instant access to AI-powered health insights, 
            emergency guides, and personalized recommendations.
          </p>
          <div className="mt-10">
            <Link href="/dashboard/symptoms">
              <Button size="lg" variant="secondary" className="px-8">
                Create Free Account <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Heart className="h-6 w-6 text-primary" />
              <span className="font-semibold text-foreground">MedCare</span>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Disclaimer: MedCare provides health information for educational purposes only. 
              Always consult a healthcare professional for medical advice.
            </p>
            <div className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} MedCare
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
