"use client"

import { useState } from "react"
import { 
  MapPin, 
  Search, 
  Star, 
  Phone, 
  Navigation,
  Building2,
  User,
  Filter,
  Heart,
  Clock,
  ExternalLink
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

// Mock data for providers - in production this would come from Google Places API
const mockProviders = [
  {
    id: "1",
    place_id: "place_1",
    name: "City General Hospital",
    type: "hospital",
    specialization: "General Medicine",
    address: "123 MG Road, Connaught Place, New Delhi 110001",
    phone: "+91 98765 43210",
    rating: 4.5,
    reviewCount: 328,
    distance: "1.3 km",
    isOpen: true,
    hours: "24/7 Emergency",
    image: null
  },
  {
    id: "2",
    place_id: "place_2",
    name: "Dr. Suman Rao",
    type: "doctor",
    specialization: "Family Medicine",
    address: "456 Brigade Road, Bengaluru 560001",
    phone: "+91 91234 56780",
    rating: 4.8,
    reviewCount: 156,
    distance: "1.9 km",
    isOpen: true,
    hours: "Mon-Fri: 9AM-6PM",
    image: null
  },
  {
    id: "3",
    place_id: "place_3",
    name: "Urgent Care Plus",
    type: "clinic",
    specialization: "Urgent Care",
    address: "789 Bandra West, Mumbai 400050",
    phone: "+91 90123 45679",
    rating: 4.3,
    reviewCount: 89,
    distance: "2.4 km",
    isOpen: true,
    hours: "Daily: 8AM-10PM",
    image: null
  },
  {
    id: "4",
    place_id: "place_4",
    name: "Heart & Vascular Center",
    type: "hospital",
    specialization: "Cardiology",
    address: "321 Cardiac Way, Apollo Hospitals Campus, Chennai 600006",
    phone: "+91 99876 54322",
    rating: 4.9,
    reviewCount: 245,
    distance: "3.4 km",
    isOpen: true,
    hours: "24/7",
    image: null
  },
  {
    id: "5",
    place_id: "place_5",
    name: "Dr. Meera Sharma",
    type: "doctor",
    specialization: "Pediatrics",
    address: "567 Pune Road, Pune 411001",
    phone: "+91 90123 98765",
    rating: 4.7,
    reviewCount: 203,
    distance: "3.7 km",
    isOpen: false,
    hours: "Mon-Fri: 8AM-5PM",
    image: null
  },
  {
    id: "6",
    place_id: "place_6",
    name: "Community Health Clinic",
    type: "clinic",
    specialization: "Primary Care",
    address: "890 Sector 17, Gurugram 122001",
    phone: "+91 90123 67890",
    rating: 4.2,
    reviewCount: 67,
    distance: "4.5 km",
    isOpen: true,
    hours: "Mon-Sat: 7AM-7PM",
    image: null
  }
]

const providerTypes = [
  { value: "all", label: "All Types" },
  { value: "hospital", label: "Hospitals" },
  { value: "doctor", label: "Doctors" },
  { value: "clinic", label: "Clinics" }
]

const specializations = [
  { value: "all", label: "All Specializations" },
  { value: "General Medicine", label: "General Medicine" },
  { value: "Family Medicine", label: "Family Medicine" },
  { value: "Pediatrics", label: "Pediatrics" },
  { value: "Cardiology", label: "Cardiology" },
  { value: "Urgent Care", label: "Urgent Care" },
  { value: "Primary Care", label: "Primary Care" }
]

export default function ProvidersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [specFilter, setSpecFilter] = useState("all")
  const [savedProviders, setSavedProviders] = useState<string[]>([])
  const [ratingDialogOpen, setRatingDialogOpen] = useState(false)
  const [selectedProvider, setSelectedProvider] = useState<typeof mockProviders[0] | null>(null)
  const [userRating, setUserRating] = useState(5)
  const [userReview, setUserReview] = useState("")

  const filteredProviders = mockProviders.filter((provider) => {
    const matchesSearch = provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      provider.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      provider.address.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = typeFilter === "all" || provider.type === typeFilter
    const matchesSpec = specFilter === "all" || provider.specialization === specFilter
    return matchesSearch && matchesType && matchesSpec
  })

  const toggleSaveProvider = (provider: typeof mockProviders[0]) => {
    try {
      const stored = localStorage.getItem("saved_providers")
      const list: string[] = stored ? JSON.parse(stored) : []

      if (list.includes(provider.place_id)) {
        const next = list.filter((id) => id !== provider.place_id)
        localStorage.setItem("saved_providers", JSON.stringify(next))
        setSavedProviders(next)
      } else {
        const next = [...list, provider.place_id]
        localStorage.setItem("saved_providers", JSON.stringify(next))
        setSavedProviders(next)
      }
    } catch (e) {
      // ignore localStorage errors in restrictive environments
    }
  }

  const handleSubmitRating = () => {
    if (!selectedProvider) return

    try {
      const stored = localStorage.getItem("provider_ratings")
      const list = stored ? JSON.parse(stored) : []
      const entry = {
        id: Date.now().toString(),
        provider_place_id: selectedProvider.place_id,
        provider_name: selectedProvider.name,
        provider_type: selectedProvider.type,
        rating: userRating,
        review: userReview,
        specialization: selectedProvider.specialization,
        created_at: new Date().toISOString(),
      }
      const next = [entry, ...list]
      localStorage.setItem("provider_ratings", JSON.stringify(next))
    } catch (e) {
      // ignore
    }

    setRatingDialogOpen(false)
    setUserRating(5)
    setUserReview("")
    setSelectedProvider(null)
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "hospital": return Building2
      case "doctor": return User
      case "clinic": return MapPin
      default: return MapPin
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "hospital": return "bg-primary/10 text-primary"
      case "doctor": return "bg-accent/10 text-accent"
      case "clinic": return "bg-chart-4/10 text-chart-4"
      default: return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-3">
          <MapPin className="h-8 w-8 text-accent" />
          Find Healthcare Providers
        </h1>
        <p className="text-muted-foreground mt-1">
          Discover nearby doctors, hospitals, and clinics with ratings
        </p>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, specialization, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[140px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {providerTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={specFilter} onValueChange={setSpecFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {specializations.map((spec) => (
                    <SelectItem key={spec.value} value={spec.value}>
                      {spec.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {filteredProviders.length} providers near you
        </p>
        <Button variant="outline" size="sm" disabled>
          <Navigation className="h-4 w-4 mr-2" />
          Use My Location
        </Button>
      </div>

      {/* Provider Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {filteredProviders.map((provider) => {
          const TypeIcon = getTypeIcon(provider.type)
          const isSaved = savedProviders.includes(provider.place_id)

          return (
            <Card key={provider.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className={`p-3 rounded-lg ${getTypeColor(provider.type)}`}>
                      <TypeIcon className="h-6 w-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-foreground">{provider.name}</h3>
                        <Badge variant="secondary" className="text-xs">
                          {provider.type}
                        </Badge>
                      </div>
                      <p className="text-sm text-primary mt-0.5">{provider.specialization}</p>
                      <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {provider.address}
                      </p>
                      <div className="flex items-center gap-4 mt-2">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-chart-4 text-chart-4" />
                          <span className="text-sm font-medium">{provider.rating}</span>
                          <span className="text-xs text-muted-foreground">
                            ({provider.reviewCount})
                          </span>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {provider.distance}
                        </span>
                        <span className={`text-xs flex items-center gap-1 ${
                          provider.isOpen ? "text-accent" : "text-muted-foreground"
                        }`}>
                          <Clock className="h-3 w-3" />
                          {provider.isOpen ? "Open" : "Closed"}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleSaveProvider(provider)}
                    className={isSaved ? "text-destructive" : "text-muted-foreground"}
                  >
                    <Heart className={`h-5 w-5 ${isSaved ? "fill-current" : ""}`} />
                    <span className="sr-only">Save provider</span>
                  </Button>
                </div>
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
                  <Button variant="outline" size="sm" className="flex-1" asChild>
                    <a href={`tel:${provider.phone}`}>
                      <Phone className="h-4 w-4 mr-2" />
                      Call
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <Navigation className="h-4 w-4 mr-2" />
                    Directions
                  </Button>
                  <Dialog open={ratingDialogOpen && selectedProvider?.id === provider.id} onOpenChange={(open) => {
                    setRatingDialogOpen(open)
                    if (open) setSelectedProvider(provider)
                  }}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Star className="h-4 w-4 mr-2" />
                        Rate
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Rate {provider.name}</DialogTitle>
                        <DialogDescription>
                          Share your experience to help others
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 pt-4">
                        <div className="space-y-2">
                          <Label>Your Rating</Label>
                          <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Button
                                key={star}
                                variant="ghost"
                                size="icon"
                                onClick={() => setUserRating(star)}
                              >
                                <Star className={`h-6 w-6 ${
                                  star <= userRating 
                                    ? "fill-chart-4 text-chart-4" 
                                    : "text-muted-foreground"
                                }`} />
                              </Button>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="review">Your Review (Optional)</Label>
                          <Textarea
                            id="review"
                            placeholder="Tell us about your experience..."
                            value={userReview}
                            onChange={(e) => setUserReview(e.target.value)}
                            rows={4}
                          />
                        </div>
                        <Button onClick={handleSubmitRating} className="w-full">
                          Submit Rating
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {filteredProviders.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <MapPin className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No providers found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filters to find healthcare providers.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Info Card */}
      <Card className="bg-muted/50">
        <CardContent className="p-4 flex items-start gap-3">
          <ExternalLink className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Note:</strong> To enable real-time provider search 
              with actual locations and live ratings, connect your Google Places API key in the settings. 
              Currently showing sample data for demonstration.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
