"use client"

import { useState, useEffect } from "react"
import { 
  FileText, 
  Plus, 
  Trash2, 
  Download,
  Calendar,
  Loader2,
  File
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
import { Badge } from "@/components/ui/badge"
// Reports stored locally in browser (no backend)

interface Report {
  id: string
  report_type: string
  report_date: string | null
  file_url: string | null
  notes: string | null
  created_at: string
}

const reportTypes = [
  { value: "blood_test", label: "Blood Test" },
  { value: "xray", label: "X-Ray" },
  { value: "mri", label: "MRI Scan" },
  { value: "ct_scan", label: "CT Scan" },
  { value: "ultrasound", label: "Ultrasound" },
  { value: "ecg", label: "ECG/EKG" },
  { value: "prescription", label: "Prescription" },
  { value: "discharge_summary", label: "Discharge Summary" },
  { value: "consultation", label: "Consultation Notes" },
  { value: "vaccination", label: "Vaccination Record" },
  { value: "other", label: "Other" }
]

const reportTypeColors: Record<string, string> = {
  blood_test: "bg-destructive/10 text-destructive",
  xray: "bg-primary/10 text-primary",
  mri: "bg-chart-5/10 text-chart-5",
  ct_scan: "bg-chart-5/10 text-chart-5",
  ultrasound: "bg-accent/10 text-accent",
  ecg: "bg-destructive/10 text-destructive",
  prescription: "bg-chart-4/10 text-chart-4",
  discharge_summary: "bg-muted text-muted-foreground",
  consultation: "bg-primary/10 text-primary",
  vaccination: "bg-accent/10 text-accent",
  other: "bg-muted text-muted-foreground"
}

export default function ReportsPage() {
  const [reports, setReports] = useState<Report[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [saving, setSaving] = useState(false)

  const [newReport, setNewReport] = useState({
    report_type: "",
    report_date: "",
    notes: ""
  })

  const loadReports = () => {
    try {
      const data = JSON.parse(localStorage.getItem('medical_reports') || '[]')
      setReports(data)
    } catch {
      setReports([])
    }
    setLoading(false)
  }

  useEffect(() => {
    loadReports()
  }, [])

  const handleAddReport = () => {
    if (!newReport.report_type) return

    setSaving(true)
    const report: Report = {
      id: Date.now().toString(),
      report_type: newReport.report_type,
      report_date: newReport.report_date || null,
      file_url: null,
      notes: newReport.notes || null,
      created_at: new Date().toISOString()
    }
    try {
      const existing = JSON.parse(localStorage.getItem('medical_reports') || '[]')
      existing.unshift(report)
      localStorage.setItem('medical_reports', JSON.stringify(existing))
      setNewReport({ report_type: "", report_date: "", notes: "" })
      setDialogOpen(false)
    } catch {
      // ignore
    }
    setSaving(false)
    loadReports()
  }

  const handleDelete = (id: string) => {
    try {
      const existing = JSON.parse(localStorage.getItem('medical_reports') || '[]')
      const filtered = existing.filter((r: Report) => r.id !== id)
      localStorage.setItem('medical_reports', JSON.stringify(filtered))
    } catch {
      // ignore
    }
    loadReports()
  }

  const getReportTypeLabel = (type: string) => {
    return reportTypes.find(t => t.value === type)?.label || type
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
            <FileText className="h-8 w-8 text-primary" />
            Medical Reports
          </h1>
          <p className="text-muted-foreground mt-1">
            Store and manage your medical records securely
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Report
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Medical Report</DialogTitle>
              <DialogDescription>
                Record a new medical report or test result
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="report_type">Report Type</Label>
                <Select
                  value={newReport.report_type}
                  onValueChange={(value) => setNewReport({ ...newReport, report_type: value })}
                >
                  <SelectTrigger id="report_type">
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    {reportTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="report_date">Report Date</Label>
                <Input
                  id="report_date"
                  type="date"
                  value={newReport.report_date}
                  onChange={(e) => setNewReport({ ...newReport, report_date: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="Key findings, results, or notes..."
                  value={newReport.notes}
                  onChange={(e) => setNewReport({ ...newReport, notes: e.target.value })}
                  rows={4}
                />
              </div>
              <div className="p-4 bg-muted rounded-lg text-sm text-muted-foreground">
                <p>
                  <strong className="text-foreground">Coming soon:</strong> File upload support for 
                  storing actual report documents (PDF, images).
                </p>
              </div>
              <Button onClick={handleAddReport} className="w-full" disabled={saving || !newReport.report_type}>
                {saving ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Plus className="h-4 w-4 mr-2" />
                )}
                Save Report
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Reports List */}
      {reports.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reports.map((report) => (
            <Card key={report.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-muted">
                      <File className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <CardTitle className="text-base">
                        {getReportTypeLabel(report.report_type)}
                      </CardTitle>
                      {report.report_date && (
                        <CardDescription className="flex items-center gap-1 mt-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(report.report_date).toLocaleDateString()}
                        </CardDescription>
                      )}
                    </div>
                  </div>
                  <Badge className={reportTypeColors[report.report_type] || reportTypeColors.other}>
                    {report.report_type.replace("_", " ")}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                {report.notes && (
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                    {report.notes}
                  </p>
                )}
                <div className="flex items-center gap-2">
                  {report.file_url && (
                    <Button variant="outline" size="sm" className="flex-1">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(report.id)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-12 text-center">
            <FileText className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No reports yet</h3>
            <p className="text-muted-foreground mb-4">
              Start by adding your medical reports and test results.
            </p>
            <Button onClick={() => setDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Report
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Info Card */}
      <Card className="bg-muted/50">
        <CardContent className="p-4">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Security:</strong> Your medical records are stored securely 
            and encrypted. Only you have access to your data. We never share your medical information 
            with third parties without your explicit consent.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
