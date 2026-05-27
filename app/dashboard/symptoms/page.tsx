"use client"

import { useState, useRef, useEffect } from "react"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { 
  Stethoscope, 
  Send, 
  Loader2, 
  AlertTriangle,
  Save,
  History,
  Plus,
  User,
  Bot
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
// Removed backend save; sessions will be saved locally in the browser

const commonSymptoms = [
  "Headache",
  "Fever",
  "Cough",
  "Fatigue",
  "Nausea",
  "Chest pain",
  "Difficulty breathing",
  "Dizziness"
]

function getTextFromParts(parts: Array<{ type: string; text?: string }> | undefined): string {
  if (!parts) return ""
  return parts
    .filter((p): p is { type: "text"; text: string } => p.type === "text")
    .map((p) => p.text)
    .join("")
}

const initialAssistantMessage = {
  id: "welcome",
  role: "assistant" as const,
  parts: [
    {
      type: "text",
      text: "Hello! I'm MedCare AI. Describe your symptoms in detail and I will help provide guidance, possible causes, and recommended next steps.",
    },
  ],
}

export default function SymptomCheckerPage() {
  const [showHistory, setShowHistory] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [inputValue, setInputValue] = useState("")
  const scrollRef = useRef<HTMLDivElement>(null)

  const { messages, sendMessage, status, setMessages } = useChat({
    transport: new DefaultChatTransport({ api: "/api/symptoms/chat" }),
  })

  const isLoading = status === "streaming" || status === "submitted"

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([initialAssistantMessage])
    }
  }, [messages.length, setMessages])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim() || isLoading) return
    sendMessage({ text: inputValue })
    setInputValue("")
    setSaved(false)
  }

  const handleQuickSymptom = (symptom: string) => {
    if (isLoading) return
    sendMessage({ text: `I'm experiencing ${symptom.toLowerCase()}` })
    setSaved(false)
  }

  const handleNewChat = () => {
    setMessages([])
    setSaved(false)
  }

  const handleSaveSession = async () => {
    if (messages.length === 0) return
    setSaving(true)

    // Extract symptoms from user messages
    const userMessages = messages.filter(m => m.role === "user")
    const symptoms = userMessages.map(m => getTextFromParts(m.parts)).filter(Boolean)

    // Get AI diagnosis from last assistant message
    const assistantMessages = messages.filter(m => m.role === "assistant")
    const lastDiagnosis = assistantMessages.length > 0 
      ? getTextFromParts(assistantMessages[assistantMessages.length - 1].parts)
      : null

    // Determine severity level based on keywords
    let severityLevel = "low"
    const allText = messages.map(m => getTextFromParts(m.parts)).join(" ").toLowerCase()
    if (allText.includes("emergency") || allText.includes("call 112") || allText.includes("immediate")) {
      severityLevel = "emergency"
    } else if (allText.includes("urgent") || allText.includes("soon as possible")) {
      severityLevel = "high"
    } else if (allText.includes("monitor") || allText.includes("few days")) {
      severityLevel = "medium"
    }

    const session = {
      id: Date.now().toString(),
      symptoms,
      ai_diagnosis: {
        messages: messages.map(m => ({ role: m.role, content: getTextFromParts(m.parts) })),
        last_response: lastDiagnosis
      },
      severity_level: severityLevel,
      created_at: new Date().toISOString()
    }

    // Save locally in browser storage
    try {
      const existing = JSON.parse(localStorage.getItem('symptom_sessions') || '[]')
      existing.unshift(session)
      localStorage.setItem('symptom_sessions', JSON.stringify(existing))
    } catch {
      // ignore localStorage errors
    }

    setSaving(false)
    setSaved(true)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-3">
            <Stethoscope className="h-8 w-8 text-primary" />
            AI Symptom Checker
          </h1>
          <p className="text-muted-foreground mt-1">
            Describe your symptoms and get AI-powered health insights
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setShowHistory(!showHistory)}>
            <History className="h-4 w-4 mr-2" />
            History
          </Button>
          <Button variant="outline" size="sm" onClick={handleNewChat}>
            <Plus className="h-4 w-4 mr-2" />
            New Chat
          </Button>
        </div>
      </div>

      {/* Disclaimer */}
      <Card className="bg-chart-4/5 border-chart-4/20">
        <CardContent className="p-4 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-chart-4 shrink-0 mt-0.5" />
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Disclaimer:</strong> This AI assistant provides general health information only. 
            It does not replace professional medical advice, diagnosis, or treatment. 
            For emergencies, call your local emergency number immediately.
          </p>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Chat Area */}
        <div className="lg:col-span-3">
          <Card className="h-[600px] flex flex-col">
            <CardHeader className="border-b border-border py-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Health Consultation</CardTitle>
                  <CardDescription>Chat with MedCare AI about your symptoms</CardDescription>
                </div>
                {messages.length > 0 && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleSaveSession}
                    disabled={saving || saved}
                  >
                    {saving ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <Save className="h-4 w-4 mr-2" />
                    )}
                    {saved ? "Saved" : "Save Session"}
                  </Button>
                )}
              </div>
            </CardHeader>
            <ScrollArea className="flex-1 p-4" ref={scrollRef}>
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6">
                  <div className="p-4 rounded-full bg-primary/10 mb-4">
                    <Stethoscope className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    How can I help you today?
                  </h3>
                  <p className="text-muted-foreground max-w-md mb-6">
                    Describe your symptoms in detail, including when they started, 
                    their severity, and any other relevant information.
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {commonSymptoms.slice(0, 4).map((symptom) => (
                      <Button
                        key={symptom}
                        variant="outline"
                        size="sm"
                        onClick={() => handleQuickSymptom(symptom)}
                      >
                        {symptom}
                      </Button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((message) => {
                    const content = getTextFromParts(message.parts)
                    return (
                      <div
                        key={message.id}
                        className={cn(
                          "flex gap-3",
                          message.role === "user" ? "justify-end" : "justify-start"
                        )}
                      >
                        {message.role === "assistant" && (
                          <div className="p-2 rounded-full bg-primary/10 h-fit">
                            <Bot className="h-4 w-4 text-primary" />
                          </div>
                        )}
                        <div
                          className={cn(
                            "max-w-[80%] rounded-2xl px-4 py-3",
                            message.role === "user"
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-foreground"
                          )}
                        >
                          <p className="text-sm whitespace-pre-wrap">{content}</p>
                        </div>
                        {message.role === "user" && (
                          <div className="p-2 rounded-full bg-muted h-fit">
                            <User className="h-4 w-4 text-muted-foreground" />
                          </div>
                        )}
                      </div>
                    )
                  })}
                  {isLoading && (
                    <div className="flex gap-3">
                      <div className="p-2 rounded-full bg-primary/10 h-fit">
                        <Bot className="h-4 w-4 text-primary" />
                      </div>
                      <div className="bg-muted rounded-2xl px-4 py-3">
                        <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </ScrollArea>
            <div className="p-4 border-t border-border">
              <form onSubmit={handleSubmit} className="flex gap-2">
                <Input
                  placeholder="Describe your symptoms..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  disabled={isLoading}
                  className="flex-1"
                />
                <Button type="submit" disabled={!inputValue.trim() || isLoading}>
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  <span className="sr-only">Send message</span>
                </Button>
              </form>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Symptoms</CardTitle>
              <CardDescription>Click to describe a symptom</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-2">
              {commonSymptoms.map((symptom) => (
                <Button
                  key={symptom}
                  variant="outline"
                  size="sm"
                  className="text-xs"
                  onClick={() => handleQuickSymptom(symptom)}
                  disabled={isLoading}
                >
                  {symptom}
                </Button>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-destructive/5 border-destructive/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-destructive" />
                Emergency Signs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-xs space-y-1 text-muted-foreground">
                <li>• Chest pain or pressure</li>
                <li>• Difficulty breathing</li>
                <li>• Sudden numbness/weakness</li>
                <li>• Severe bleeding</li>
                <li>• Loss of consciousness</li>
                <li>• Severe allergic reaction</li>
              </ul>
              <p className="text-xs font-medium text-destructive mt-3">
                If experiencing any of these, call emergency services immediately.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
