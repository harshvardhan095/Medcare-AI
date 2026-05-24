import { createClient } from "@/lib/supabase/server"
import { 
  ShieldCheck, 
  AlertTriangle,
  ExternalLink,
  Star
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const priorityColors: Record<string, string> = {
  Essential: "bg-destructive/10 text-destructive",
  Important: "bg-chart-4/10 text-chart-4",
  Recommended: "bg-accent/10 text-accent"
}

export default async function ToolsPage() {
  const supabase = await createClient()

  const { data: tools } = await supabase
    .from("recommended_tools")
    .select("*")
    .order("priority", { ascending: true })

  const essentialTools = tools?.filter(t => t.priority === "Essential") || []
  const importantTools = tools?.filter(t => t.priority === "Important") || []
  const recommendedTools = tools?.filter(t => t.priority === "Recommended") || []

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-3">
          <ShieldCheck className="h-8 w-8 text-chart-2" />
          Medical Tools & Equipment
        </h1>
        <p className="text-muted-foreground mt-1">
          Essential medical equipment recommendations for your home
        </p>
      </div>

      {/* Info Banner */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="p-4 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Why have medical tools at home?</strong> Having basic medical 
              equipment allows you to monitor health conditions, respond to minor emergencies, and provide 
              first aid while waiting for professional help. These recommendations are based on common 
              household needs and medical guidelines.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Essential Tools */}
      {essentialTools.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-destructive"></span>
            Essential (Must Have)
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {essentialTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      )}

      {/* Important Tools */}
      {importantTools.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-chart-4"></span>
            Important (Highly Recommended)
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {importantTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      )}

      {/* Recommended Tools */}
      {recommendedTools.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-accent"></span>
            Recommended (Good to Have)
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendedTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      )}

      {(!tools || tools.length === 0) && (
        <Card>
          <CardContent className="p-12 text-center">
            <ShieldCheck className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No tools found</h3>
            <p className="text-muted-foreground">
              Medical tool recommendations will appear here.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

interface Tool {
  id: string
  name: string
  description: string | null
  category: string
  priority: string | null
  related_conditions: string[] | null
}

function ToolCard({ tool }: { tool: Tool }) {
  const priorityClass = priorityColors[tool.priority || "Recommended"] || priorityColors.Recommended

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base">{tool.name}</CardTitle>
          <Badge className={priorityClass} variant="secondary">
            {tool.priority}
          </Badge>
        </div>
        <Badge variant="outline" className="w-fit text-xs">
          {tool.category}
        </Badge>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-3">{tool.description}</p>
        {tool.related_conditions && tool.related_conditions.length > 0 && (
          <div>
            <p className="text-xs font-medium text-foreground mb-1">Related conditions:</p>
            <div className="flex flex-wrap gap-1">
              {tool.related_conditions.slice(0, 4).map((condition) => (
                <Badge key={condition} variant="secondary" className="text-xs">
                  {condition}
                </Badge>
              ))}
            </div>
          </div>
        )}
        <Button variant="outline" size="sm" className="w-full mt-4">
          <ExternalLink className="h-4 w-4 mr-2" />
          Search Online
        </Button>
      </CardContent>
    </Card>
  )
}
