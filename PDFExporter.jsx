import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Download, FileText, Printer, Share } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert.jsx'
import { toast } from 'sonner'

const PDFExporter = ({ patientData, riskData, lifeExpectancyData, psaData }) => {
  const [showExportDialog, setShowExportDialog] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)

  const hasData = () => {
    return Object.values(patientData).some(v => v) || 
           Object.values(riskData).some(v => v) || 
           Object.values(lifeExpectancyData).some(v => v) ||
           psaData.values.length > 0
  }

  const generatePDFContent = () => {
    const currentDate = new Date().toLocaleDateString()
    const currentTime = new Date().toLocaleTimeString()

    // Calculate risk category
    let riskCategory = 'Indeterminate'
    const psa = riskData.psa
    const isup = parseInt(riskData.isup)
    const tStage = riskData.tStage
    const nodal = riskData.nodal

    if (nodal === 'N1' || tStage === 'T3a' || tStage === 'T3b' || tStage === 'T4' || psa === '>20' || isup >= 4) {
      riskCategory = 'High Risk'
    } else if (isup === 3 || tStage === 'T2c' || (psa === '10-20' && tStage !== 'T1a')) {
      riskCategory = 'Unfavorable Intermediate Risk'
    } else if (isup === 2 && psa === '<10' && (tStage === 'T1c' || tStage === 'T2a' || tStage === 'T2b')) {
      riskCategory = 'Favorable Intermediate Risk'
    } else if (isup === 1 && psa === '<10' && (tStage === 'T1a' || tStage === 'T1b' || tStage === 'T1c' || tStage === 'T2a')) {
      riskCategory = 'Low Risk'
    }

    // Calculate life expectancy
    const age = parseInt(patientData.age || lifeExpectancyData.age)
    const ecog = patientData.ecog || lifeExpectancyData.ecog
    const charlson = lifeExpectancyData.charlson
    let lifeExpectancy = 'Not calculated'

    if (age && ecog && charlson) {
      let baseLE = age < 70 ? 15 : age < 80 ? 10 : 5
      if (ecog >= '2') baseLE -= 3
      if (charlson === '3-4' || charlson === '5-6') baseLE -= 2
      if (charlson === '>6') baseLE -= 5
      lifeExpectancy = `${Math.max(1, baseLE)} years`
    }

    // Calculate PSA doubling time
    let psaDoublingTime = 'Not calculated'
    if (psaData.values.length >= 3) {
      // Simplified calculation for display
      const firstValue = psaData.values[0]
      const lastValue = psaData.values[psaData.values.length - 1]
      const timeSpan = new Date(psaData.dates[psaData.dates.length - 1]) - new Date(psaData.dates[0])
      const timeSpanMonths = timeSpan / (1000 * 60 * 60 * 24 * 30.44)
      
      if (lastValue > firstValue && timeSpanMonths > 0) {
        const doublingRate = Math.log(lastValue / firstValue) / Math.log(2)
        const doublingTimeMonths = timeSpanMonths / doublingRate
        
        if (doublingTimeMonths > 0 && doublingTimeMonths < 1000) {
          if (doublingTimeMonths < 1) {
            psaDoublingTime = `${(doublingTimeMonths * 30).toFixed(1)} days`
          } else if (doublingTimeMonths < 12) {
            psaDoublingTime = `${doublingTimeMonths.toFixed(1)} months`
          } else {
            psaDoublingTime = `${(doublingTimeMonths / 12).toFixed(1)} years`
          }
        }
      }
    }

    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Prostate Cancer Assessment Report</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            background: #fff;
        }
        .header {
            text-align: center;
            border-bottom: 3px solid #2563eb;
            padding-bottom: 20px;
            margin-bottom: 30px;
        }
        .header h1 {
            color: #1e40af;
            font-size: 28px;
            margin: 0;
            font-weight: bold;
        }
        .header p {
            color: #6b7280;
            margin: 5px 0;
            font-size: 14px;
        }
        .section {
            margin-bottom: 25px;
            background: #f8fafc;
            padding: 20px;
            border-radius: 8px;
            border-left: 4px solid #2563eb;
        }
        .section h2 {
            color: #1e40af;
            font-size: 18px;
            margin: 0 0 15px 0;
            font-weight: bold;
        }
        .data-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
            margin-bottom: 15px;
        }
        .data-item {
            background: white;
            padding: 12px;
            border-radius: 6px;
            border: 1px solid #e5e7eb;
        }
        .data-item strong {
            color: #374151;
            display: block;
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 4px;
        }
        .data-item span {
            color: #1f2937;
            font-size: 16px;
            font-weight: 600;
        }
        .risk-badge {
            display: inline-block;
            padding: 6px 12px;
            border-radius: 20px;
            font-weight: bold;
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .risk-low { background: #dcfce7; color: #166534; }
        .risk-intermediate { background: #fef3c7; color: #92400e; }
        .risk-high { background: #fee2e2; color: #991b1b; }
        .psa-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
            background: white;
            border-radius: 6px;
            overflow: hidden;
        }
        .psa-table th, .psa-table td {
            padding: 10px;
            text-align: left;
            border-bottom: 1px solid #e5e7eb;
        }
        .psa-table th {
            background: #f3f4f6;
            font-weight: bold;
            color: #374151;
        }
        .recommendations {
            background: #eff6ff;
            border: 1px solid #bfdbfe;
            border-radius: 8px;
            padding: 20px;
            margin-top: 20px;
        }
        .recommendations h3 {
            color: #1e40af;
            margin: 0 0 15px 0;
            font-size: 16px;
        }
        .recommendations ul {
            margin: 0;
            padding-left: 20px;
        }
        .recommendations li {
            margin-bottom: 8px;
            color: #374151;
        }
        .footer {
            text-align: center;
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #e5e7eb;
            color: #6b7280;
            font-size: 12px;
        }
        @media print {
            body { margin: 0; padding: 15px; }
            .section { break-inside: avoid; }
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>Prostate Cancer Assessment Report</h1>
        <p>Based on EAU 2025 Guidelines</p>
        <p>Generated on ${currentDate} at ${currentTime}</p>
    </div>

    <div class="section">
        <h2>Patient Information</h2>
        <div class="data-grid">
            <div class="data-item">
                <strong>Patient Name</strong>
                <span>${patientData.name || 'Not provided'}</span>
            </div>
            <div class="data-item">
                <strong>Patient ID</strong>
                <span>${patientData.id || 'Not provided'}</span>
            </div>
            <div class="data-item">
                <strong>Age</strong>
                <span>${patientData.age || lifeExpectancyData.age || 'Not provided'} years</span>
            </div>
            <div class="data-item">
                <strong>ECOG Performance Status</strong>
                <span>${patientData.ecog || lifeExpectancyData.ecog || 'Not provided'}</span>
            </div>
        </div>
    </div>

    <div class="section">
        <h2>Risk Stratification</h2>
        <div class="data-grid">
            <div class="data-item">
                <strong>PSA Level</strong>
                <span>${riskData.psa || 'Not provided'}</span>
            </div>
            <div class="data-item">
                <strong>ISUP Grade Group</strong>
                <span>${riskData.isup || 'Not provided'}</span>
            </div>
            <div class="data-item">
                <strong>Clinical T-Stage</strong>
                <span>${riskData.tStage || 'Not provided'}</span>
            </div>
            <div class="data-item">
                <strong>Nodal Status</strong>
                <span>${riskData.nodal || 'Not provided'}</span>
            </div>
        </div>
        <div style="margin-top: 15px;">
            <strong>Risk Category: </strong>
            <span class="risk-badge ${riskCategory.includes('High') ? 'risk-high' : 
                                      riskCategory.includes('Intermediate') ? 'risk-intermediate' : 
                                      riskCategory.includes('Low') ? 'risk-low' : ''}">${riskCategory}</span>
        </div>
    </div>

    <div class="section">
        <h2>Life Expectancy Assessment</h2>
        <div class="data-grid">
            <div class="data-item">
                <strong>Estimated Life Expectancy</strong>
                <span>${lifeExpectancy}</span>
            </div>
            <div class="data-item">
                <strong>Charlson Comorbidity Index</strong>
                <span>${lifeExpectancyData.charlson || 'Not provided'}</span>
            </div>
        </div>
    </div>

    ${psaData.values.length > 0 ? `
    <div class="section">
        <h2>PSA Kinetics</h2>
        <div class="data-item" style="margin-bottom: 15px;">
            <strong>PSA Doubling Time</strong>
            <span>${psaDoublingTime}</span>
        </div>
        <table class="psa-table">
            <thead>
                <tr>
                    <th>Date</th>
                    <th>PSA Value (ng/mL)</th>
                </tr>
            </thead>
            <tbody>
                ${psaData.dates.map((date, index) => `
                    <tr>
                        <td>${date}</td>
                        <td>${psaData.values[index]}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    </div>
    ` : ''}

    <div class="recommendations">
        <h3>Clinical Recommendations (EAU 2025)</h3>
        <ul>
            ${riskCategory === 'Low Risk' ? `
                <li>Active surveillance is the preferred management strategy</li>
                <li>PSA monitoring every 3-6 months</li>
                <li>Repeat biopsy at 1 year, then every 2-3 years</li>
                <li>Consider curative treatment if disease progression</li>
            ` : riskCategory.includes('Intermediate') ? `
                <li>Curative treatment recommended if life expectancy ≥10 years</li>
                <li>Options include radical prostatectomy or external beam radiotherapy</li>
                <li>Consider active surveillance in select favorable cases</li>
                <li>Multidisciplinary team discussion recommended</li>
            ` : riskCategory === 'High Risk' ? `
                <li>Curative treatment strongly recommended if life expectancy ≥10 years</li>
                <li>Multimodal therapy often required</li>
                <li>Complete staging workup including PSMA PET/CT</li>
                <li>Consider clinical trial enrollment</li>
            ` : `
                <li>Complete patient assessment required for recommendations</li>
                <li>Multidisciplinary team consultation advised</li>
                <li>Consider patient preferences and quality of life</li>
            `}
        </ul>
    </div>

    <div class="footer">
        <p>This report is generated based on the EAU 2025 Prostate Cancer Guidelines.</p>
        <p>Clinical decisions should always involve multidisciplinary consultation and patient preferences.</p>
        <p>Generated by EAU 2025 Prostate Cancer Management Tool</p>
    </div>
</body>
</html>
    `
  }

  const exportToPDF = async () => {
    if (!hasData()) {
      toast.error('No data available to export')
      return
    }

    setIsGenerating(true)
    
    try {
      const htmlContent = generatePDFContent()
      
      // Create a blob with the HTML content
      const blob = new Blob([htmlContent], { type: 'text/html' })
      const url = URL.createObjectURL(blob)
      
      // Create a temporary link and trigger download
      const link = document.createElement('a')
      link.href = url
      link.download = `prostate-cancer-report-${patientData.name || 'patient'}-${new Date().toISOString().split('T')[0]}.html`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      
      // Clean up
      URL.revokeObjectURL(url)
      
      toast.success('Report exported successfully')
      setShowExportDialog(false)
    } catch (error) {
      console.error('Error exporting PDF:', error)
      toast.error('Error exporting report')
    } finally {
      setIsGenerating(false)
    }
  }

  const printReport = () => {
    if (!hasData()) {
      toast.error('No data available to print')
      return
    }

    const htmlContent = generatePDFContent()
    const printWindow = window.open('', '_blank')
    printWindow.document.write(htmlContent)
    printWindow.document.close()
    printWindow.focus()
    printWindow.print()
    
    toast.success('Print dialog opened')
  }

  return (
    <>
      <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
        <DialogTrigger asChild>
          <Button 
            size="sm" 
            className="shadow-lg"
            disabled={!hasData()}
          >
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Export Report</DialogTitle>
            <DialogDescription>
              Generate a comprehensive PDF report of the patient assessment
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* Report Preview */}
            <div className="bg-muted p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Report Contents</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <FileText className="h-4 w-4" />
                  <span>Patient Demographics</span>
                  {(patientData.name || patientData.age) && <Badge variant="outline">✓</Badge>}
                </div>
                <div className="flex items-center space-x-2">
                  <FileText className="h-4 w-4" />
                  <span>Risk Stratification</span>
                  {(riskData.psa || riskData.isup) && <Badge variant="outline">✓</Badge>}
                </div>
                <div className="flex items-center space-x-2">
                  <FileText className="h-4 w-4" />
                  <span>Life Expectancy Assessment</span>
                  {lifeExpectancyData.charlson && <Badge variant="outline">✓</Badge>}
                </div>
                <div className="flex items-center space-x-2">
                  <FileText className="h-4 w-4" />
                  <span>PSA Kinetics</span>
                  {psaData.values.length > 0 && <Badge variant="outline">✓</Badge>}
                </div>
                <div className="flex items-center space-x-2">
                  <FileText className="h-4 w-4" />
                  <span>Clinical Recommendations</span>
                  <Badge variant="outline">✓</Badge>
                </div>
              </div>
            </div>

            {!hasData() && (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  No patient data available. Please complete the assessment forms before exporting.
                </AlertDescription>
              </Alert>
            )}
          </div>

          <DialogFooter className="flex justify-between">
            <div className="flex space-x-2">
              <Button 
                variant="outline" 
                onClick={printReport}
                disabled={!hasData()}
              >
                <Printer className="h-4 w-4 mr-2" />
                Print
              </Button>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" onClick={() => setShowExportDialog(false)}>
                Cancel
              </Button>
              <Button 
                onClick={exportToPDF} 
                disabled={!hasData() || isGenerating}
              >
                <Download className="h-4 w-4 mr-2" />
                {isGenerating ? 'Generating...' : 'Export HTML'}
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Quick Print Button */}
      <Button 
        size="sm" 
        variant="outline" 
        onClick={printReport}
        disabled={!hasData()}
        className="shadow-lg"
      >
        <Printer className="h-4 w-4 mr-2" />
        Print
      </Button>
    </>
  )
}

export default PDFExporter

