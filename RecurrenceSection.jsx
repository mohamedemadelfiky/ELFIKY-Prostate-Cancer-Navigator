import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible.jsx'
import { ChevronDown, ChevronRight, RotateCcw, TrendingUp, Search, Zap, AlertCircle, Target } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert.jsx'

const RecurrenceSection = () => {
  const [openSections, setOpenSections] = useState({})

  const toggleSection = (sectionId) => {
    setOpenSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }))
  }

  const recurrenceData = {
    biochemical: {
      title: 'Biochemical Recurrence (BCR)',
      icon: <TrendingUp className="h-5 w-5" />,
      description: 'PSA-only recurrence without clinical or radiographic evidence of disease',
      subsections: {
        definition: {
          title: 'Definition & Diagnosis',
          icon: <Target className="h-4 w-4" />,
          content: {
            postRP: [
              'PSA ≥0.2 ng/mL and rising after radical prostatectomy',
              'Two consecutive measurements ≥0.2 ng/mL',
              'Ultra-sensitive PSA may detect earlier rises',
              'Persistent PSA (never undetectable) vs. recurrent PSA'
            ],
            postRT: [
              'PSA rise ≥2 ng/mL above nadir (Phoenix criteria)',
              'Nadir + 2 ng/mL regardless of nadir value',
              'More accurate than ASTRO criteria',
              'Time to nadir varies (12-36 months typical)'
            ],
            riskFactors: [
              'High Gleason score (≥8)',
              'High pathological stage (pT3-4)',
              'Positive surgical margins',
              'Short PSA doubling time (<12 months)',
              'High pre-treatment PSA'
            ]
          }
        },
        evaluation: {
          title: 'Evaluation & Imaging',
          icon: <Search className="h-4 w-4" />,
          content: {
            conventional: [
              'CT abdomen/pelvis - limited sensitivity at low PSA',
              'Bone scan - typically negative until PSA >20 ng/mL',
              'Chest X-ray or CT chest',
              'Not recommended for PSA <10 ng/mL with conventional imaging'
            ],
            advanced: [
              'PSMA PET/CT - gold standard for BCR evaluation',
              'Detection rate: 38% (PSA 0.2-0.5), 57% (PSA 0.5-1.0), 84% (PSA >2.0)',
              'Fluciclovine PET/CT - alternative to PSMA',
              'Choline PET/CT - less sensitive than PSMA'
            ],
            timing: [
              'PSMA PET/CT recommended when results will change management',
              'Consider at PSA ≥0.2 ng/mL post-RP',
              'Consider at PSA nadir + 2 ng/mL post-RT',
              'Higher PSA levels increase detection rates'
            ]
          }
        },
        management: {
          title: 'Management Strategies',
          icon: <Zap className="h-4 w-4" />,
          content: {
            observation: [
              'Appropriate for slow PSA kinetics (PSA-DT >12 months)',
              'Low-risk features and limited life expectancy',
              'Patient preference for avoiding treatment toxicity',
              'Regular PSA monitoring every 3-6 months'
            ],
            salvageRT: [
              'Most effective when PSA <0.5 ng/mL',
              'Prostate bed ± pelvic lymph nodes',
              'Dose: 64-70 Gy to prostate bed',
              'Consider ADT addition for high-risk features'
            ],
            systemicTherapy: [
              'ADT for widespread disease or rapid progression',
              'Intermittent vs. continuous ADT',
              'Novel agents under investigation',
              'Clinical trial participation encouraged'
            ]
          }
        }
      }
    },
    clinical: {
      title: 'Clinical Recurrence',
      icon: <AlertCircle className="h-5 w-5" />,
      description: 'Radiographically detectable or symptomatic disease recurrence',
      subsections: {
        definition: {
          title: 'Definition & Patterns',
          icon: <Target className="h-4 w-4" />,
          content: {
            local: [
              'Recurrence in prostate bed (post-RP)',
              'Recurrence in prostate (post-RT)',
              'Palpable nodule on DRE',
              'Visible on MRI or PSMA PET/CT'
            ],
            regional: [
              'Pelvic lymph node metastases',
              'Para-aortic lymph node involvement',
              'Retroperitoneal lymphadenopathy',
              'May be oligometastatic disease'
            ],
            distant: [
              'Bone metastases (most common)',
              'Visceral metastases (liver, lung)',
              'Non-regional lymph nodes',
              'Multiple organ involvement'
            ]
          }
        },
        evaluation: {
          title: 'Evaluation & Staging',
          icon: <Search className="h-4 w-4" />,
          content: {
            imaging: [
              'PSMA PET/CT - preferred for staging',
              'CT chest/abdomen/pelvis',
              'Bone scan or PSMA PET for bone metastases',
              'MRI for local recurrence assessment'
            ],
            biomarkers: [
              'PSA level and kinetics',
              'Alkaline phosphatase (bone involvement)',
              'LDH (disease burden marker)',
              'Hemoglobin (prognostic factor)'
            ],
            biopsy: [
              'Tissue confirmation when feasible',
              'Histological assessment of grade',
              'Molecular testing (HRR mutations)',
              'Resistance mechanisms evaluation'
            ]
          }
        },
        treatment: {
          title: 'Treatment Approaches',
          icon: <Zap className="h-4 w-4" />,
          content: {
            local: [
              'Salvage radical prostatectomy (post-RT)',
              'Salvage radiotherapy (post-RP)',
              'Focal therapies (HIFU, cryotherapy)',
              'Brachytherapy boost'
            ],
            oligometastatic: [
              'Metastasis-directed therapy (MDT)',
              'SABR to oligometastatic sites',
              'Surgical metastasectomy',
              'May delay systemic therapy'
            ],
            systemic: [
              'Hormone therapy (ADT)',
              'Combination therapy (ADT + ARPI)',
              'Chemotherapy for high-volume disease',
              'Clinical trials for novel agents'
            ]
          }
        }
      }
    }
  }

  const riskStratification = {
    lowRisk: {
      title: 'Low Risk BCR',
      criteria: ['PSA-DT >12 months', 'Gleason ≤7', 'pT2-3a', 'Negative margins'],
      management: 'Observation with regular PSA monitoring',
      color: 'bg-green-100 text-green-800 border-green-200'
    },
    intermediateRisk: {
      title: 'Intermediate Risk BCR', 
      criteria: ['PSA-DT 6-12 months', 'Mixed risk features'],
      management: 'Consider salvage RT or observation based on patient factors',
      color: 'bg-yellow-100 text-yellow-800 border-yellow-200'
    },
    highRisk: {
      title: 'High Risk BCR',
      criteria: ['PSA-DT <6 months', 'Gleason ≥8', 'pT3b-4', 'Positive margins'],
      management: 'Salvage RT + ADT or systemic therapy',
      color: 'bg-red-100 text-red-800 border-red-200'
    }
  }

  const renderSubsection = (subsectionKey, subsection, parentKey) => (
    <Collapsible
      key={subsectionKey}
      open={openSections[`${parentKey}-${subsectionKey}`]}
      onOpenChange={() => toggleSection(`${parentKey}-${subsectionKey}`)}
    >
      <CollapsibleTrigger asChild>
        <Button
          variant="ghost"
          className="w-full justify-start p-4 h-auto hover:bg-muted/50 transition-colors"
        >
          <div className="flex items-center space-x-3">
            {openSections[`${parentKey}-${subsectionKey}`] ? 
              <ChevronDown className="h-4 w-4" /> : 
              <ChevronRight className="h-4 w-4" />
            }
            {subsection.icon}
            <span className="font-medium">{subsection.title}</span>
          </div>
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="px-4 pb-4">
        <div className="space-y-4 bg-muted/30 p-4 rounded-lg">
          {Object.entries(subsection.content).map(([contentKey, contentValue]) => (
            <div key={contentKey} className="space-y-2">
              <h4 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                {contentKey.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
              </h4>
              {Array.isArray(contentValue) ? (
                <ul className="space-y-1">
                  {contentValue.map((item, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">{contentValue}</p>
              )}
            </div>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  )

  return (
    <div className="space-y-6">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <RotateCcw className="h-5 w-5" />
            <span>Prostate Cancer Recurrence</span>
            <Badge variant="outline">EAU 2025</Badge>
          </CardTitle>
          <CardDescription>
            Management of biochemical and clinical recurrence with detailed treatment algorithms
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(recurrenceData).map(([key, section]) => (
            <Card key={key} className="border-2">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {section.icon}
                    <div>
                      <CardTitle className="text-lg">{section.title}</CardTitle>
                      <CardDescription className="text-sm">
                        {section.description}
                      </CardDescription>
                    </div>
                  </div>
                  <Badge variant="secondary">
                    {Object.keys(section.subsections).length} sections
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2">
                  {Object.entries(section.subsections).map(([subsectionKey, subsection]) =>
                    renderSubsection(subsectionKey, subsection, key)
                  )}
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Risk Stratification */}
          <Card className="border-2 border-blue-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Target className="h-5 w-5" />
                <span>BCR Risk Stratification (EAU 2025)</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {Object.entries(riskStratification).map(([key, risk]) => (
                  <Alert key={key} className={`border-2 ${risk.color}`}>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      <div className="space-y-2">
                        <h3 className="font-semibold">{risk.title}</h3>
                        <div className="text-sm space-y-1">
                          <p><strong>Criteria:</strong></p>
                          <ul className="list-disc list-inside space-y-0.5">
                            {risk.criteria.map((criterion, index) => (
                              <li key={index}>{criterion}</li>
                            ))}
                          </ul>
                          <p className="mt-2"><strong>Management:</strong> {risk.management}</p>
                        </div>
                      </div>
                    </AlertDescription>
                  </Alert>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Key Clinical Pearls */}
          <Alert className="border-2 border-purple-200 bg-purple-50">
            <RotateCcw className="h-4 w-4" />
            <AlertDescription>
              <div className="space-y-2">
                <h3 className="font-semibold">Key Clinical Pearls (EAU 2025)</h3>
                <ul className="text-sm space-y-1">
                  <li>• PSMA PET/CT is the imaging modality of choice for BCR evaluation</li>
                  <li>• Salvage RT most effective when PSA &lt;0.5 ng/mL</li>
                  <li>• PSA doubling time is the strongest predictor of clinical progression</li>
                  <li>• Oligometastatic disease may benefit from metastasis-directed therapy</li>
                  <li>• Consider clinical trials for novel therapeutic approaches</li>
                </ul>
              </div>
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  )
}

export default RecurrenceSection

