import { useState, useEffect } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { 
  User, 
  Target, 
  Activity, 
  TrendingUp, 
  Zap, 
  RotateCcw, 
  FileText,
  Sun,
  Moon,
  Menu,
  X
} from 'lucide-react'

// Import components
import PatientInfo from './components/PatientInfo.jsx'
import RiskStratification from './components/RiskStratification.jsx'
import LifeExpectancy from './components/LifeExpectancy.jsx'
import PSADoubling from './components/PSADoubling.jsx'
import CRPCSection from './components/CRPCSection.jsx'
import RecurrenceSection from './components/RecurrenceSection.jsx'
import MetastaticSection from './components/MetastaticSection.jsx'
import ManagementGenerator from './components/ManagementGenerator.jsx'
import './App.css'

function App() {
  // State management
  const [patientData, setPatientData] = useState({
    name: '',
    id: '',
    age: '',
    ecog: ''
  })

  const [riskData, setRiskData] = useState({
    psa: '',
    isup: '',
    tStage: '',
    nodal: '',
    genomic: ''
  })

  const [lifeExpectancyData, setLifeExpectancyData] = useState({
    age: '',
    ecog: '',
    charlson: ''
  })

  const [psaData, setPsaData] = useState({
    values: [],
    dates: []
  })

  const [activeTab, setActiveTab] = useState('patient')
  const [theme, setTheme] = useState('light')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Theme toggle
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    document.documentElement.classList.toggle('dark', newTheme === 'dark')
  }

  // Initialize theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light'
    setTheme(savedTheme)
    document.documentElement.classList.toggle('dark', savedTheme === 'dark')
  }, [])

  // Save theme preference
  useEffect(() => {
    localStorage.setItem('theme', theme)
  }, [theme])

  // Sync age and ECOG between components
  useEffect(() => {
    if (patientData.age && !lifeExpectancyData.age) {
      setLifeExpectancyData(prev => ({ ...prev, age: patientData.age }))
    }
    if (patientData.ecog && !lifeExpectancyData.ecog) {
      setLifeExpectancyData(prev => ({ ...prev, ecog: patientData.ecog }))
    }
  }, [patientData.age, patientData.ecog])

  const tabs = [
    {
      id: 'patient',
      label: 'Patient Info',
      icon: <User className="h-4 w-4" />,
      component: <PatientInfo data={patientData} setData={setPatientData} />
    },
    {
      id: 'risk',
      label: 'Risk Assessment',
      icon: <Target className="h-4 w-4" />,
      component: <RiskStratification data={riskData} setData={setRiskData} />
    },
    {
      id: 'life-expectancy',
      label: 'Life Expectancy',
      icon: <Activity className="h-4 w-4" />,
      component: <LifeExpectancy data={lifeExpectancyData} setData={setLifeExpectancyData} />
    },
    {
      id: 'psa',
      label: 'PSA Kinetics',
      icon: <TrendingUp className="h-4 w-4" />,
      component: <PSADoubling data={psaData} setData={setPsaData} />
    },
    {
      id: 'management',
      label: 'Management',
      icon: <FileText className="h-4 w-4" />,
      component: <ManagementGenerator 
        patientData={patientData}
        riskData={riskData}
        lifeExpectancyData={lifeExpectancyData}
      />
    },
    {
      id: 'crpc',
      label: 'CRPC',
      icon: <Zap className="h-4 w-4" />,
      component: <CRPCSection />
    },
    {
      id: 'recurrence',
      label: 'Recurrence',
      icon: <RotateCcw className="h-4 w-4" />,
      component: <RecurrenceSection />
    },
    {
      id: 'metastatic',
      label: 'Metastatic',
      icon: <Target className="h-4 w-4" />,
      component: <MetastaticSection />
    }
  ]

  const getDataCompleteness = () => {
    let completed = 0
    let total = 0

    // Patient data
    Object.values(patientData).forEach(value => {
      total++
      if (value) completed++
    })

    // Risk data
    Object.values(riskData).forEach(value => {
      total++
      if (value) completed++
    })

    // Life expectancy data
    Object.values(lifeExpectancyData).forEach(value => {
      total++
      if (value) completed++
    })

    // PSA data
    total++
    if (psaData.values.length > 0) completed++

    return Math.round((completed / total) * 100)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Target className="h-8 w-8 text-primary" />
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold">EAU 2025 Prostate Cancer Tool</h1>
                <p className="text-sm text-muted-foreground">Evidence-based management system</p>
              </div>
              <div className="sm:hidden">
                <h1 className="text-lg font-bold">EAU 2025 PCa</h1>
              </div>
            </div>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-2">
            <Badge variant="outline" className="hidden lg:inline-flex">
              {getDataCompleteness()}% Complete
            </Badge>
            <Button variant="ghost" size="sm" onClick={toggleTheme}>
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t bg-background p-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant="outline">
                  {getDataCompleteness()}% Complete
                </Badge>
                <Button variant="ghost" size="sm" onClick={toggleTheme}>
                  {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          {/* Desktop Tabs */}
          <div className="hidden lg:block">
            <TabsList className="grid w-full grid-cols-8 mb-6">
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="flex items-center space-x-2 text-xs"
                >
                  {tab.icon}
                  <span className="hidden xl:inline">{tab.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* Mobile/Tablet Tabs */}
          <div className="lg:hidden mb-6">
            <div className="flex overflow-x-auto pb-2 space-x-2">
              {tabs.map((tab) => (
                <Button
                  key={tab.id}
                  variant={activeTab === tab.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveTab(tab.id)}
                  className="flex items-center space-x-2 whitespace-nowrap"
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          {tabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id} className="mt-0">
              <div className="animate-in fade-in-50 duration-200">
                {tab.component}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/50 mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold mb-2">EAU 2025 Guidelines</h3>
              <p className="text-sm text-muted-foreground">
                This tool is based on the European Association of Urology 2025 
                Prostate Cancer Guidelines and provides evidence-based recommendations.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Features</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Risk stratification calculator</li>
                <li>• Life expectancy assessment</li>
                <li>• PSA kinetics analysis</li>
                <li>• Management recommendations</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Disclaimer</h3>
              <p className="text-sm text-muted-foreground">
                This tool is for educational purposes only. Clinical decisions 
                should always involve multidisciplinary consultation and patient preferences.
              </p>
            </div>
          </div>
          <div className="border-t mt-8 pt-4 text-center text-sm text-muted-foreground">
            <p>© 2025 EAU Prostate Cancer Management Tool. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

