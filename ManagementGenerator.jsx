import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible.jsx'
import { ChevronDown, ChevronRight, FileText, Target, Activity, AlertCircle, CheckCircle, Clock, Zap } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert.jsx'
import { Progress } from '@/components/ui/progress.jsx'

const ManagementGenerator = ({ patientData, riskData, lifeExpectancyData }) => {
  const [recommendations, setRecommendations] = useState(null)
  const [openSections, setOpenSections] = useState({})
  const [completionScore, setCompletionScore] = useState(0)

  const toggleSection = (sectionId) => {
    setOpenSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }))
  }

  const calculateCompletionScore = () => {
    let score = 0
    let total = 0

    // Patient data completeness
    const patientFields = ['name', 'id', 'age', 'ecog']
    patientFields.forEach(field => {
      total += 1
      if (patientData[field]) score += 1
    })

    // Risk data completeness
    const riskFields = ['psa', 'isup', 'tStage', 'nodal']
    riskFields.forEach(field => {
      total += 1
      if (riskData[field]) score += 1
    })

    // Life expectancy data completeness
    const lifeFields = ['age', 'ecog', 'charlson']
    lifeFields.forEach(field => {
      total += 1
      if (lifeExpectancyData[field]) score += 1
    })

    return Math.round((score / total) * 100)
  }

  const generateRecommendations = () => {
    const age = parseInt(patientData.age || lifeExpectancyData.age)
    const ecog = patientData.ecog || lifeExpectancyData.ecog
    const psa = riskData.psa
    const isup = parseInt(riskData.isup)
    const tStage = riskData.tStage
    const nodal = riskData.nodal
    const charlson = lifeExpectancyData.charlson

    // Calculate risk category
    let riskCategory = 'Indeterminate'
    let lifeExpectancy = 10 // Default

    if (age && ecog && charlson) {
      // Simplified life expectancy calculation
      let baseLE = age < 70 ? 15 : age < 80 ? 10 : 5
      if (ecog >= '2') baseLE -= 3
      if (charlson === '3-4' || charlson === '5-6') baseLE -= 2
      if (charlson === '>6') baseLE -= 5
      lifeExpectancy = Math.max(1, baseLE)
    }

    // Risk stratification
    if (nodal === 'N1' || tStage === 'T3a' || tStage === 'T3b' || tStage === 'T4' || psa === '>20' || isup >= 4) {
      riskCategory = 'High Risk'
    } else if (isup === 3 || tStage === 'T2c' || (psa === '10-20' && tStage !== 'T1a')) {
      riskCategory = 'Unfavorable Intermediate Risk'
    } else if (isup === 2 && psa === '<10' && (tStage === 'T1c' || tStage === 'T2a' || tStage === 'T2b')) {
      riskCategory = 'Favorable Intermediate Risk'
    } else if (isup === 1 && psa === '<10' && (tStage === 'T1a' || tStage === 'T1b' || tStage === 'T1c' || tStage === 'T2a')) {
      riskCategory = 'Low Risk'
    }

    const recommendations = {
      summary: {
        riskCategory,
        lifeExpectancy,
        treatmentIntent: lifeExpectancy >= 10 ? 'Curative' : lifeExpectancy >= 5 ? 'Individualized' : 'Palliative'
      },
      primary: generatePrimaryTreatment(riskCategory, lifeExpectancy, age, ecog),
      followUp: generateFollowUp(riskCategory, lifeExpectancy),
      monitoring: generateMonitoring(riskCategory),
      supportive: generateSupportiveCare(age, ecog, charlson),
      counseling: generateCounseling(riskCategory, lifeExpectancy, age)
    }

    setRecommendations(recommendations)
  }

  const generatePrimaryTreatment = (risk, lifeExp, age, ecog) => {
    const treatments = []

    if (lifeExp < 5 || ecog >= '3') {
      treatments.push({
        title: 'Watchful Waiting',
        priority: 'Primary',
        description: 'Conservative management with symptom-directed care',
        details: [
          'Regular clinical assessment every 3-6 months',
          'PSA monitoring every 6 months',
          'Symptom-directed palliative care',
          'Consider ADT if symptomatic progression'
        ],
        icon: <Clock className="h-4 w-4" />
      })
    } else if (risk === 'Low Risk') {
      treatments.push({
        title: 'Active Surveillance',
        priority: 'Primary',
        description: 'Close monitoring with curative intent if progression',
        details: [
          'PSA every 3-6 months',
          'DRE every 6-12 months',
          'Repeat biopsy at 1 year, then every 2-3 years',
          'MRI every 1-2 years',
          'Trigger for treatment: PSA-DT <3 years, grade progression, volume increase'
        ],
        icon: <Activity className="h-4 w-4" />
      })

      if (lifeExp >= 10) {
        treatments.push({
          title: 'Radical Prostatectomy',
          priority: 'Alternative',
          description: 'Surgical removal of prostate with curative intent',
          details: [
            'Robot-assisted laparoscopic approach preferred',
            'Nerve-sparing technique when oncologically safe',
            'Extended pelvic lymph node dissection if indicated',
            'Consider in younger patients or patient preference'
          ],
          icon: <Target className="h-4 w-4" />
        })

        treatments.push({
          title: 'External Beam Radiotherapy',
          priority: 'Alternative',
          description: 'Definitive radiation therapy with curative intent',
          details: [
            'IMRT/VMAT technique, 74-80 Gy',
            'Image-guided radiotherapy',
            'Consider hypofractionation',
            'Suitable for patients unfit for surgery'
          ],
          icon: <Zap className="h-4 w-4" />
        })
      }
    } else if (risk === 'Favorable Intermediate Risk') {
      if (lifeExp >= 10) {
        treatments.push({
          title: 'Radical Prostatectomy',
          priority: 'Primary',
          description: 'Surgical treatment with excellent outcomes',
          details: [
            'Robot-assisted laparoscopic approach',
            'Nerve-sparing when oncologically appropriate',
            'Consider extended PLND if >5% risk',
            'Excellent cancer control in this risk group'
          ],
          icon: <Target className="h-4 w-4" />
        })

        treatments.push({
          title: 'External Beam Radiotherapy',
          priority: 'Primary',
          description: 'Definitive radiation with excellent outcomes',
          details: [
            'IMRT/VMAT, 76-80 Gy to prostate',
            'Consider short-term ADT (4-6 months)',
            'Image-guided technique',
            'Hypofractionation option available'
          ],
          icon: <Zap className="h-4 w-4" />
        })
      }

      treatments.push({
        title: 'Active Surveillance',
        priority: 'Alternative',
        description: 'Careful monitoring in select patients',
        details: [
          'Strict selection criteria',
          'More intensive monitoring than low-risk',
          'PSA every 3 months',
          'Consider genomic testing'
        ],
        icon: <Activity className="h-4 w-4" />
      })
    } else if (risk === 'Unfavorable Intermediate Risk' || risk === 'High Risk') {
      if (lifeExp >= 10) {
        treatments.push({
          title: 'Radical Prostatectomy',
          priority: 'Primary',
          description: 'Surgery with extended lymph node dissection',
          details: [
            'Robot-assisted laparoscopic approach',
            'Extended pelvic lymph node dissection',
            'Consider neoadjuvant therapy in high-risk',
            'Multiparametric MRI for staging'
          ],
          icon: <Target className="h-4 w-4" />
        })

        treatments.push({
          title: 'External Beam Radiotherapy + ADT',
          priority: 'Primary',
          description: 'Combined modality treatment',
          details: [
            'IMRT/VMAT, 76-80 Gy to prostate',
            'Long-term ADT (18-36 months)',
            'Consider pelvic nodal irradiation',
            'PSMA PET/CT for staging'
          ],
          icon: <Zap className="h-4 w-4" />
        })
      } else {
        treatments.push({
          title: 'Androgen Deprivation Therapy',
          priority: 'Primary',
          description: 'Hormonal therapy as primary treatment',
          details: [
            'LHRH agonist or antagonist',
            'Consider combined androgen blockade',
            'Monitor for side effects',
            'Bone health measures'
          ],
          icon: <Target className="h-4 w-4" />
        })
      }
    }

    return treatments
  }

  const generateFollowUp = (risk, lifeExp) => {
    const followUp = {
      immediate: [],
      shortTerm: [],
      longTerm: []
    }

    if (risk === 'Low Risk') {
      followUp.immediate = [
        'Discuss active surveillance protocol',
        'Patient education on warning signs',
        'Baseline quality of life assessment'
      ]
      followUp.shortTerm = [
        'PSA at 3 months',
        'Clinical assessment at 6 months',
        'Repeat biopsy at 12 months'
      ]
      followUp.longTerm = [
        'Annual PSA and DRE',
        'MRI every 2 years',
        'Biopsy every 3 years if stable'
      ]
    } else if (risk.includes('Intermediate')) {
      followUp.immediate = [
        'Multidisciplinary team discussion',
        'Staging completion (PSMA PET if indicated)',
        'Treatment planning'
      ]
      followUp.shortTerm = [
        'Post-treatment PSA at 6 weeks (surgery) or 3 months (RT)',
        'Toxicity assessment',
        'Functional outcome evaluation'
      ]
      followUp.longTerm = [
        'PSA every 6 months for 5 years',
        'Annual clinical assessment',
        'Late toxicity monitoring'
      ]
    } else if (risk === 'High Risk') {
      followUp.immediate = [
        'Complete staging workup',
        'Multidisciplinary team consultation',
        'Consider clinical trial enrollment'
      ]
      followUp.shortTerm = [
        'Post-treatment PSA monitoring',
        'Imaging at 3-6 months',
        'Toxicity management'
      ]
      followUp.longTerm = [
        'PSA every 3-6 months',
        'Imaging every 6-12 months',
        'Long-term toxicity monitoring'
      ]
    }

    return followUp
  }

  const generateMonitoring = (risk) => {
    const monitoring = []

    monitoring.push({
      parameter: 'PSA',
      frequency: risk === 'High Risk' ? 'Every 3 months' : 'Every 6 months',
      notes: 'Primary marker for disease progression'
    })

    monitoring.push({
      parameter: 'Clinical Assessment',
      frequency: risk === 'High Risk' ? 'Every 3 months' : 'Every 6 months',
      notes: 'Symptom evaluation and physical examination'
    })

    if (risk !== 'Low Risk') {
      monitoring.push({
        parameter: 'Imaging',
        frequency: 'Every 6-12 months',
        notes: 'PSMA PET/CT or conventional imaging based on PSA'
      })
    }

    monitoring.push({
      parameter: 'Quality of Life',
      frequency: 'Every 6 months',
      notes: 'Functional assessment and symptom evaluation'
    })

    return monitoring
  }

  const generateSupportiveCare = (age, ecog, charlson) => {
    const supportive = []

    if (age >= 70 || ecog >= '1') {
      supportive.push({
        category: 'Geriatric Assessment',
        recommendations: [
          'Comprehensive geriatric assessment',
          'Functional status evaluation',
          'Cognitive screening',
          'Social support assessment'
        ]
      })
    }

    supportive.push({
      category: 'Bone Health',
      recommendations: [
        'Calcium 1200mg + Vitamin D 800-1000 IU daily',
        'Weight-bearing exercise',
        'DEXA scan baseline',
        'Fall prevention strategies'
      ]
    })

    supportive.push({
      category: 'Cardiovascular Health',
      recommendations: [
        'Blood pressure monitoring',
        'Lipid profile assessment',
        'Diabetes screening',
        'Exercise counseling'
      ]
    })

    supportive.push({
      category: 'Psychological Support',
      recommendations: [
        'Anxiety and depression screening',
        'Support group referral',
        'Sexual health counseling',
        'Family support resources'
      ]
    })

    return supportive
  }

  const generateCounseling = (risk, lifeExp, age) => {
    const counseling = []

    counseling.push({
      topic: 'Prognosis',
      points: [
        `Risk category: ${risk}`,
        `Estimated life expectancy: ${lifeExp} years`,
        'Disease-specific survival excellent with appropriate treatment',
        'Treatment benefits vs. risks discussion'
      ]
    })

    counseling.push({
      topic: 'Treatment Options',
      points: [
        'Multiple effective treatment options available',
        'Treatment choice based on individual factors',
        'Importance of shared decision-making',
        'Second opinion encouraged for complex cases'
      ]
    })

    counseling.push({
      topic: 'Side Effects',
      points: [
        'Urinary incontinence and erectile dysfunction risks',
        'Bowel dysfunction with radiation',
        'Hormonal side effects with ADT',
        'Quality of life considerations'
      ]
    })

    if (age < 65) {
      counseling.push({
        topic: 'Fertility',
        points: [
          'Sperm banking before treatment',
          'Impact on fertility and sexual function',
          'Family planning considerations',
          'Reproductive counseling referral'
        ]
      })
    }

    return counseling
  }

  useEffect(() => {
    const score = calculateCompletionScore()
    setCompletionScore(score)
    
    if (score >= 70) {
      generateRecommendations()
    } else {
      setRecommendations(null)
    }
  }, [patientData, riskData, lifeExpectancyData])

  const renderTreatment = (treatment, index) => (
    <Card key={index} className="border-l-4 border-l-primary">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {treatment.icon}
            <CardTitle className="text-lg">{treatment.title}</CardTitle>
            <Badge variant={treatment.priority === 'Primary' ? 'default' : 'secondary'}>
              {treatment.priority}
            </Badge>
          </div>
        </div>
        <CardDescription>{treatment.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-1">
          {treatment.details.map((detail, idx) => (
            <li key={idx} className="flex items-start space-x-2 text-sm">
              <CheckCircle className="h-3 w-3 text-green-500 mt-1 flex-shrink-0" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )

  const renderSection = (sectionKey, title, icon, content) => (
    <Collapsible
      key={sectionKey}
      open={openSections[sectionKey]}
      onOpenChange={() => toggleSection(sectionKey)}
    >
      <CollapsibleTrigger asChild>
        <Button
          variant="ghost"
          className="w-full justify-start p-4 h-auto hover:bg-muted/50 transition-colors"
        >
          <div className="flex items-center space-x-3">
            {openSections[sectionKey] ? 
              <ChevronDown className="h-4 w-4" /> : 
              <ChevronRight className="h-4 w-4" />
            }
            {icon}
            <span className="font-medium text-lg">{title}</span>
          </div>
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="px-4 pb-4">
        <div className="bg-muted/30 p-4 rounded-lg">
          {content}
        </div>
      </CollapsibleContent>
    </Collapsible>
  )

  return (
    <div className="space-y-6">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>Automatic Management Generator</span>
            <Badge variant="outline">EAU 2025</Badge>
          </CardTitle>
          <CardDescription>
            Personalized treatment recommendations based on patient data and risk assessment
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Data Completeness */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Data Completeness</span>
              <span className="text-sm text-muted-foreground">{completionScore}%</span>
            </div>
            <Progress value={completionScore} className="w-full" />
            {completionScore < 70 && (
              <p className="text-sm text-muted-foreground">
                Complete at least 70% of patient data to generate recommendations
              </p>
            )}
          </div>

          {recommendations ? (
            <div className="space-y-4">
              {/* Summary */}
              <Alert className="border-2 border-blue-200 bg-blue-50">
                <Target className="h-4 w-4" />
                <AlertDescription>
                  <div className="space-y-2">
                    <h3 className="font-semibold">Treatment Summary</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Risk Category:</span>
                        <br />
                        {recommendations.summary.riskCategory}
                      </div>
                      <div>
                        <span className="font-medium">Life Expectancy:</span>
                        <br />
                        {recommendations.summary.lifeExpectancy} years
                      </div>
                      <div>
                        <span className="font-medium">Treatment Intent:</span>
                        <br />
                        {recommendations.summary.treatmentIntent}
                      </div>
                    </div>
                  </div>
                </AlertDescription>
              </Alert>

              {/* Primary Treatment Options */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Primary Treatment Options</h3>
                <div className="space-y-4">
                  {recommendations.primary.map((treatment, index) => 
                    renderTreatment(treatment, index)
                  )}
                </div>
              </div>

              {/* Expandable Sections */}
              <div className="space-y-2">
                {renderSection('followUp', 'Follow-up Schedule', <Clock className="h-4 w-4" />, (
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Immediate (0-3 months)</h4>
                      <ul className="space-y-1">
                        {recommendations.followUp.immediate.map((item, idx) => (
                          <li key={idx} className="flex items-start space-x-2 text-sm">
                            <CheckCircle className="h-3 w-3 text-green-500 mt-1 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Short-term (3-12 months)</h4>
                      <ul className="space-y-1">
                        {recommendations.followUp.shortTerm.map((item, idx) => (
                          <li key={idx} className="flex items-start space-x-2 text-sm">
                            <CheckCircle className="h-3 w-3 text-blue-500 mt-1 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-2">Long-term (&gt;12 months)</h4>
                      <ul className="space-y-1">
                        {recommendations.followUp.longTerm.map((item, idx) => (
                          <li key={idx} className="flex items-start space-x-2 text-sm">
                            <CheckCircle className="h-3 w-3 text-purple-500 mt-1 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}

                {renderSection('monitoring', 'Monitoring Parameters', <Activity className="h-4 w-4" />, (
                  <div className="space-y-2">
                    {recommendations.monitoring.map((param, idx) => (
                      <div key={idx} className="border rounded p-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-semibold">{param.parameter}</h4>
                            <p className="text-sm text-muted-foreground">{param.notes}</p>
                          </div>
                          <Badge variant="outline">{param.frequency}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}

                {renderSection('supportive', 'Supportive Care', <AlertCircle className="h-4 w-4" />, (
                  <div className="space-y-4">
                    {recommendations.supportive.map((category, idx) => (
                      <div key={idx}>
                        <h4 className="font-semibold mb-2">{category.category}</h4>
                        <ul className="space-y-1">
                          {category.recommendations.map((rec, recIdx) => (
                            <li key={recIdx} className="flex items-start space-x-2 text-sm">
                              <CheckCircle className="h-3 w-3 text-green-500 mt-1 flex-shrink-0" />
                              <span>{rec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ))}

                {renderSection('counseling', 'Patient Counseling', <FileText className="h-4 w-4" />, (
                  <div className="space-y-4">
                    {recommendations.counseling.map((topic, idx) => (
                      <div key={idx}>
                        <h4 className="font-semibold mb-2">{topic.topic}</h4>
                        <ul className="space-y-1">
                          {topic.points.map((point, pointIdx) => (
                            <li key={pointIdx} className="flex items-start space-x-2 text-sm">
                              <CheckCircle className="h-3 w-3 text-blue-500 mt-1 flex-shrink-0" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Please complete patient information, risk stratification, and life expectancy 
                assessment to generate personalized management recommendations.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default ManagementGenerator

