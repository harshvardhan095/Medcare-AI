"use client"

import { useState, useEffect } from "react"
import { 
  Clock, 
  Plus, 
  Trash2, 
  Check,
  Calendar,
  Bell,
  Loader2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface Reminder {
  id: string
  title: string
  description: string | null
  due_date: string
  frequency: string | null
  is_completed: boolean
}

const frequencies = [
  { value: "once", label: "One-time" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "quarterly", label: "Every 3 months" },
  { value: "yearly", label: "Yearly" }
]

export default function RemindersPage() {
  const [reminders, setReminders] = useState<Reminder[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [saving, setSaving] = useState(false)

  const [newReminder, setNewReminder] = useState({
    title: "",
    description: "",
    due_date: "",
    frequency: "once"
  })

  const loadReminders = () => {
    try {
      const data = JSON.parse(localStorage.getItem('checkup_reminders') || '[]')
      setReminders(data)
    } catch {
      setReminders([])
    }
    setLoading(false)
  }

  useEffect(() => {
    loadReminders()
  }, [])

  const handleAddReminder = () => {
    if (!newReminder.title || !newReminder.due_date) return

    setSaving(true)
    const reminder: Reminder = {
      id: Date.now().toString(),
      title: newReminder.title,
      description: newReminder.description || null,
      due_date: newReminder.due_date,
      frequency: newReminder.frequency,
      is_completed: false
    }
    try {
      const existing = JSON.parse(localStorage.getItem('checkup_reminders') || '[]')
      existing.unshift(reminder)
      localStorage.setItem('checkup_reminders', JSON.stringify(existing))
      setNewReminder({ title: "", description: "", due_date: "", frequency: "once" })
      setDialogOpen(false)
    } catch {
      // ignore
    }
    setSaving(false)
    loadReminders()
  }

  const handleToggleComplete = (reminder: Reminder) => {
    try {
      const existing = JSON.parse(localStorage.getItem('checkup_reminders') || '[]')
      const updated = existing.map((r: Reminder) => r.id === reminder.id ? { ...r, is_completed: !r.is_completed } : r)
      localStorage.setItem('checkup_reminders', JSON.stringify(updated))
    } catch {
      // ignore
    }
    loadReminders()
  }

  const handleDelete = (id: string) => {
    try {
      const existing = JSON.parse(localStorage.getItem('checkup_reminders') || '[]')
      const filtered = existing.filter((r: Reminder) => r.id !== id)
      localStorage.setItem('checkup_reminders', JSON.stringify(filtered))
    } catch {
      // ignore
    }
    loadReminders()
  }

  const upcomingReminders = reminders.filter(r => !r.is_completed)
  const completedReminders = reminders.filter(r => r.is_completed)

  const getDaysUntil = (dateStr: string) => {
    const date = new Date(dateStr)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const diffTime = date.getTime() - today.getTime()
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  }

  const getStatusColor = (days: number) => {
    if (days < 0) return "text-destructive"
    if (days <= 7) return "text-chart-4"
    return "text-muted-foreground"
  }

  const getStatusBg = (days: number) => {
    if (days < 0) return "bg-destructive/10"
    if (days <= 7) return "bg-chart-4/10"
    return "bg-muted"
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-3">
            <Clock className="h-8 w-8 text-chart-5" />
            Checkup Reminders
          </h1>
          <p className="text-muted-foreground mt-1">
            Schedule and track your health checkup appointments
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Reminder
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Checkup Reminder</DialogTitle>
              <DialogDescription>
                Schedule a new health checkup or appointment
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., Annual physical exam"
                  value={newReminder.title}
                  onChange={(e) => setNewReminder({ ...newReminder, title: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  placeholder="Any notes about this checkup..."
                  value={newReminder.description}
                  onChange={(e) => setNewReminder({ ...newReminder, description: e.target.value })}
                  rows={2}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="due_date">Due Date</Label>
                  <Input
                    id="due_date"
                    type="date"
                    value={newReminder.due_date}
                    onChange={(e) => setNewReminder({ ...newReminder, due_date: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="frequency">Frequency</Label>
                  <Select
                    value={newReminder.frequency}
                    onValueChange={(value) => setNewReminder({ ...newReminder, frequency: value })}
                  >
                    <SelectTrigger id="frequency">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {frequencies.map((freq) => (
                        <SelectItem key={freq.value} value={freq.value}>
                          {freq.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button onClick={handleAddReminder} className="w-full" disabled={saving}>
                {saving ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Plus className="h-4 w-4 mr-2" />
                )}
                Add Reminder
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Upcoming Reminders */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Bell className="h-5 w-5 text-primary" />
          Upcoming ({upcomingReminders.length})
        </h2>
        {upcomingReminders.length > 0 ? (
          <div className="space-y-3">
            {upcomingReminders.map((reminder) => {
              const daysUntil = getDaysUntil(reminder.due_date)
              return (
                <Card key={reminder.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4 flex-1">
                        <button
                          onClick={() => handleToggleComplete(reminder)}
                          className={`mt-1 w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 ${
                            reminder.is_completed 
                              ? "bg-primary border-primary" 
                              : "border-muted-foreground hover:border-primary"
                          }`}
                        >
                          {reminder.is_completed && <Check className="h-3 w-3 text-primary-foreground" />}
                        </button>
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground">{reminder.title}</h3>
                          {reminder.description && (
                            <p className="text-sm text-muted-foreground mt-1">{reminder.description}</p>
                          )}
                          <div className="flex items-center gap-4 mt-2">
                            <span className="text-sm text-muted-foreground flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {new Date(reminder.due_date).toLocaleDateString()}
                            </span>
                            {reminder.frequency && reminder.frequency !== "once" && (
                              <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                                {frequencies.find(f => f.value === reminder.frequency)?.label}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-sm px-3 py-1 rounded-full ${getStatusBg(daysUntil)} ${getStatusColor(daysUntil)}`}>
                          {daysUntil < 0 ? `${Math.abs(daysUntil)}d overdue` :
                           daysUntil === 0 ? "Today" :
                           daysUntil === 1 ? "Tomorrow" :
                           `${daysUntil}d left`}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(reminder.id)}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">Delete reminder</span>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        ) : (
          <Card>
            <CardContent className="p-8 text-center">
              <Clock className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
              <p className="text-muted-foreground">No upcoming reminders</p>
              <Button variant="link" onClick={() => setDialogOpen(true)} className="mt-2">
                Add your first reminder
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Completed Reminders */}
      {completedReminders.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Check className="h-5 w-5 text-accent" />
            Completed ({completedReminders.length})
          </h2>
          <div className="space-y-3 opacity-60">
            {completedReminders.map((reminder) => (
              <Card key={reminder.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => handleToggleComplete(reminder)}
                        className="w-5 h-5 rounded bg-primary border-primary flex items-center justify-center"
                      >
                        <Check className="h-3 w-3 text-primary-foreground" />
                      </button>
                      <div>
                        <h3 className="font-medium text-foreground line-through">{reminder.title}</h3>
                        <span className="text-sm text-muted-foreground">
                          {new Date(reminder.due_date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(reminder.id)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
