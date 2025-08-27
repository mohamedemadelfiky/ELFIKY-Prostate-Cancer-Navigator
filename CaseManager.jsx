import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Save, FolderOpen, Trash2, Plus, FileText, AlertCircle } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert.jsx'
import { toast } from 'sonner'

const CaseManager = ({ 
  patientData, 
  riskData, 
  lifeExpectancyData, 
  psaData,
  setPatientData,
  setRiskData,
  setLifeExpectancyData,
  setPsaData
}) => {
  const [savedCases, setSavedCases] = useState([])
  const [caseName, setCaseName] = useState('')
  const [selectedCase, setSelectedCase] = useState('')
  const [showSaveDialog, setShowSaveDialog] = useState(false)
  const [showLoadDialog, setShowLoadDialog] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)

  // Load saved cases from localStorage on component mount
  useEffect(() => {
    loadSavedCases()
  }, [])

  const loadSavedCases = () => {
    try {
      const cases = JSON.parse(localStorage.getItem('prostateCancerCases') || '[]')
      setSavedCases(cases)
    } catch (error) {
      console.error('Error loading saved cases:', error)
      setSavedCases([])
    }
  }

  const saveCase = () => {
    if (!caseName.trim()) {
      toast.error('Please enter a case name')
      return
    }

    const caseData = {
      id: Date.now().toString(),
      name: caseName.trim(),
      savedAt: new Date().toISOString(),
      patientData,
      riskData,
      lifeExpectancyData,
      psaData
    }

    try {
      const existingCases = JSON.parse(localStorage.getItem('prostateCancerCases') || '[]')
      
      // Check if case name already exists
      const existingIndex = existingCases.findIndex(c => c.name === caseName.trim())
      
      if (existingIndex >= 0) {
        // Update existing case
        existingCases[existingIndex] = caseData
        toast.success('Case updated successfully')
      } else {
        // Add new case
        existingCases.push(caseData)
        toast.success('Case saved successfully')
      }

      localStorage.setItem('prostateCancerCases', JSON.stringify(existingCases))
      loadSavedCases()
      setCaseName('')
      setShowSaveDialog(false)
    } catch (error) {
      console.error('Error saving case:', error)
      toast.error('Error saving case')
    }
  }

  const loadCase = () => {
    if (!selectedCase) {
      toast.error('Please select a case to load')
      return
    }

    try {
      const cases = JSON.parse(localStorage.getItem('prostateCancerCases') || '[]')
      const caseToLoad = cases.find(c => c.id === selectedCase)
      
      if (caseToLoad) {
        setPatientData(caseToLoad.patientData || {})
        setRiskData(caseToLoad.riskData || {})
        setLifeExpectancyData(caseToLoad.lifeExpectancyData || {})
        setPsaData(caseToLoad.psaData || { values: [], dates: [] })
        
        toast.success(`Case "${caseToLoad.name}" loaded successfully`)
        setShowLoadDialog(false)
        setSelectedCase('')
      } else {
        toast.error('Case not found')
      }
    } catch (error) {
      console.error('Error loading case:', error)
      toast.error('Error loading case')
    }
  }

  const deleteCase = () => {
    if (!selectedCase) {
      toast.error('Please select a case to delete')
      return
    }

    try {
      const cases = JSON.parse(localStorage.getItem('prostateCancerCases') || '[]')
      const caseToDelete = cases.find(c => c.id === selectedCase)
      const updatedCases = cases.filter(c => c.id !== selectedCase)
      
      localStorage.setItem('prostateCancerCases', JSON.stringify(updatedCases))
      loadSavedCases()
      
      if (caseToDelete) {
        toast.success(`Case "${caseToDelete.name}" deleted successfully`)
      }
      
      setShowDeleteDialog(false)
      setSelectedCase('')
    } catch (error) {
      console.error('Error deleting case:', error)
      toast.error('Error deleting case')
    }
  }

  const clearAllData = () => {
    setPatientData({ name: '', id: '', age: '', ecog: '' })
    setRiskData({ psa: '', isup: '', tStage: '', nodal: '', genomic: '' })
    setLifeExpectancyData({ age: '', ecog: '', charlson: '' })
    setPsaData({ values: [], dates: [] })
    toast.success('All data cleared')
  }

  const getCurrentCaseName = () => {
    if (patientData.name) {
      return patientData.name
    }
    if (patientData.id) {
      return `Patient ${patientData.id}`
    }
    return 'New Case'
  }

  const hasData = () => {
    return Object.values(patientData).some(v => v) || 
           Object.values(riskData).some(v => v) || 
           Object.values(lifeExpectancyData).some(v => v) ||
           psaData.values.length > 0
  }

  return (
    <div className="flex space-x-2">
      {/* Save Case Dialog */}
      <Dialog open={showSaveDialog} onOpenChange={setShowSaveDialog}>
        <DialogTrigger asChild>
          <Button 
            size="sm" 
            className="shadow-lg"
            disabled={!hasData()}
          >
            <Save className="h-4 w-4 mr-2" />
            Save
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Save Case</DialogTitle>
            <DialogDescription>
              Save the current patient data for future reference
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="caseName">Case Name</Label>
              <Input
                id="caseName"
                placeholder={getCurrentCaseName()}
                value={caseName}
                onChange={(e) => setCaseName(e.target.value)}
              />
            </div>
            
            {/* Data Summary */}
            <div className="bg-muted p-3 rounded-lg">
              <h4 className="font-semibold mb-2">Data Summary</h4>
              <div className="space-y-1 text-sm">
                {patientData.name && <p>Patient: {patientData.name}</p>}
                {patientData.age && <p>Age: {patientData.age}</p>}
                {riskData.psa && <p>PSA: {riskData.psa}</p>}
                {riskData.isup && <p>ISUP Grade: {riskData.isup}</p>}
                {psaData.values.length > 0 && <p>PSA Values: {psaData.values.length}</p>}
              </div>
            </div>

            {savedCases.some(c => c.name === caseName.trim()) && (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  A case with this name already exists. Saving will overwrite the existing case.
                </AlertDescription>
              </Alert>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSaveDialog(false)}>
              Cancel
            </Button>
            <Button onClick={saveCase}>
              <Save className="h-4 w-4 mr-2" />
              Save Case
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Load Case Dialog */}
      <Dialog open={showLoadDialog} onOpenChange={setShowLoadDialog}>
        <DialogTrigger asChild>
          <Button 
            size="sm" 
            variant="outline" 
            className="shadow-lg"
            disabled={savedCases.length === 0}
          >
            <FolderOpen className="h-4 w-4 mr-2" />
            Load
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Load Saved Case</DialogTitle>
            <DialogDescription>
              Select a previously saved case to load
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {savedCases.length > 0 ? (
              <>
                <div className="space-y-2">
                  <Label htmlFor="caseSelect">Select Case</Label>
                  <Select value={selectedCase} onValueChange={setSelectedCase}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a saved case" />
                    </SelectTrigger>
                    <SelectContent>
                      {savedCases.map((case_) => (
                        <SelectItem key={case_.id} value={case_.id}>
                          <div className="flex flex-col">
                            <span className="font-medium">{case_.name}</span>
                            <span className="text-sm text-muted-foreground">
                              Saved: {new Date(case_.savedAt).toLocaleDateString()}
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Case Preview */}
                {selectedCase && (
                  <div className="bg-muted p-3 rounded-lg">
                    <h4 className="font-semibold mb-2">Case Preview</h4>
                    {(() => {
                      const case_ = savedCases.find(c => c.id === selectedCase)
                      if (!case_) return null
                      
                      return (
                        <div className="space-y-1 text-sm">
                          {case_.patientData?.name && <p>Patient: {case_.patientData.name}</p>}
                          {case_.patientData?.age && <p>Age: {case_.patientData.age}</p>}
                          {case_.riskData?.psa && <p>PSA: {case_.riskData.psa}</p>}
                          {case_.riskData?.isup && <p>ISUP Grade: {case_.riskData.isup}</p>}
                          {case_.psaData?.values?.length > 0 && <p>PSA Values: {case_.psaData.values.length}</p>}
                        </div>
                      )
                    })()}
                  </div>
                )}

                {hasData() && (
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      Loading a case will replace all current data. Consider saving your current work first.
                    </AlertDescription>
                  </Alert>
                )}
              </>
            ) : (
              <div className="text-center py-8">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No saved cases found</p>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowLoadDialog(false)}>
              Cancel
            </Button>
            {savedCases.length > 0 && (
              <Button onClick={loadCase} disabled={!selectedCase}>
                <FolderOpen className="h-4 w-4 mr-2" />
                Load Case
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Case Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogTrigger asChild>
          <Button 
            size="sm" 
            variant="destructive" 
            className="shadow-lg"
            disabled={savedCases.length === 0}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Saved Case</DialogTitle>
            <DialogDescription>
              Permanently delete a saved case. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {savedCases.length > 0 ? (
              <div className="space-y-2">
                <Label htmlFor="deleteSelect">Select Case to Delete</Label>
                <Select value={selectedCase} onValueChange={setSelectedCase}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a case to delete" />
                  </SelectTrigger>
                  <SelectContent>
                    {savedCases.map((case_) => (
                      <SelectItem key={case_.id} value={case_.id}>
                        <div className="flex flex-col">
                          <span className="font-medium">{case_.name}</span>
                          <span className="text-sm text-muted-foreground">
                            Saved: {new Date(case_.savedAt).toLocaleDateString()}
                          </span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ) : (
              <p className="text-muted-foreground">No saved cases to delete</p>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancel
            </Button>
            {savedCases.length > 0 && (
              <Button 
                variant="destructive" 
                onClick={deleteCase} 
                disabled={!selectedCase}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Case
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Clear Data Button */}
      {hasData() && (
        <Button 
          size="sm" 
          variant="ghost" 
          onClick={clearAllData}
          className="shadow-lg"
        >
          <Plus className="h-4 w-4 mr-2 rotate-45" />
          Clear
        </Button>
      )}

      {/* Cases Count Badge */}
      {savedCases.length > 0 && (
        <Badge variant="secondary" className="ml-2">
          {savedCases.length} saved
        </Badge>
      )}
    </div>
  )
}

export default CaseManager

