import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible.jsx'
import { ChevronDown, ChevronRight, Zap, Search, Pill, Heart, Target, Activity, AlertTriangle } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert.jsx'

const MetastaticSection = () => {
  const [openSections, setOpenSections] = useState({})

  const toggleSection = (sectionId) => {
    setOpenSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }))
  }

  const metastaticData = {
    workup: {
      title: 'Initial Work-up & Staging',
      icon: <Search className="h-5 w-5" />,
      description: 'Comprehensive evaluation of newly diagnosed metastatic prostate cancer',
      subsections: {
        imaging: {
          title: 'Imaging Studies',
          icon: <Search className="h-4 w-4" />,
          content: {
            conventional: [
              'CT chest/abdomen/pelvis with contrast',
              'Bone scan (99mTc-MDP) for bone metastases',
              'Chest X-ray for pulmonary metastases',
              'MRI spine if neurological symptoms'
            ],
            advanced: [
              'PSMA PET/CT - preferred imaging modality',
              'Superior sensitivity and specificity',
              'Changes management in 15-20% of cases',
              'Whole-body MRI alternative to bone scan'
            ],
            assessment: [
              'Disease volume (high vs. low volume)',
              'Metastatic sites (bone, nodes, visceral)',
              'Symptomatic vs. asymptomatic disease',
              'Performance status evaluation'
            ]
          }
        },
        laboratory: {
          title: 'Laboratory Evaluation',
          icon: <Activity className="h-4 w-4" />,
          content: {
            baseline: [
              'PSA level and kinetics',
              'Testosterone level (confirm castration)',
              'Complete blood count',
              'Comprehensive metabolic panel'
            ],
            prognostic: [
              'Alkaline phosphatase (bone involvement)',
              'LDH (disease burden marker)',
              'Hemoglobin (prognostic factor)',
              'Albumin (nutritional status)'
            ],
            biomarkers: [
              'HRR gene testing (BRCA1/2, ATM, etc.)',
              'MSI/dMMR testing',
              'AR-V7 testing (research setting)',
              'Circulating tumor cells (investigational)'
            ]
          }
        },
        risk: {
          title: 'Risk Stratification',
          icon: <Target className="h-4 w-4" />,
          content: {
            volume: [
              'High volume: >4 bone mets with ≥1 beyond spine/pelvis OR visceral mets',
              'Low volume: ≤4 bone mets, all in spine/pelvis, no visceral mets',
              'CHAARTED criteria most widely used',
              'LATITUDE high-risk: ≥2 of (>3 bone mets, visceral mets, Gleason ≥8)'
            ],
            timing: [
              'Synchronous (de novo) vs. metachronous metastases',
              'Time to CRPC development',
              'PSA response to initial ADT',
              'Performance status (ECOG 0-1 vs. ≥2)'
            ]
          }
        }
      }
    },
    mhspc: {
      title: 'Metastatic Hormone-Sensitive PCa (mHSPC)',
      icon: <Pill className="h-5 w-5" />,
      description: 'First-line treatment of newly diagnosed metastatic hormone-sensitive disease',
      subsections: {
        adt: {
          title: 'Androgen Deprivation Therapy',
          icon: <Pill className="h-4 w-4" />,
          content: {
            options: [
              'LHRH agonists (leuprolide, goserelin, triptorelin)',
              'LHRH antagonists (degarelix, relugolix)',
              'Bilateral orchiectomy (surgical castration)',
              'Target testosterone <50 ng/dL (<1.7 nmol/L)'
            ],
            considerations: [
              'LHRH antagonists faster testosterone suppression',
              'Lower cardiovascular risk with antagonists',
              'Flare phenomenon with agonists',
              'Patient preference and convenience'
            ]
          }
        },
        combination: {
          title: 'Combination Therapy',
          icon: <Zap className="h-4 w-4" />,
          content: {
            arpi: [
              'ADT + Abiraterone + prednisone (LATITUDE, STAMPEDE)',
              'ADT + Enzalutamide (ARCHES, ENZAMET)',
              'ADT + Apalutamide (TITAN)',
              'ADT + Darolutamide (ARANOTE)'
            ],
            chemotherapy: [
              'ADT + Docetaxel (CHAARTED, STAMPEDE)',
              'Particularly beneficial in high-volume disease',
              'Consider in fit patients <70 years',
              'Can combine with ARPI (triplet therapy)'
            ],
            selection: [
              'Disease volume and risk factors',
              'Patient age and performance status',
              'Comorbidities and life expectancy',
              'Patient preference and quality of life'
            ]
          }
        },
        monitoring: {
          title: 'Monitoring & Follow-up',
          icon: <Activity className="h-4 w-4" />,
          content: {
            psa: [
              'PSA every 3 months initially',
              'PSA nadir <0.2 ng/mL associated with better outcomes',
              'PSA progression indicates CRPC development',
              'Time to PSA nadir varies (3-12 months)'
            ],
            imaging: [
              'Baseline imaging at 3-6 months',
              'Imaging every 6-12 months if stable',
              'Earlier imaging if PSA progression',
              'PSMA PET/CT for progression assessment'
            ],
            toxicity: [
              'Monitor for treatment-related adverse events',
              'Bone health (DEXA scan, supplements)',
              'Cardiovascular monitoring',
              'Quality of life assessments'
            ]
          }
        }
      }
    },
    mcrpc: {
      title: 'Metastatic CRPC (mCRPC)',
      icon: <AlertTriangle className="h-5 w-5" />,
      description: 'Treatment of castration-resistant metastatic disease',
      subsections: {
        firstLine: {
          title: 'First-line Treatment',
          icon: <Pill className="h-4 w-4" />,
          content: {
            arpi: [
              'Abiraterone + prednisone (if not used in mHSPC)',
              'Enzalutamide (if not used in mHSPC)',
              'Apalutamide (if not used in mHSPC)',
              'Cross-resistance limits sequential ARPI use'
            ],
            chemotherapy: [
              'Docetaxel 75 mg/m² every 3 weeks',
              'Preferred if rapid progression or visceral disease',
              'Consider if ARPI contraindicated',
              'Prednisone 5 mg twice daily'
            ],
            factors: [
              'Prior ARPI exposure in mHSPC setting',
              'Disease characteristics and progression rate',
              'Performance status and comorbidities',
              'Patient preference and goals of care'
            ]
          }
        },
        secondLine: {
          title: 'Second-line & Beyond',
          icon: <AlertTriangle className="h-4 w-4" />,
          content: {
            chemotherapy: [
              'Cabazitaxel 20-25 mg/m² every 3 weeks',
              'Superior to mitoxantrone post-docetaxel',
              'Requires growth factor support',
              'Monitor for severe neutropenia'
            ],
            targeted: [
              'PARP inhibitors (olaparib, rucaparib) for HRR mutations',
              'Pembrolizumab for MSI-H/dMMR tumors',
              'Lutetium-177-PSMA-617 for PSMA-positive disease',
              'Radium-223 for bone-predominant disease'
            ],
            novel: [
              'Immune checkpoint inhibitors (combinations)',
              'CAR-T cell therapy (investigational)',
              'Bispecific antibodies (investigational)',
              'Clinical trial participation encouraged'
            ]
          }
        },
        biomarkers: {
          title: 'Biomarker-Directed Therapy',
          icon: <Target className="h-4 w-4" />,
          content: {
            hrr: [
              'BRCA1/2, ATM, PALB2, FANCA, CDK12 mutations',
              'PARP inhibitors (olaparib, rucaparib)',
              'Response rates 30-50% in HRR-positive patients',
              'Germline and somatic testing recommended'
            ],
            psma: [
              'PSMA expression on immunohistochemistry',
              'Lutetium-177-PSMA-617 therapy',
              'PSMA PET/CT for patient selection',
              'Response rates 30-50% in PSMA-positive disease'
            ],
            msi: [
              'Microsatellite instability-high (MSI-H)',
              'Deficient mismatch repair (dMMR)',
              'Pembrolizumab FDA-approved',
              'Rare in prostate cancer (2-5%)'
            ]
          }
        }
      }
    },
    supportive: {
      title: 'Supportive Care',
      icon: <Heart className="h-5 w-5" />,
      description: 'Comprehensive supportive care measures for metastatic disease',
      subsections: {
        bone: {
          title: 'Bone Health',
          icon: <Activity className="h-4 w-4" />,
          content: {
            prevention: [
              'Calcium 1200 mg daily + Vitamin D 800-1000 IU',
              'Weight-bearing exercise as tolerated',
              'Fall prevention strategies',
              'DEXA scan baseline and annually'
            ],
            therapy: [
              'Zoledronic acid 4 mg IV every 3-4 weeks',
              'Denosumab 120 mg SC every 4 weeks',
              'Reduces skeletal-related events',
              'Monitor renal function and calcium'
            ],
            complications: [
              'Osteonecrosis of jaw (rare but serious)',
              'Atypical femur fractures',
              'Hypocalcemia (especially with denosumab)',
              'Dental evaluation before starting'
            ]
          }
        },
        pain: {
          title: 'Pain Management',
          icon: <Heart className="h-4 w-4" />,
          content: {
            assessment: [
              'Regular pain assessment using validated scales',
              'Distinguish nociceptive vs. neuropathic pain',
              'Assess functional impact and quality of life',
              'Screen for breakthrough pain'
            ],
            pharmacologic: [
              'WHO analgesic ladder approach',
              'Opioids for moderate to severe pain',
              'Adjuvant medications (gabapentin, steroids)',
              'Avoid NSAIDs with bone-directed therapy'
            ],
            nonPharmacologic: [
              'External beam radiation for localized pain',
              'Radiopharmaceuticals for widespread bone pain',
              'Physical therapy and rehabilitation',
              'Psychological support and counseling'
            ]
          }
        },
        complications: {
          title: 'Complications Management',
          icon: <AlertTriangle className="h-4 w-4" />,
          content: {
            spinal: [
              'Spinal cord compression - oncologic emergency',
              'High-dose steroids + urgent radiation/surgery',
              'MRI spine for neurological symptoms',
              'Early recognition and intervention crucial'
            ],
            urinary: [
              'Bladder outlet obstruction',
              'TURP or catheterization as needed',
              'Ureteral obstruction and hydronephrosis',
              'Nephrostomy or ureteral stents'
            ],
            hematologic: [
              'Anemia - evaluate and treat underlying causes',
              'Thrombocytopenia from chemotherapy',
              'Neutropenia - growth factor support',
              'Transfusion support as needed'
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
            <span>Metastatic Prostate Cancer</span>
            <Badge variant="outline">EAU 2025</Badge>
          </CardTitle>
          <CardDescription>
            Comprehensive management of metastatic prostate cancer from diagnosis to supportive care
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(metastaticData).map(([key, section]) => (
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

          {/* Treatment Algorithm */}
          <Card className="border-2 border-green-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Target className="h-5 w-5" />
                <span>Treatment Algorithm (EAU 2025)</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Alert className="border-2 border-blue-200 bg-blue-50">
                    <Pill className="h-4 w-4" />
                    <AlertDescription>
                      <div className="space-y-2">
                        <h3 className="font-semibold">mHSPC First-line</h3>
                        <ul className="text-sm space-y-1">
                          <li>• High volume: ADT + docetaxel or ADT + ARPI</li>
                          <li>• Low volume: ADT + ARPI preferred</li>
                          <li>• Triplet therapy under investigation</li>
                        </ul>
                      </div>
                    </AlertDescription>
                  </Alert>
                  <Alert className="border-2 border-red-200 bg-red-50">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      <div className="space-y-2">
                        <h3 className="font-semibold">mCRPC Sequence</h3>
                        <ul className="text-sm space-y-1">
                          <li>• 1st line: ARPI or docetaxel</li>
                          <li>• 2nd line: Cabazitaxel or targeted therapy</li>
                          <li>• Biomarker-directed therapy when available</li>
                        </ul>
                      </div>
                    </AlertDescription>
                  </Alert>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Clinical Pearls */}
          <Alert className="border-2 border-orange-200 bg-orange-50">
            <Zap className="h-4 w-4" />
            <AlertDescription>
              <div className="space-y-2">
                <h3 className="font-semibold">Key Clinical Pearls (EAU 2025)</h3>
                <ul className="text-sm space-y-1">
                  <li>• PSMA PET/CT is the preferred imaging modality for staging</li>
                  <li>• Combination therapy improves outcomes in mHSPC</li>
                  <li>• Biomarker testing essential for personalized mCRPC therapy</li>
                  <li>• Supportive care and quality of life are paramount</li>
                  <li>• Multidisciplinary team approach optimizes outcomes</li>
                </ul>
              </div>
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  )
}

export default MetastaticSection

