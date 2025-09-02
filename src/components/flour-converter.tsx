"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function FlourConverter() {
  const [grams, setGrams] = useState("")
  const [cups, setCups] = useState("")
  const [result, setResult] = useState<string | null>(null)

  // 1 cup all-purpose flour = 120 grams
  const GRAMS_PER_CUP = 120

  const convertGramsToCups = () => {
    const gramAmount = parseFloat(grams)
    if (!gramAmount) {
      setResult("Please enter a valid amount in grams")
      return
    }

    const cupAmount = gramAmount / GRAMS_PER_CUP
    const wholeCups = Math.floor(cupAmount)
    const remainingFraction = cupAmount - wholeCups

    let fractionText = ""
    if (remainingFraction >= 0.875) fractionText = "7/8"
    else if (remainingFraction >= 0.75) fractionText = "3/4" 
    else if (remainingFraction >= 0.625) fractionText = "5/8"
    else if (remainingFraction >= 0.5) fractionText = "1/2"
    else if (remainingFraction >= 0.375) fractionText = "3/8"
    else if (remainingFraction >= 0.25) fractionText = "1/4"
    else if (remainingFraction >= 0.125) fractionText = "1/8"
    else fractionText = ""

    let resultText = ""
    if (wholeCups > 0 && fractionText) {
      resultText = `${wholeCups} ${fractionText} cups`
    } else if (wholeCups > 0) {
      resultText = `${wholeCups} cup${wholeCups > 1 ? 's' : ''}`
    } else if (fractionText) {
      resultText = `${fractionText} cup`
    } else {
      resultText = `${cupAmount.toFixed(3)} cups`
    }

    setResult(`${gramAmount}g = ${resultText}`)
  }

  const convertCupsToGrams = () => {
    const cupAmount = parseFloat(cups)
    if (!cupAmount) {
      setResult("Please enter a valid amount in cups")
      return
    }

    const gramAmount = cupAmount * GRAMS_PER_CUP
    setResult(`${cupAmount} cup${cupAmount !== 1 ? 's' : ''} = ${Math.round(gramAmount)}g`)
  }

  const clearAll = () => {
    setGrams("")
    setCups("")
    setResult(null)
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Flour Converter</CardTitle>
        <CardDescription>
          Convert between grams and cups for all-purpose flour
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="grams">Grams</Label>
          <Input
            id="grams"
            type="number"
            placeholder="120"
            value={grams}
            onChange={(e) => setGrams(e.target.value)}
          />
          <Button 
            onClick={convertGramsToCups} 
            variant="outline" 
            className="w-full"
            disabled={!grams}
          >
            Convert to Cups
          </Button>
        </div>
        
        <div className="flex items-center justify-center py-2">
          <div className="text-muted-foreground text-sm">OR</div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="cups">Cups</Label>
          <Input
            id="cups"
            type="number"
            step="0.125"
            placeholder="1"
            value={cups}
            onChange={(e) => setCups(e.target.value)}
          />
          <Button 
            onClick={convertCupsToGrams} 
            variant="outline" 
            className="w-full"
            disabled={!cups}
          >
            Convert to Grams
          </Button>
        </div>

        {result && (
          <div className="p-4 bg-muted rounded-lg">
            <div className="text-sm font-medium text-center">
              {result}
            </div>
          </div>
        )}

        <Button onClick={clearAll} variant="ghost" className="w-full">
          Clear All
        </Button>

        <div className="text-xs text-muted-foreground text-center">
          Based on 1 cup = 120g all-purpose flour
        </div>
      </CardContent>
    </Card>
  )
}