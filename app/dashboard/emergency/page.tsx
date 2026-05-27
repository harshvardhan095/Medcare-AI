"use client"

import { useState } from "react"
import Link from "next/link"
import { 
  AlertTriangle, 
  Heart, 
  Bone, 
  Flame, 
  Droplets,
  Wind,
  Zap,
  ThermometerSun,
  Bug,
  Baby,
  Search,
  Phone,
  ChevronRight,
  ArrowLeft
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const emergencyGuides = [
  {
    id: "cpr",
    title: "CPR (Cardiopulmonary Resuscitation)",
    description: "Life-saving technique for cardiac arrest",
    icon: Heart,
    severity: "critical",
    color: "bg-destructive/10 text-destructive",
    steps: [
      { title: "Check Responsiveness", content: "Tap the person's shoulders and shout 'Are you okay?' If no response, call for help immediately." },
      { title: "Call Emergency Services", content: "Call 112 (India's national emergency number) or ask someone nearby to call while you begin CPR. In India, other useful numbers: Police 100, Fire 101, Ambulance 102." },
      { title: "Position the Person", content: "Place the person on their back on a firm, flat surface. Kneel beside their chest." },
      { title: "Begin Chest Compressions", content: "Place the heel of one hand on the center of the chest (between the nipples). Place your other hand on top, interlacing fingers. Keep arms straight." },
      { title: "Push Hard and Fast", content: "Compress the chest at least 5 cm (about 2 inches) deep. Perform 30 compressions at a rate of 100-120 per minute (to the beat of 'Stayin' Alive')." },
      { title: "Give Rescue Breaths (if trained)", content: "Tilt head back, lift chin, pinch nose closed. Give 2 breaths (1 second each), watching for chest rise." },
      { title: "Continue Cycles", content: "Continue 30 compressions and 2 breaths until help arrives or the person starts breathing." }
    ],
    warnings: [
      "Do not stop CPR unless the person shows signs of life, a trained responder takes over, or you are too exhausted to continue.",
      "If you're not trained in CPR, perform hands-only CPR (compressions only)."
    ]
  },
  {
    id: "choking",
    title: "Choking (Heimlich Maneuver)",
    description: "Clear airway obstruction in adults and children",
    icon: Wind,
    severity: "critical",
    color: "bg-destructive/10 text-destructive",
    steps: [
      { title: "Recognize Choking Signs", content: "Person cannot speak, cough, or breathe. May clutch throat (universal choking sign). Skin may turn blue." },
      { title: "Ask Permission", content: "If the person is conscious, ask 'Are you choking? Can I help you?' Get consent before helping." },
      { title: "Position Yourself", content: "Stand behind the person. Wrap your arms around their waist. Slightly tip them forward." },
      { title: "Make a Fist", content: "Make a fist with one hand. Place it thumb-side just above the person's navel (belly button), below the ribcage." },
      { title: "Perform Abdominal Thrusts", content: "Grasp your fist with your other hand. Give quick, upward thrusts into the abdomen." },
      { title: "Repeat", content: "Continue thrusts until the object is expelled or the person becomes unconscious." },
      { title: "If Person Becomes Unconscious", content: "Lower them to the ground, call 112, and begin CPR. Check mouth for visible objects before giving breaths." }
    ],
    warnings: [
      "For pregnant women or obese persons, perform chest thrusts instead of abdominal thrusts.",
      "Do not perform the Heimlich on infants under 1 year - use back blows and chest thrusts instead."
    ]
  },
  {
    id: "bleeding",
    title: "Severe Bleeding Control",
    description: "Stop life-threatening bleeding from wounds",
    icon: Droplets,
    severity: "critical",
    color: "bg-destructive/10 text-destructive",
    steps: [
      { title: "Ensure Safety", content: "Make sure the scene is safe. If possible, wear gloves or use a barrier to avoid contact with blood." },
      { title: "Call for Help", content: "Call 112 immediately for severe bleeding. Have someone stay on the line." },
      { title: "Apply Direct Pressure", content: "Use a clean cloth, bandage, or clothing. Press firmly directly on the wound." },
      { title: "Maintain Pressure", content: "Do not lift the cloth to check - this disrupts clotting. Add more layers on top if blood soaks through." },
      { title: "Elevate if Possible", content: "If the wound is on an arm or leg, raise it above heart level while maintaining pressure." },
      { title: "Apply Pressure Points", content: "If bleeding continues, press on the artery between the wound and heart (inner arm or groin)." },
      { title: "Use a Tourniquet (Last Resort)", content: "For life-threatening limb bleeding that won't stop: apply a tourniquet 5-7.5 cm (2-3 inches) above wound, tighten until bleeding stops. Note the time applied." }
    ],
    warnings: [
      "Never remove an embedded object - stabilize it in place.",
      "Tourniquets should only be used for life-threatening bleeding that can't be controlled otherwise."
    ]
  },
  {
    id: "fractures",
    title: "Bone Fractures & Sprains",
    description: "Stabilize broken bones until help arrives",
    icon: Bone,
    severity: "high",
    color: "bg-chart-4/10 text-chart-4",
    steps: [
      { title: "Identify Signs", content: "Pain, swelling, deformity, inability to move the area, bruising, or bone visible through skin (open fracture)." },
      { title: "Call for Help", content: "For severe fractures, open fractures, or suspected spine/neck injuries, call 112 immediately." },
      { title: "Do Not Move Unnecessarily", content: "Keep the person still. Do not try to realign the bone or push it back in." },
      { title: "Immobilize the Area", content: "Splint the injury in the position found. Use boards, rolled newspapers, or padded rigid materials." },
      { title: "Extend the Splint", content: "The splint should extend beyond the joints above and below the fracture." },
      { title: "Secure the Splint", content: "Use bandages, cloth strips, or tape. Don't tie too tight - check for circulation (color, warmth, feeling)." },
      { title: "Apply Ice", content: "Place ice wrapped in cloth on the injury for 20 minutes to reduce swelling. Do not place ice directly on skin." }
    ],
    warnings: [
      "Never move someone with a suspected spinal injury unless absolutely necessary.",
      "For open fractures, cover the wound with a sterile dressing but do not push bone back in."
    ]
  },
  {
    id: "burns",
    title: "Burn Treatment",
    description: "First aid for thermal, chemical, and electrical burns",
    icon: Flame,
    severity: "high",
    color: "bg-chart-4/10 text-chart-4",
    steps: [
      { title: "Stop the Burning Process", content: "Remove the person from danger. For thermal burns, remove smoldering clothing. For chemical burns, brush off dry chemicals first." },
      { title: "Cool the Burn", content: "Hold under cool (not cold) running water for 10-20 minutes. This is the most effective treatment within the first 3 hours." },
      { title: "Remove Constricting Items", content: "Remove rings, watches, belts, or tight clothing from the burned area before swelling starts." },
      { title: "Cover the Burn", content: "Use a sterile, non-fluffy bandage or clean cloth. Do not use cotton balls or adhesive bandages directly on burns." },
      { title: "Do NOT Apply", content: "Never apply ice, butter, toothpaste, or other home remedies. These can cause more damage." },
      { title: "Manage Pain", content: "Over-the-counter pain relievers (ibuprofen, acetaminophen) can help. Keep the person warm to prevent shock." },
      { title: "Seek Medical Help", content: "Get immediate medical attention for burns on face, hands, feet, genitals, or joints; burns larger than ~8 cm (3 inches); or deep/electrical burns." }
    ],
    warnings: [
      "For electrical burns, do not touch the person until the power source is disconnected.",
      "Chemical burns require continuous flushing with water for 20+ minutes."
    ]
  },
  {
    id: "stroke",
    title: "Stroke Recognition (FAST)",
    description: "Identify and respond to stroke symptoms",
    icon: Zap,
    severity: "critical",
    color: "bg-destructive/10 text-destructive",
    steps: [
      { title: "F - Face Drooping", content: "Ask the person to smile. Does one side of the face droop or feel numb?" },
      { title: "A - Arm Weakness", content: "Ask them to raise both arms. Does one arm drift downward or feel weak/numb?" },
      { title: "S - Speech Difficulty", content: "Ask them to repeat a simple sentence. Is their speech slurred or strange?" },
      { title: "T - Time to Call 112", content: "If ANY of these signs are present, call 112 immediately. Note the time symptoms started." },
      { title: "Keep Person Calm", content: "Help them lie down with head slightly elevated. Loosen any tight clothing." },
      { title: "Do Not Give Food or Water", content: "They may have difficulty swallowing, which could cause choking." },
      { title: "Monitor and Prepare", content: "Be ready to perform CPR if they become unresponsive. Stay with them until help arrives." }
    ],
    warnings: [
      "Time is critical - every minute counts. Brain cells are dying during a stroke.",
      "Even if symptoms seem to improve, still seek emergency care immediately."
    ]
  },
  {
    id: "heatstroke",
    title: "Heat Stroke & Exhaustion",
    description: "Recognize and treat heat-related emergencies",
    icon: ThermometerSun,
    severity: "high",
    color: "bg-chart-4/10 text-chart-4",
    steps: [
      { title: "Recognize Heat Stroke", content: "Very high body temperature (≥40°C / ≥104°F), hot/red/dry skin (no sweating), rapid pulse, confusion, loss of consciousness. This is life-threatening!" },
      { title: "Call 112 Immediately", content: "Heat stroke is a medical emergency. Get professional help while beginning cooling." },
      { title: "Move to Cool Area", content: "Get the person to shade or air-conditioned space immediately." },
      { title: "Cool Rapidly", content: "Immerse in cool water if possible. Otherwise, spray with cool water and fan vigorously." },
      { title: "Apply Ice Packs", content: "Place ice packs or cold wet towels on neck, armpits, and groin - areas with blood vessels close to skin." },
      { title: "Monitor Temperature", content: "Continue cooling until body temperature drops to 38.3–39°C (101–102°F). Do not overcool." },
      { title: "Do Not Give Fluids if Unconscious", content: "Only give water if the person is conscious and able to drink." }
    ],
    warnings: [
      "Heat stroke can be fatal. Do not delay cooling while waiting for emergency services.",
      "Heat exhaustion (heavy sweating, weakness, nausea) can progress to heat stroke if untreated."
    ]
  },
  {
    id: "allergic",
    title: "Severe Allergic Reaction (Anaphylaxis)",
    description: "Respond to life-threatening allergic reactions",
    icon: Bug,
    severity: "critical",
    color: "bg-destructive/10 text-destructive",
    steps: [
      { title: "Recognize Symptoms", content: "Difficulty breathing, swelling of throat/tongue, widespread hives, dizziness, rapid heartbeat, nausea/vomiting, feeling of doom." },
      { title: "Call 112 Immediately", content: "Anaphylaxis can be fatal within minutes. Don't wait to see if symptoms improve." },
      { title: "Use Epinephrine (EpiPen)", content: "If available, inject epinephrine into outer thigh. Can be given through clothing. Hold for 10 seconds." },
      { title: "Position the Person", content: "If breathing is difficult, help them sit up. If they're dizzy/faint, lay them down with legs elevated." },
      { title: "Be Ready to Give Second Dose", content: "If symptoms don't improve in 5-15 minutes, a second dose of epinephrine may be needed." },
      { title: "Monitor Closely", content: "Symptoms can return hours later (biphasic reaction). Stay with them and watch for changes." },
      { title: "Begin CPR if Needed", content: "If they become unresponsive and stop breathing, begin CPR immediately." }
    ],
    warnings: [
      "Always call 112 even if epinephrine is given - they need monitoring.",
      "People with known severe allergies should carry two epinephrine auto-injectors at all times."
    ]
  },
  {
    id: "infant-choking",
    title: "Infant Choking (Under 1 Year)",
    description: "Clear airway obstruction in babies",
    icon: Baby,
    severity: "critical",
    color: "bg-destructive/10 text-destructive",
    steps: [
      { title: "Recognize Signs", content: "Infant cannot cry, cough, or breathe. May have bluish skin color. Appears distressed." },
      { title: "Call 112", content: "Have someone call emergency services while you begin first aid." },
      { title: "Position for Back Blows", content: "Hold infant face-down along your forearm, supporting their head. Rest your arm on your thigh." },
      { title: "Give 5 Back Blows", content: "Using the heel of your hand, give 5 firm back blows between the shoulder blades." },
      { title: "Turn for Chest Thrusts", content: "Turn infant face-up, supporting head and neck. Keep head lower than chest." },
      { title: "Give 5 Chest Thrusts", content: "Place 2 fingers on breastbone just below nipple line. Give 5 quick downward thrusts (about 4 cm / ≈1.5 inches deep)." },
      { title: "Repeat", content: "Continue alternating 5 back blows and 5 chest thrusts until object is expelled or infant becomes unconscious." },
      { title: "If Unconscious", content: "Begin infant CPR. Check mouth for visible objects before giving breaths." }
    ],
    warnings: [
      "Never perform abdominal thrusts (Heimlich) on infants.",
      "Do not do a blind finger sweep - only remove visible objects."
    ]
  },
  {
    id: "seizure",
    title: "Seizure Response",
    description: "Keep someone safe during a seizure",
    icon: Zap,
    severity: "high",
    color: "bg-chart-4/10 text-chart-4",
    steps: [
      { title: "Stay Calm", content: "Most seizures end on their own within a few minutes. Your job is to keep them safe." },
      { title: "Time the Seizure", content: "Note when it started. Call 112 if it lasts more than 5 minutes." },
      { title: "Clear the Area", content: "Move hard or sharp objects away. Cushion their head with something soft." },
      { title: "Do NOT Restrain", content: "Don't try to hold them down or stop their movements. Let the seizure run its course." },
      { title: "Do NOT Put Anything in Mouth", content: "They cannot swallow their tongue. Putting objects in mouth can cause injury." },
      { title: "Turn on Side", content: "Once convulsions stop, gently turn them on their side (recovery position) to keep airway clear." },
      { title: "Stay Until Fully Alert", content: "They may be confused or sleepy afterward. Stay with them until they're fully aware." }
    ],
    warnings: [
      "Call 112 if: seizure lasts 5+ minutes, person doesn't regain consciousness, another seizure occurs, person is injured, pregnant, or has diabetes.",
      "Never try to force their mouth open or hold down their tongue."
    ]
  }
]

export default function EmergencyPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedGuide, setSelectedGuide] = useState<typeof emergencyGuides[0] | null>(null)

  const filteredGuides = emergencyGuides.filter((guide) =>
    guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    guide.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const criticalGuides = filteredGuides.filter(g => g.severity === "critical")
  const highGuides = filteredGuides.filter(g => g.severity === "high")

  if (selectedGuide) {
    return (
      <div className="space-y-6">
        {/* Back Button */}
        <Button variant="ghost" onClick={() => setSelectedGuide(null)} className="mb-2">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to All Guides
        </Button>

        {/* Emergency Call Banner */}
        <Card className="bg-destructive/10 border-destructive/30">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Phone className="h-6 w-6 text-destructive" />
              <div>
                <p className="font-semibold text-foreground">Need immediate help?</p>
                <p className="text-sm text-muted-foreground">Call emergency services right away</p>
              </div>
            </div>
            <Button variant="destructive" asChild>
              <a href="tel:112">Call 112</a>
            </Button>
          </CardContent>
        </Card>

        {/* Guide Content */}
        <Card>
          <CardHeader>
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-lg ${selectedGuide.color}`}>
                <selectedGuide.icon className="h-8 w-8" />
              </div>
              <div>
                <Badge variant={selectedGuide.severity === "critical" ? "destructive" : "secondary"} className="mb-2">
                  {selectedGuide.severity === "critical" ? "Life-Threatening" : "Urgent"}
                </Badge>
                <CardTitle className="text-2xl">{selectedGuide.title}</CardTitle>
                <CardDescription className="text-base mt-1">{selectedGuide.description}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Steps */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Step-by-Step Instructions</h3>
              <div className="space-y-4">
                {selectedGuide.steps.map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1 pt-1">
                      <h4 className="font-semibold text-foreground">{step.title}</h4>
                      <p className="text-muted-foreground mt-1">{step.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Warnings */}
            <Card className="bg-chart-4/5 border-chart-4/20">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-chart-4" />
                  Important Warnings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {selectedGuide.warnings.map((warning, index) => (
                    <li key={index} className="text-sm text-muted-foreground flex gap-2">
                      <span className="text-chart-4">•</span>
                      {warning}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-3">
            <AlertTriangle className="h-8 w-8 text-destructive" />
            Emergency First Aid
          </h1>
          <p className="text-muted-foreground mt-1">
            Step-by-step guides for life-threatening emergencies
          </p>
        </div>
        <Button variant="destructive" size="lg" asChild>
          <a href="tel:112">
            <Phone className="h-5 w-5 mr-2" />
            Call 112
          </a>
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search emergency guides..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Critical Emergencies */}
      {criticalGuides.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-destructive"></span>
            Life-Threatening Emergencies
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {criticalGuides.map((guide) => (
              <Card 
                key={guide.id} 
                className="hover:shadow-md transition-shadow cursor-pointer border-destructive/20 hover:border-destructive/40"
                onClick={() => setSelectedGuide(guide)}
              >
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg ${guide.color}`}>
                      <guide.icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{guide.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{guide.description}</p>
                      <div className="flex items-center gap-2 mt-3 text-sm text-primary">
                        View guide <ChevronRight className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* High Priority Emergencies */}
      {highGuides.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-chart-4"></span>
            Urgent Situations
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {highGuides.map((guide) => (
              <Card 
                key={guide.id} 
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedGuide(guide)}
              >
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg ${guide.color}`}>
                      <guide.icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{guide.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{guide.description}</p>
                      <div className="flex items-center gap-2 mt-3 text-sm text-primary">
                        View guide <ChevronRight className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {filteredGuides.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <AlertTriangle className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No guides found</h3>
            <p className="text-muted-foreground">
              Try searching for a different emergency situation.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Disclaimer */}
      <Card className="bg-muted/50">
        <CardContent className="p-4">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Important:</strong> These guides are for educational purposes and to help you respond while 
            professional help is on the way. They do not replace professional medical training or emergency services. 
            Always call emergency services (112 in India) for life-threatening situations.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
