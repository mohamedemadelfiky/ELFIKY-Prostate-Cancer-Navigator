import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Info, Activity, Calculator } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip.jsx'
import { Alert, AlertDescription } from '@/components/ui/alert.jsx'
import { Progress } from '@/components/ui/progress.jsx'

const LifeExpectancy = ({ data, setData }) => {
  const [lifeExpectancy, setLifeExpectancy] = useState(null)
  const [treatmentRecommendation, setTreatmentRecommendation] = useState('')
  const [g8Score, setG8Score] = useState(null)
  const [frailtyStatus, setFrailtyStatus] = useState('')

  const handleInputChange = (field, value) => {
    setData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const ecogScores = [
    { value: '0', label: '0 - Fully active', description: 'Able to carry on all pre-disease performance without restriction', impact: 0 },
    { value: '1', label: '1 - Restricted in strenuous activity', description: 'Restricted in physically strenuous activity but ambulatory', impact: -2 },
    { value: '2', label: '2 - Ambulatory, up >50% of time', description: 'Ambulatory and capable of all selfcare but unable to carry out work', impact: -5 },
    { value: '3', label: '3 - Limited selfcare, confined >50%', description: 'Capable of only limited selfcare', impact: -10 },
    { value: '4', label: '4 - Completely disabled', description: 'Completely disabled; cannot carry on any selfcare', impact: -15 }
  ]

  const charlsonScores = [
    { value: '0', label: '0 - No comorbidities', description: 'No significant comorbid conditions', impact: 0 },
    { value: '1-2', label: '1-2 - Mild comorbidities', description: 'Mild comorbid conditions (e.g., diabetes, mild heart disease)', impact: -2 },
    { value: '3-4', label: '3-4 - Moderate comorbidities', description: 'Moderate comorbid conditions (e.g., moderate heart disease, COPD)', impact: -5 },
    { value: '5-6', label: '5-6 - Severe comorbidities', description: 'Severe comorbid conditions (e.g., severe heart failure, liver disease)', impact: -8 },
    { value: '>6', label: '>6 - Very severe comorbidities', description: 'Very severe comorbid conditions with significant impact on survival', impact: -12 }
  ]

  // Life expectancy calculation based on age, ECOG, and Charlson
  const calculateLifeExpectancy = () => {
    const age = parseInt(data.age)
    const ecog = data.ecog
    const charlson = data.charlson

    if (!age || !ecog || !charlson) {
      setLifeExpectancy(null)
      setTreatmentRecommendation('')
      return
    }

    // Base life expectancy from European life tables (simplified)
    let baseLifeExpectancy
    if (age < 60) baseLifeExpectancy = 25
    else if (age < 65) baseLifeExpectancy = 20
    else if (age < 70) baseLifeExpectancy = 16
    else if (age < 75) baseLifeExpectancy = 12
    else if (age < 80) baseLifeExpectancy = 9
    else if (age < 85) baseLifeExpectancy = 6
    else baseLifeExpectancy = 4

    // Apply ECOG impact
    const ecogImpact = ecogScores.find(s => s.value === ecog)?.impact || 0
    
    // Apply Charlson impact
    const charlsonImpact = charlsonScores.find(s => s.value === charlson)?.impact || 0

    // Calculate adjusted life expectancy
    const adjustedLifeExpectancy = Math.max(1, baseLifeExpectancy + ecogImpact + charlsonImpact)

    setLifeExpectancy(adjustedLifeExpectancy)

    // Treatment recommendations based on life expectancy
    if (adjustedLifeExpectancy >= 10) {
      setTreatmentRecommendation('Candidate for curative treatment. Life expectancy >10 years supports aggressive intervention.')
    } else if (adjustedLifeExpectancy >= 5) {
      setTreatmentRecommendation('Consider individualized treatment approach. Moderate life expectancy may benefit from treatment.')
    } else {
      setTreatmentRecommendation('Consider palliative/watchful waiting approach. Limited life expectancy may not benefit from aggressive treatment.')
    }

    // Calculate G8 score (simplified)
    calculateG8Score(age, ecog, charlson)
  }

  const calculateG8Score = (age, ecog, charlson) => {
    let score = 0
    
    // Age component
    if (age < 80) score += 2
    else if (age >= 80 && age <= 85) score += 1
    else score += 0

    // ECOG component (mobility)
    if (ecog === '0' || ecog === '1') score += 2
    else if (ecog === '2') score += 1
    else score += 0

    // Comorbidity component (simplified)
    if (charlson === '0') score += 2
    else if (charlson === '1-2') score += 1
    else score += 0

    // Add baseline points for other G8 components (simplified)
    score += 8 // Baseline for food intake, weight, BMI, medications, health status

    setG8Score(score)

    // Frailty assessment
    if (score > 14) {
      setFrailtyStatus('Fit - No geriatric evaluation needed')
    } else {
      setFrailtyStatus('Vulnerable/Frail - Full geriatric evaluation mandatory')
    }
  }

  useEffect(() => {
    if (data.age && data.ecog && data.charlson) {
      calculateLifeExpectancy()
    }
  }, [data])

  const getLifeExpectancyColor = (years) => {
    if (years >= 10) return 'text-green-600'
    if (years >= 5) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getG8Color = (score) => {
    if (score > 14) return 'bg-green-100 text-green-800 border-green-200'
    return 'bg-orange-100 text-orange-800 border-orange-200'
  }

  return (
    <div className="space-y-6">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="h-5 w-5" />
            <span>Life Expectancy Calculator</span>
            <Badge variant="outline">EAU 2025</Badge>
          </CardTitle>
          <CardDescription>
            Estimate life expectancy based on age, ECOG performance status, and Charlson Comorbidity Index
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Age */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Label htmlFor="age">Age (years)</Label>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Patient age is the primary factor in life expectancy</p>
                      <p>Based on European life expectancy tables</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <Input
                id="age"
                type="number"
                placeholder="Enter age"
                value={data.age}
                onChange={(e) => handleInputChange('age', e.target.value)}
                min="0"
                max="120"
              />
            </div>

            {/* ECOG */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Label htmlFor="ecog">ECOG Performance Status</Label>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Functional status affects life expectancy</p>
                      <p>Higher ECOG scores indicate poorer prognosis</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <Select value={data.ecog} onValueChange={(value) => handleInputChange('ecog', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select ECOG" />
                </SelectTrigger>
                <SelectContent>
                  {ecogScores.map((score) => (
                    <SelectItem key={score.value} value={score.value}>
                      <div className="flex flex-col">
                        <span className="font-medium">{score.label}</span>
                        <span className="text-sm text-muted-foreground">{score.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Charlson */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Label htmlFor="charlson">Charlson Comorbidity Index</Label>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Comorbidity burden significantly impacts survival</p>
                      <p>Higher scores indicate more severe comorbidities</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <Select value={data.charlson} onValueChange={(value) => handleInputChange('charlson', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Charlson score" />
                </SelectTrigger>
                <SelectContent>
                  {charlsonScores.map((score) => (
                    <SelectItem key={score.value} value={score.value}>
                      <div className="flex flex-col">
                        <span className="font-medium">{score.label}</span>
                        <span className="text-sm text-muted-foreground">{score.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Results */}
          {lifeExpectancy !== null && (
            <div className="space-y-4">
              {/* Life Expectancy Result */}
              <Alert className="border-2">
                <Activity className="h-4 w-4" />
                <AlertDescription>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">Estimated Life Expectancy:</span>
                      <span className={`text-2xl font-bold ${getLifeExpectancyColor(lifeExpectancy)}`}>
                        {lifeExpectancy} years
                      </span>
                    </div>
                    <Progress value={(lifeExpectancy / 25) * 100} className="w-full" />
                    <p className="text-sm text-muted-foreground">{treatmentRecommendation}</p>
                  </div>
                </AlertDescription>
              </Alert>

              {/* G8 Score and Frailty Assessment */}
              {g8Score !== null && (
                <Alert className={`border-2 ${getG8Color(g8Score)}`}>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">G8 Score (Geriatric Assessment):</span>
                        <span className="text-xl font-bold">{g8Score}/17</span>
                      </div>
                      <p className="text-sm font-medium">{frailtyStatus}</p>
                      {g8Score <= 14 && (
                        <p className="text-sm">
                          Comprehensive geriatric assessment recommended before treatment decisions.
                        </p>
                      )}
                    </div>
                  </AlertDescription>
                </Alert>
              )}

              {/* Treatment Decision Guide */}
              <div className="bg-muted p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Treatment Decision Guide (EAU 2025)</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span><strong>≥10 years:</strong> Candidate for curative treatment (surgery/radiation)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span><strong>5-10 years:</strong> Consider individualized approach</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span><strong>&lt;5 years:</strong> Consider watchful waiting/palliative care</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <Button onClick={calculateLifeExpectancy} className="w-full">
            <Calculator className="h-4 w-4 mr-2" />
            Calculate Life Expectancy
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default LifeExpectancy

