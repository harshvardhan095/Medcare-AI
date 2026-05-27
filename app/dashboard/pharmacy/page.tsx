"use client"

import { useState } from "react"
import { 
  Pill, 
  Search, 
  MapPin, 
  Phone, 
  Clock, 
  Truck,
  Navigation,
  Star,
  ExternalLink
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// Mock pharmacy data
const mockPharmacies = [
  {
    id: "1",
    name: "MedExpress Pharmacy",
    address: "123 MG Road, Connaught Place, New Delhi 110001",
    phone: "+91 98765 43210",
    rating: 4.6,
    distance: "0.8 km",
    isOpen: true,
    hours: "8AM - 10PM",
    hasDelivery: true,
    deliveryTime: "30-45 min"
  },
  {
    id: "2",
    name: "CarePlus Drugstore",
    address: "456 Brigade Road, Bengaluru 560001",
    phone: "+91 91234 56789",
    rating: 4.4,
    distance: "1.2 km",
    isOpen: true,
    hours: "24/7",
    hasDelivery: true,
    deliveryTime: "45-60 min"
  },
  {
    id: "3",
    name: "Community Health Pharmacy",
    address: "789 Bandra West, Mumbai 400050",
    phone: "+91 90123 45678",
    rating: 4.8,
    distance: "2.0 km",
    isOpen: true,
    hours: "7AM - 9PM",
    hasDelivery: false,
    deliveryTime: null
  },
  {
    id: "4",
    name: "QuickMeds 24hr",
    address: "321 Park Street, Kolkata 700016",
    phone: "+91 99876 54321",
    rating: 4.2,
    distance: "2.4 km",
    isOpen: true,
    hours: "24/7",
    hasDelivery: true,
    deliveryTime: "20-30 min"
  }
]

const medicalVans = [
  {
    id: "v1",
    name: "City Mobile Clinic",
    description: "Full mobile clinic with basic diagnostics, vaccinations, and pharmacy",
    services: ["Basic checkups", "Vaccinations", "Prescriptions", "First aid"],
    phone: "+91 90000 11111",
    schedule: "Mon-Fri: 9AM-5PM, Sat: 10AM-2PM"
  },
  {
    id: "v2",
    name: "MedOnWheels Emergency",
    description: "24/7 emergency medical van service for urgent home visits",
    services: ["Emergency care", "IV fluids", "Wound care", "Medical transport"],
    phone: "+91 90000 22222",
    schedule: "24/7 Emergency Service"
  }
]

export default function PharmacyPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [deliveryOnly, setDeliveryOnly] = useState(false)

  const filteredPharmacies = mockPharmacies.filter((pharmacy) => {
    const matchesSearch = pharmacy.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pharmacy.address.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesDelivery = !deliveryOnly || pharmacy.hasDelivery
    return matchesSearch && matchesDelivery
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-3">
          <Pill className="h-8 w-8 text-chart-4" />
          Pharmacy & Delivery
        </h1>
        <p className="text-muted-foreground mt-1">
          Find nearby pharmacies and medical delivery services
        </p>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search pharmacies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant={deliveryOnly ? "default" : "outline"}
              onClick={() => setDeliveryOnly(!deliveryOnly)}
            >
              <Truck className="h-4 w-4 mr-2" />
              Delivery Only
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Pharmacies */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Nearby Pharmacies</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {filteredPharmacies.map((pharmacy) => (
            <Card key={pharmacy.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-foreground">{pharmacy.name}</h3>
                      {pharmacy.hasDelivery && (
                        <Badge variant="secondary" className="text-xs">
                          <Truck className="h-3 w-3 mr-1" />
                          Delivery
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {pharmacy.address}
                    </p>
                    <div className="flex items-center gap-4 mt-2 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-chart-4 text-chart-4" />
                        <span className="font-medium">{pharmacy.rating}</span>
                      </div>
                      <span className="text-muted-foreground">{pharmacy.distance}</span>
                      <span className={`flex items-center gap-1 ${
                        pharmacy.isOpen ? "text-accent" : "text-muted-foreground"
                      }`}>
                        <Clock className="h-3 w-3" />
                        {pharmacy.isOpen ? "Open" : "Closed"}
                      </span>
                    </div>
                    {pharmacy.hasDelivery && pharmacy.deliveryTime && (
                      <p className="text-sm text-primary mt-2">
                        <Truck className="h-3 w-3 inline mr-1" />
                        Delivery: {pharmacy.deliveryTime}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
                  <Button variant="outline" size="sm" className="flex-1" asChild>
                    <a href={`tel:${pharmacy.phone}`}>
                      <Phone className="h-4 w-4 mr-2" />
                      Call
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <Navigation className="h-4 w-4 mr-2" />
                    Directions
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Medical Vans */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Truck className="h-5 w-5 text-primary" />
          Medical Van Services
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {medicalVans.map((van) => (
            <Card key={van.id} className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-lg">{van.name}</CardTitle>
                <CardDescription>{van.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium text-foreground mb-2">Services:</p>
                    <div className="flex flex-wrap gap-2">
                      {van.services.map((service) => (
                        <Badge key={service} variant="secondary" className="text-xs">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {van.schedule}
                  </div>
                  <Button className="w-full mt-2" asChild>
                    <a href={`tel:${van.phone}`}>
                      <Phone className="h-4 w-4 mr-2" />
                      Call {van.phone}
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Info Card */}
      <Card className="bg-muted/50">
        <CardContent className="p-4 flex items-start gap-3">
          <ExternalLink className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Note:</strong> To enable real-time pharmacy search 
              with actual locations and delivery tracking, connect your preferred pharmacy API in settings. 
              Currently showing sample data for demonstration.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
