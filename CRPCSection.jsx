import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible.jsx'
import { ChevronDown, ChevronRight, Activity, Pill, Zap, Target, AlertTriangle, TrendingUp } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert.jsx'

const CRPCSection = () => {
  const [openSections, setOpenSections] = useState({})

  const toggleSection = (sectionId) => {
    setOpenSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }))
  }

  const crpcData = {
    nmCRPC: {
      title: 'Non-metastatic CRPC (nmCRPC)',
      icon: <Activity className="h-5 w-5" />,
      description: 'Castration-resistant prostate cancer without detectable metastases',
      subsections: {
        definition: {
          title: 'Definition & Diagnosis',
          icon: <Target className="h-4 w-4" />,
          content: {
            definition: 'nmCRPC is defined as CRPC without detectable metastases on conventional imaging (CT and bone scan)',
            criteria: [
              'Castrate testosterone levels (<50 ng/dL or <1.7 nmol/L)',
              'PSA progression despite castration',
              'No detectable metastases on CT and bone scan',
              'PSMA PET/CT may detect occult metastases in up to 55% of patients'
            ],
            psaProgression: [
              'Three consecutive PSA rises taken ≥1 week apart',
              'Two 50% increases over nadir with PSA >2 ng/mL',
              'PSA doubling time <10 months indicates high-risk disease'
            ]
          }
        },
        treatment: {
          title: 'Treatment Options',
          icon: <Pill className="h-4 w-4" />,
          content: {
            firstLine: [
              'Apalutamide 240 mg daily - FDA/EMA approved',
              'Enzalutamide 160 mg daily - FDA/EMA approved', 
              'Darolutamide 600 mg twice daily - FDA/EMA approved'
            ],
            benefits: [
              'Significantly delays metastasis-free survival',
              'Delays time to symptomatic progression',
              'Maintains quality of life longer',
              'May delay need for chemotherapy'
            ],
            monitoring: [
              'PSA every 3 months',
              'Imaging every 6-12 months',
              'Monitor for side effects (fatigue, falls, cognitive effects)',
              'Assess for disease progression'
            ]
          }
        },
        prognosis: {
          title: 'Prognosis & Risk Factors',
          icon: <TrendingUp className="h-4 w-4" />,
          content: {
            riskFactors: [
              'PSA doubling time <6 months (high risk)',
              'Baseline PSA >20 ng/mL',
              'Gleason score ≥8',
              'Time to CRPC <12 months'
            ],
            outcomes: [
              'Median metastasis-free survival: 16-40 months with ARPIs',
              '2-year metastasis-free survival: 71-83% with treatment',
              'Overall survival benefit demonstrated with all three agents'
            ]
          }
        }
      }
    },
    mCRPC: {
      title: 'Metastatic CRPC (mCRPC)',
      icon: <Zap className="h-5 w-5" />,
      description: 'Castration-resistant prostate cancer with detectable metastases',
      subsections: {
        definition: {
          title: 'Definition & Staging',
          icon: <Target className="h-4 w-4" />,
          content: {
            definition: 'mCRPC is CRPC with radiographically detectable metastases',
            staging: [
              'Bone metastases (most common - 90%)',
              'Lymph node metastases (30-40%)',
              'Visceral metastases (liver, lung - 25%)',
              'PSMA PET/CT provides superior detection'
            ],
            prognosticFactors: [
              'Performance status (ECOG 0-1 vs ≥2)',
              'Hemoglobin level',
              'Alkaline phosphatase level',
              'LDH level',
              'Presence of visceral metastases'
            ]
          }
        },
        firstLine: {
          title: 'First-line Treatment',
          icon: <Pill className="h-4 w-4" />,
          content: {
            arpi: [
              'Abiraterone + prednisone (if not used in mHSPC)',
              'Enzalutamide (if not used in mHSPC)',
              'Apalutamide (if not used in mHSPC)',
              'Darolutamide (emerging option)'
            ],
            chemotherapy: [
              'Docetaxel 75 mg/m² every 3 weeks',
              'Indicated if rapid progression or visceral disease',
              'Consider if ARPI contraindicated',
              'Can be combined with ARPI in selected cases'
            ],
            selection: [
              'Prior ARPI exposure influences choice',
              'Performance status and comorbidities',
              'Patient preference and quality of life',
              'Disease burden and progression rate'
            ]
          }
        },
        secondLine: {
          title: 'Second-line & Beyond',
          icon: <AlertTriangle className="h-4 w-4" />,
          content: {
            options: [
              'Cabazitaxel 20-25 mg/m² every 3 weeks',
              'Radium-223 (for bone-predominant disease)',
              'PARP inhibitors (for HRR mutations)',
              'Lutetium-177-PSMA-617 (PSMA-positive disease)'
            ],
            biomarkers: [
              'HRR mutations (BRCA1/2, ATM, etc.) - PARP inhibitors',
              'PSMA expression - Lu-177-PSMA therapy',
              'MSI-H/dMMR - Pembrolizumab',
              'CDK12 mutations - Immune checkpoint inhibitors'
            ],
            palliative: [
              'Bone-directed therapy (zoledronic acid, denosumab)',
              'Radiation therapy for symptomatic sites',
              'Corticosteroids for symptom control',
              'Supportive care measures'
            ]
          }
        }
      }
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
            <Zap className="h-5 w-5" />
            <span>Castration-Resistant Prostate Cancer (CRPC)</span>
            <Badge variant="outline">EAU 2025</Badge>
          </CardTitle>
          <CardDescription>
            Comprehensive management of non-metastatic and metastatic CRPC with expandable detailed information
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(crpcData).map(([key, section]) => (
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

          {/* Key Clinical Pearls */}
          <Alert className="border-2 border-blue-200 bg-blue-50">
            <Activity className="h-4 w-4" />
            <AlertDescription>
              <div className="space-y-2">
                <h3 className="font-semibold">Key Clinical Pearls (EAU 2025)</h3>
                <ul className="text-sm space-y-1">
                  <li>• PSMA PET/CT changes staging in 55% of nmCRPC patients</li>
                  <li>• PSA-DT &lt;10 months defines high-risk nmCRPC requiring treatment</li>
                  <li>• Cross-resistance between ARPIs limits sequential use</li>
                  <li>• Biomarker testing essential for personalized mCRPC therapy</li>
                  <li>• Quality of life considerations paramount in treatment selection</li>
                </ul>
              </div>
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  )
}

export default CRPCSection

