import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Info, Calculator } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip.jsx'
import { Alert, AlertDescription } from '@/components/ui/alert.jsx'

const RiskStratification = ({ data, setData }) => {
  const [riskCategory, setRiskCategory] = useState('')
  const [riskDescription, setRiskDescription] = useState('')

  const handleInputChange = (field, value) => {
    setData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const psaRanges = [
    { value: '<10', label: '< 10 ng/mL', description: 'Low PSA level - associated with lower risk disease' },
    { value: '10-20', label: '10-20 ng/mL', description: 'Intermediate PSA level - moderate risk factor' },
    { value: '>20', label: '> 20 ng/mL', description: 'High PSA level - significant risk factor for advanced disease' }
  ]

  const isupGrades = [
    { value: '1', label: 'ISUP Grade 1 (Gleason 3+3=6)', description: 'Low-grade cancer with minimal architectural distortion. Lowest risk of progression.' },
    { value: '2', label: 'ISUP Grade 2 (Gleason 3+4=7)', description: 'Intermediate-grade with predominantly pattern 3. Moderate risk of progression.' },
    { value: '3', label: 'ISUP Grade 3 (Gleason 4+3=7)', description: 'Intermediate-grade with predominantly pattern 4. Higher risk than Grade 2.' },
    { value: '4', label: 'ISUP Grade 4 (Gleason 4+4=8, 3+5=8, 5+3=8)', description: 'High-grade cancer with significant architectural distortion. High risk of progression.' },
    { value: '5', label: 'ISUP Grade 5 (Gleason 4+5=9, 5+4=9, 5+5=10)', description: 'Highest grade cancer with minimal glandular differentiation. Highest risk of progression.' }
  ]

  const tStages = [
    { value: 'T1a', label: 'T1a', description: 'Incidental finding ≤5% of resected tissue. Non-palpable, found during TURP.' },
    { value: 'T1b', label: 'T1b', description: 'Incidental finding >5% of resected tissue. Non-palpable, found during TURP.' },
    { value: 'T1c', label: 'T1c', description: 'Non-palpable, identified by needle biopsy (e.g., due to elevated PSA).' },
    { value: 'T2a', label: 'T2a', description: 'Palpable tumor involving ≤50% of one lobe. Confined to prostate.' },
    { value: 'T2b', label: 'T2b', description: 'Palpable tumor involving >50% of one lobe but not both lobes.' },
    { value: 'T2c', label: 'T2c', description: 'Palpable tumor involving both lobes. Still confined to prostate.' },
    { value: 'T3a', label: 'T3a', description: 'Extracapsular extension (unilateral or bilateral). Extends through prostatic capsule.' },
    { value: 'T3b', label: 'T3b', description: 'Tumor invades seminal vesicle(s). More advanced local disease.' },
    { value: 'T4', label: 'T4', description: 'Tumor invades adjacent structures (bladder neck, external sphincter, rectum, pelvic wall).' }
  ]

  const nodalStatus = [
    { value: 'N0', label: 'N0 - No regional lymph node metastasis', description: 'No evidence of cancer in regional lymph nodes' },
    { value: 'N1', label: 'N1 - Regional lymph node metastasis', description: 'Cancer has spread to regional pelvic lymph nodes' },
    { value: 'Nx', label: 'Nx - Cannot be assessed', description: 'Regional lymph nodes cannot be assessed' }
  ]

  const genomicTests = [
    { value: 'none', label: 'None performed', description: 'No genomic testing performed' },
    { value: 'oncotype', label: 'Oncotype DX GPS', description: 'Genomic Prostate Score - predicts aggressive disease risk' },
    { value: 'prolaris', label: 'Prolaris', description: 'Cell cycle progression score - predicts biochemical recurrence' },
    { value: 'decipher', label: 'Decipher', description: 'Genomic classifier - predicts metastasis risk after surgery' },
    { value: 'brca', label: 'BRCA1/2 testing', description: 'Hereditary cancer gene testing - impacts treatment decisions' }
  ]

  const calculateRisk = () => {
    const psa = data.psa
    const isup = parseInt(data.isup)
    const tStage = data.tStage
    const nodal = data.nodal

    // EAU 2025 Risk Classification
    if (nodal === 'N1' || tStage === 'T3a' || tStage === 'T3b' || tStage === 'T4' || psa === '>20' || isup >= 4) {
      setRiskCategory('High Risk')
      setRiskDescription('High-risk disease with significant risk of progression. Requires aggressive treatment approach.')
      return
    }

    if (isup === 3 || tStage === 'T2c' || (psa === '10-20' && tStage !== 'T1a')) {
      setRiskCategory('Unfavorable Intermediate Risk')
      setRiskDescription('Unfavorable intermediate-risk disease. Consider intensified treatment strategies.')
      return
    }

    if (isup === 2 && psa === '<10' && (tStage === 'T1c' || tStage === 'T2a' || tStage === 'T2b')) {
      setRiskCategory('Favorable Intermediate Risk')
      setRiskDescription('Favorable intermediate-risk disease. Multiple treatment options available.')
      return
    }

    if (isup === 1 && psa === '<10' && (tStage === 'T1a' || tStage === 'T1b' || tStage === 'T1c' || tStage === 'T2a')) {
      setRiskCategory('Low Risk')
      setRiskDescription('Low-risk disease. Active surveillance may be appropriate.')
      return
    }

    setRiskCategory('Indeterminate')
    setRiskDescription('Risk category cannot be determined with current data. Please complete all fields.')
  }

  useEffect(() => {
    if (data.psa && data.isup && data.tStage && data.nodal) {
      calculateRisk()
    }
  }, [data])

  const getRiskColor = (category) => {
    switch (category) {
      case 'Low Risk': return 'bg-green-100 text-green-800 border-green-200'
      case 'Favorable Intermediate Risk': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'Unfavorable Intermediate Risk': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'High Risk': return 'bg-red-100 text-red-800 border-red-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <div className="space-y-6">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calculator className="h-5 w-5" />
            <span>Risk Stratification Calculator</span>
            <Badge variant="outline">EAU 2025</Badge>
          </CardTitle>
          <CardDescription>
            Calculate prostate cancer risk based on PSA, ISUP grade, T-stage, nodal status, and genomic factors
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* PSA */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Label htmlFor="psa">PSA Level</Label>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Prostate-Specific Antigen</p>
                      <p>Higher levels associated with increased cancer risk</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <Select value={data.psa} onValueChange={(value) => handleInputChange('psa', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select PSA range" />
                </SelectTrigger>
                <SelectContent>
                  {psaRanges.map((range) => (
                    <SelectItem key={range.value} value={range.value}>
                      <div className="flex flex-col">
                        <span className="font-medium">{range.label}</span>
                        <span className="text-sm text-muted-foreground">{range.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* ISUP Grade */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Label htmlFor="isup">ISUP Grade Group</Label>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>International Society of Urological Pathology Grade</p>
                      <p>Based on Gleason score - measures cancer aggressiveness</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <Select value={data.isup} onValueChange={(value) => handleInputChange('isup', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select ISUP grade" />
                </SelectTrigger>
                <SelectContent>
                  {isupGrades.map((grade) => (
                    <SelectItem key={grade.value} value={grade.value}>
                      <div className="flex flex-col">
                        <span className="font-medium">{grade.label}</span>
                        <span className="text-sm text-muted-foreground">{grade.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* T-Stage */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Label htmlFor="tStage">T-Stage (Clinical)</Label>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Clinical T-stage based on digital rectal examination</p>
                      <p>Describes local extent of tumor</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <Select value={data.tStage} onValueChange={(value) => handleInputChange('tStage', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select T-stage" />
                </SelectTrigger>
                <SelectContent>
                  {tStages.map((stage) => (
                    <SelectItem key={stage.value} value={stage.value}>
                      <div className="flex flex-col">
                        <span className="font-medium">{stage.label}</span>
                        <span className="text-sm text-muted-foreground">{stage.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Nodal Status */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Label htmlFor="nodal">Nodal Status</Label>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Regional lymph node involvement</p>
                      <p>Based on CT/MRI or PSMA PET/CT</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <Select value={data.nodal} onValueChange={(value) => handleInputChange('nodal', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select nodal status" />
                </SelectTrigger>
                <SelectContent>
                  {nodalStatus.map((status) => (
                    <SelectItem key={status.value} value={status.value}>
                      <div className="flex flex-col">
                        <span className="font-medium">{status.label}</span>
                        <span className="text-sm text-muted-foreground">{status.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Genomic Testing */}
            <div className="space-y-2 md:col-span-2">
              <div className="flex items-center space-x-2">
                <Label htmlFor="genomic">Genomic Testing</Label>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Genomic tests help predict cancer behavior</p>
                      <p>Can guide treatment decisions and prognosis</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <Select value={data.genomic} onValueChange={(value) => handleInputChange('genomic', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select genomic test" />
                </SelectTrigger>
                <SelectContent>
                  {genomicTests.map((test) => (
                    <SelectItem key={test.value} value={test.value}>
                      <div className="flex flex-col">
                        <span className="font-medium">{test.label}</span>
                        <span className="text-sm text-muted-foreground">{test.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Risk Calculation Result */}
          {riskCategory && (
            <Alert className={`border-2 ${getRiskColor(riskCategory)}`}>
              <Calculator className="h-4 w-4" />
              <AlertDescription>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-lg">Risk Category: {riskCategory}</span>
                  </div>
                  <p className="text-sm">{riskDescription}</p>
                  {data.genomic && data.genomic !== 'none' && (
                    <p className="text-sm font-medium">
                      Genomic testing: {genomicTests.find(t => t.value === data.genomic)?.label}
                    </p>
                  )}
                </div>
              </AlertDescription>
            </Alert>
          )}

          <Button onClick={calculateRisk} className="w-full">
            <Calculator className="h-4 w-4 mr-2" />
            Recalculate Risk
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default RiskStratification

