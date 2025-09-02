"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"

type ButterType = "softened" | "melted"

export default function ButterCalculator() {
  const [amount, setAmount] = useState("")
  const [wattage, setWattage] = useState("")
  const [butterType, setButterType] = useState<ButterType>("softened")
  const [result, setResult] = useState<string | null>(null)

  const calculateTime = () => {
    const butterAmount = parseFloat(amount)
    const microwaveWattage = parseInt(wattage)

    if (!butterAmount || !microwaveWattage) {
      setResult("Please enter valid amounts")
      return
    }

    // Base time calculations (in seconds) for 1 stick (113g) of butter at 1000W
    const baseTimesSoftened = {
      1000: 10,
      900: 12,
      800: 15,
      700: 18,
      600: 22,
      500: 28
    }

    const baseTimesMelted = {
      1000: 45,
      900: 55,
      800: 65,
      700: 75,
      600: 90,
      500: 110
    }

    // Get base time for closest wattage
    const baseTimes = butterType === "softened" ? baseTimesSoftened : baseTimesMelted
    const wattages = Object.keys(baseTimes).map(Number).sort((a, b) => b - a)
    const closestWattage = wattages.reduce((prev, curr) => 
      Math.abs(curr - microwaveWattage) < Math.abs(prev - microwaveWattage) ? curr : prev
    )

    let baseTime = baseTimes[closestWattage as keyof typeof baseTimes]
    
    // Adjust for actual wattage
    baseTime = baseTime * (1000 / microwaveWattage)
    
    // Adjust for amount (1 stick = 113g = 1/2 cup = 8 tablespoons)
    const sticks = butterAmount / 113
    let adjustedTime = baseTime * sticks

    // Convert to minutes and seconds
    const minutes = Math.floor(adjustedTime / 60)
    const seconds = Math.round(adjustedTime % 60)

    const timeString = minutes > 0 
      ? `${minutes}:${seconds.toString().padStart(2, '0')}`
      : `${seconds} seconds`

    const tips = butterType === "softened" 
      ? "Start with 50% power. Check every 5-10 seconds to avoid over-softening."
      : "Use 50% power. Stir every 15-20 seconds to prevent hot spots."

    setResult(`${timeString} at 50% power\n\nTip: ${tips}`)
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Butter Calculator</CardTitle>
        <CardDescription>
          Calculate the perfect microwave time for your butter
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="amount">Butter Amount (grams)</Label>
          <Input
            id="amount"
            type="number"
            placeholder="113 (1 stick)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="wattage">Microwave Wattage</Label>
          <Input
            id="wattage"
            type="number"
            placeholder="1000"
            value={wattage}
            onChange={(e) => setWattage(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label>Desired State</Label>
          <Select value={butterType} onValueChange={(value: ButterType) => setButterType(value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="softened">Softened</SelectItem>
              <SelectItem value="melted">Melted</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button onClick={calculateTime} className="w-full">
          Calculate Time
        </Button>

        {result && (
          <div className="p-4 bg-muted rounded-lg">
            <div className="whitespace-pre-line text-sm">
              {result}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}