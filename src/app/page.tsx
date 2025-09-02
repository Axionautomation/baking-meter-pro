"use client"

import { useState } from "react"
import ButterCalculator from "@/components/butter-calculator"
import FlourConverter from "@/components/flour-converter"
import { Button } from "@/components/ui/button"

export default function Home() {
  const [activeTab, setActiveTab] = useState<"butter" | "flour">("butter")

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 dark:from-slate-950 dark:to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100 mb-2">
            Baking Meter Pro
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Perfect measurements for perfect baking
          </p>
        </header>

        <div className="flex justify-center mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-1 shadow-sm">
            <Button
              variant={activeTab === "butter" ? "default" : "ghost"}
              onClick={() => setActiveTab("butter")}
              className="mr-1"
            >
              Butter Calculator
            </Button>
            <Button
              variant={activeTab === "flour" ? "default" : "ghost"}
              onClick={() => setActiveTab("flour")}
            >
              Flour Converter
            </Button>
          </div>
        </div>

        <div className="flex justify-center">
          {activeTab === "butter" ? <ButterCalculator /> : <FlourConverter />}
        </div>
      </div>
    </div>
  )
}
