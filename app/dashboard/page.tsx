import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { 
  Stethoscope, 
  MapPin, 
  AlertTriangle, 
  Pill, 
  ShieldCheck,
  Clock,
  ArrowRight,
  Activity,
  FileText,
  Bell
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const quickActions = [
  {
    icon: Stethoscope,
    title: "Check Symptoms",
    description: "AI-powered symptom analysis",
    href: "/dashboard/symptoms",
    color: "bg-primary/10 text-primary"
  },
  {
    icon: MapPin,
    title: "Find Doctor",
    description: "Nearby healthcare providers",
    href: "/dashboard/providers",
    color: "bg-accent/10 text-accent"
  },
  {
    icon: AlertTriangle,
    title: "Emergency Help",
    description: "First aid guides",
    href: "/dashboard/emergency",
    color: "bg-destructive/10 text-destructive"
  },
  {
    icon: Pill,
    title: "Pharmacy",
    description: "Medicine delivery",
    href: "/dashboard/pharmacy",
    color: "bg-chart-4/10 text-chart-4"
  }
]

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user?.id)
    .single()

  const { data: recentSessions } = await supabase
    .from("symptom_sessions")
    .select("id, symptoms, severity_level, created_at")
    .order("created_at", { ascending: false })
    .limit(3)

  const { data: upcomingReminders } = await supabase
    .from("checkup_reminders")
    .select("id, title, due_date, is_completed")
    .eq("is_completed", false)
    .order("due_date", { ascending: true })
    .limit(3)

  const displayName = profile?.full_name || user?.email?.split("@")[0] || "there"
  const firstName = displayName.split(" ")[0]

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Welcome back, {firstName}!
          </h1>
          <p className="text-muted-foreground mt-1">
            How are you feeling today? Let&apos;s take care of your health.
          </p>
        </div>
        <Link href="/dashboard/symptoms">
          <Button size="lg">
            <Stethoscope className="mr-2 h-5 w-5" />
            Start Health Check
          </Button>
        </Link>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((action) => (
          <Link key={action.href} href={action.href}>
            <Card className="h-full hover:shadow-md transition-shadow cursor-pointer border-border hover:border-primary/30">
              <CardContent className="p-4 flex flex-col items-center text-center">
                <div className={`p-3 rounded-full ${action.color} mb-3`}>
                  <action.icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-foreground">{action.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{action.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Health Checks */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                Recent Health Checks
              </CardTitle>
              <CardDescription>Your recent symptom analyses</CardDescription>
            </div>
            <Link href="/dashboard/symptoms">
              <Button variant="ghost" size="sm">
                View all <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {recentSessions && recentSessions.length > 0 ? (
              <div className="space-y-3">
                {recentSessions.map((session) => (
                  <div
                    key={session.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {session.symptoms?.slice(0, 2).join(", ")}
                        {session.symptoms?.length > 2 && ` +${session.symptoms.length - 2} more`}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(session.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    {session.severity_level && (
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        session.severity_level === "high" ? "bg-destructive/10 text-destructive" :
                        session.severity_level === "medium" ? "bg-chart-4/10 text-chart-4" :
                        "bg-accent/10 text-accent"
                      }`}>
                        {session.severity_level}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Stethoscope className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                <p className="text-muted-foreground">No health checks yet</p>
                <Link href="/dashboard/symptoms">
                  <Button variant="link" className="mt-2">
                    Start your first check
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Upcoming Reminders */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-chart-5" />
                Upcoming Reminders
              </CardTitle>
              <CardDescription>Scheduled health checkups</CardDescription>
            </div>
            <Link href="/dashboard/reminders">
              <Button variant="ghost" size="sm">
                Manage <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {upcomingReminders && upcomingReminders.length > 0 ? (
              <div className="space-y-3">
                {upcomingReminders.map((reminder) => {
                  const dueDate = new Date(reminder.due_date)
                  const today = new Date()
                  const diffDays = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
                  const isOverdue = diffDays < 0
                  const isSoon = diffDays <= 7 && diffDays >= 0

                  return (
                    <div
                      key={reminder.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                    >
                      <div className="flex items-center gap-3">
                        <Clock className={`h-5 w-5 ${
                          isOverdue ? "text-destructive" :
                          isSoon ? "text-chart-4" :
                          "text-muted-foreground"
                        }`} />
                        <div>
                          <p className="text-sm font-medium text-foreground">{reminder.title}</p>
                          <p className="text-xs text-muted-foreground">
                            {dueDate.toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        isOverdue ? "bg-destructive/10 text-destructive" :
                        isSoon ? "bg-chart-4/10 text-chart-4" :
                        "bg-muted text-muted-foreground"
                      }`}>
                        {isOverdue ? "Overdue" : isSoon ? `${diffDays}d left` : dueDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </span>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <Clock className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                <p className="text-muted-foreground">No reminders set</p>
                <Link href="/dashboard/reminders">
                  <Button variant="link" className="mt-2">
                    Add a reminder
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Emergency Banner */}
      <Card className="bg-destructive/5 border-destructive/20">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-destructive/10">
                <AlertTriangle className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Emergency First Aid</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Access step-by-step emergency guides for CPR, choking, bleeding, and more.
                </p>
              </div>
            </div>
            <Link href="/dashboard/emergency">
              <Button variant="destructive">
                View Emergency Guides
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Bottom Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6 flex items-start gap-4">
            <div className="p-3 rounded-full bg-chart-2/10">
              <ShieldCheck className="h-6 w-6 text-chart-2" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Medical Tools</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Essential equipment recommendations for your home.
              </p>
              <Link href="/dashboard/tools">
                <Button variant="link" className="px-0 mt-2">
                  Browse tools <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-start gap-4">
            <div className="p-3 rounded-full bg-chart-4/10">
              <Pill className="h-6 w-6 text-chart-4" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Pharmacy Finder</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Find pharmacies and medical delivery services nearby.
              </p>
              <Link href="/dashboard/pharmacy">
                <Button variant="link" className="px-0 mt-2">
                  Find pharmacy <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-start gap-4">
            <div className="p-3 rounded-full bg-primary/10">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Medical Reports</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Store and manage your medical records securely.
              </p>
              <Link href="/dashboard/reports">
                <Button variant="link" className="px-0 mt-2">
                  Manage reports <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
