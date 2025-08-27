import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Info, TrendingUp, Plus, Trash2, Calculator } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip.jsx'
import { Alert, AlertDescription } from '@/components/ui/alert.jsx'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, ReferenceLine } from 'recharts'

const PSADoubling = ({ data, setData }) => {
  const [psaValue, setPsaValue] = useState('')
  const [psaDate, setPsaDate] = useState('')
  const [doublingTime, setDoublingTime] = useState(null)
  const [velocity, setVelocity] = useState(null)
  const [riskCategory, setRiskCategory] = useState('')
  const [chartData, setChartData] = useState([])

  const addPSAValue = () => {
    if (psaValue && psaDate) {
      const newValues = [...data.values, parseFloat(psaValue)]
      const newDates = [...data.dates, psaDate]
      
      setData(prev => ({
        ...prev,
        values: newValues,
        dates: newDates
      }))
      
      setPsaValue('')
      setPsaDate('')
    }
  }

  const removePSAValue = (index) => {
    const newValues = data.values.filter((_, i) => i !== index)
    const newDates = data.dates.filter((_, i) => i !== index)
    
    setData(prev => ({
      ...prev,
      values: newValues,
      dates: newDates
    }))
  }

  const calculatePSAKinetics = () => {
    if (data.values.length < 3) {
      setDoublingTime(null)
      setVelocity(null)
      setRiskCategory('')
      return
    }

    // Sort data by date
    const sortedData = data.dates.map((date, index) => ({
      date: new Date(date),
      value: data.values[index]
    })).sort((a, b) => a.date - b.date)

    // Calculate PSA velocity (ng/mL/year)
    const firstValue = sortedData[0].value
    const lastValue = sortedData[sortedData.length - 1].value
    const timeDiffYears = (sortedData[sortedData.length - 1].date - sortedData[0].date) / (365.25 * 24 * 60 * 60 * 1000)
    
    const psaVelocity = (lastValue - firstValue) / timeDiffYears
    setVelocity(psaVelocity)

    // Calculate PSA doubling time using linear regression of log(PSA) vs time
    const logPSAValues = sortedData.map(d => Math.log(d.value))
    const timePoints = sortedData.map(d => (d.date - sortedData[0].date) / (365.25 * 24 * 60 * 60 * 1000)) // years from first measurement

    // Linear regression
    const n = logPSAValues.length
    const sumX = timePoints.reduce((a, b) => a + b, 0)
    const sumY = logPSAValues.reduce((a, b) => a + b, 0)
    const sumXY = timePoints.reduce((sum, x, i) => sum + x * logPSAValues[i], 0)
    const sumXX = timePoints.reduce((sum, x) => sum + x * x, 0)

    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX)
    
    // PSA doubling time = ln(2) / slope (in years)
    const doublingTimeYears = Math.log(2) / slope
    const doublingTimeMonths = doublingTimeYears * 12

    setDoublingTime(doublingTimeMonths)

    // Risk stratification based on PSA-DT
    if (doublingTimeMonths < 3) {
      setRiskCategory('Very High Risk - Aggressive disease progression expected')
    } else if (doublingTimeMonths < 6) {
      setRiskCategory('High Risk - Rapid progression, consider immediate treatment')
    } else if (doublingTimeMonths < 10) {
      setRiskCategory('Intermediate Risk - Moderate progression rate')
    } else if (doublingTimeMonths < 15) {
      setRiskCategory('Low Risk - Slow progression')
    } else {
      setRiskCategory('Very Low Risk - Very slow progression, may consider observation')
    }

    // Prepare chart data
    const chartPoints = sortedData.map((point, index) => ({
      date: point.date.toLocaleDateString(),
      psa: point.value,
      logPsa: Math.log(point.value),
      timeYears: timePoints[index]
    }))

    // Add projected points for visualization
    const projectedPoints = []
    const lastTimePoint = timePoints[timePoints.length - 1]
    for (let i = 1; i <= 3; i++) {
      const futureTime = lastTimePoint + i * 0.5 // 6-month intervals
      const projectedLogPSA = logPSAValues[0] + slope * futureTime
      const projectedPSA = Math.exp(projectedLogPSA)
      const futureDate = new Date(sortedData[0].date.getTime() + futureTime * 365.25 * 24 * 60 * 60 * 1000)
      
      projectedPoints.push({
        date: futureDate.toLocaleDateString(),
        psa: projectedPSA,
        logPsa: projectedLogPSA,
        timeYears: futureTime,
        projected: true
      })
    }

    setChartData([...chartPoints, ...projectedPoints])
  }

  useEffect(() => {
    calculatePSAKinetics()
  }, [data.values, data.dates])

  const getRiskColor = (category) => {
    if (category.includes('Very High')) return 'bg-red-200 text-red-900 border-red-300'
    if (category.includes('High')) return 'bg-red-100 text-red-800 border-red-200'
    if (category.includes('Intermediate')) return 'bg-yellow-100 text-yellow-800 border-yellow-200'
    if (category.includes('Low')) return 'bg-green-100 text-green-800 border-green-200'
    return 'bg-gray-100 text-gray-800 border-gray-200'
  }

  const formatDoublingTime = (months) => {
    if (months < 1) return `${(months * 30).toFixed(1)} days`
    if (months < 12) return `${months.toFixed(1)} months`
    return `${(months / 12).toFixed(1)} years`
  }

  return (
    <div className="space-y-6">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5" />
            <span>PSA Doubling Time Calculator</span>
            <Badge variant="outline">EAU 2025</Badge>
          </CardTitle>
          <CardDescription>
            Calculate PSA doubling time and velocity to assess disease progression risk
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* PSA Input Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Add PSA Values</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="psaValue">PSA Value (ng/mL)</Label>
                <Input
                  id="psaValue"
                  type="number"
                  step="0.01"
                  placeholder="Enter PSA value"
                  value={psaValue}
                  onChange={(e) => setPsaValue(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="psaDate">Date</Label>
                <Input
                  id="psaDate"
                  type="date"
                  value={psaDate}
                  onChange={(e) => setPsaDate(e.target.value)}
                />
              </div>
              <div className="flex items-end">
                <Button onClick={addPSAValue} className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Add PSA
                </Button>
              </div>
            </div>
          </div>

          {/* PSA Values List */}
          {data.values.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">PSA Values ({data.values.length})</h3>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {data.values.map((value, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-muted rounded">
                    <span>{data.dates[index]}: {value} ng/mL</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removePSAValue(index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Results */}
          {doublingTime !== null && (
            <div className="space-y-4">
              {/* PSA Kinetics Results */}
              <Alert className="border-2">
                <Calculator className="h-4 w-4" />
                <AlertDescription>
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <span className="font-semibold">PSA Doubling Time:</span>
                        <div className="text-2xl font-bold text-primary">
                          {formatDoublingTime(doublingTime)}
                        </div>
                      </div>
                      <div>
                        <span className="font-semibold">PSA Velocity:</span>
                        <div className="text-2xl font-bold text-primary">
                          {velocity?.toFixed(2)} ng/mL/year
                        </div>
                      </div>
                    </div>
                  </div>
                </AlertDescription>
              </Alert>

              {/* Risk Assessment */}
              {riskCategory && (
                <Alert className={`border-2 ${getRiskColor(riskCategory)}`}>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    <div className="space-y-2">
                      <span className="font-semibold text-lg">Risk Assessment</span>
                      <p>{riskCategory}</p>
                      <div className="text-sm space-y-1">
                        <p><strong>Clinical Significance (EAU 2025):</strong></p>
                        <ul className="list-disc list-inside space-y-1">
                          <li><strong>&lt;3 months:</strong> Very aggressive disease, immediate treatment indicated</li>
                          <li><strong>3-6 months:</strong> Rapid progression, early treatment recommended</li>
                          <li><strong>6-10 months:</strong> Moderate risk, treatment timing individualized</li>
                          <li><strong>10-15 months:</strong> Slow progression, observation may be appropriate</li>
                          <li><strong>&gt;15 months:</strong> Very slow progression, extended observation possible</li>
                        </ul>
                      </div>
                    </div>
                  </AlertDescription>
                </Alert>
              )}

              {/* PSA Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">PSA Trend Chart</CardTitle>
                  <CardDescription>
                    PSA values over time with projected trend (dashed line shows projection)
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          dataKey="date" 
                          tick={{ fontSize: 12 }}
                          angle={-45}
                          textAnchor="end"
                          height={60}
                        />
                        <YAxis 
                          scale="log"
                          domain={['dataMin', 'dataMax']}
                          tick={{ fontSize: 12 }}
                          label={{ value: 'PSA (ng/mL)', angle: -90, position: 'insideLeft' }}
                        />
                        <RechartsTooltip 
                          formatter={(value, name) => [
                            `${value.toFixed(2)} ng/mL`, 
                            name === 'psa' ? 'PSA' : name
                          ]}
                          labelFormatter={(label) => `Date: ${label}`}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="psa" 
                          stroke="#2563eb" 
                          strokeWidth={2}
                          dot={{ fill: '#2563eb', strokeWidth: 2, r: 4 }}
                          connectNulls={false}
                        />
                        {/* Projected line */}
                        <Line 
                          type="monotone" 
                          dataKey="psa" 
                          stroke="#ef4444" 
                          strokeWidth={2}
                          strokeDasharray="5 5"
                          dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
                          connectNulls={true}
                          data={chartData.filter(d => d.projected)}
                        />
                        {doublingTime && doublingTime < 10 && (
                          <ReferenceLine 
                            y={Math.max(...data.values) * 2} 
                            stroke="red" 
                            strokeDasharray="3 3" 
                            label="Doubling threshold"
                          />
                        )}
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {data.values.length < 3 && (
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                At least 3 PSA values are required to calculate doubling time. 
                Please add more PSA measurements with dates.
              </AlertDescription>
            </Alert>
          )}

          <Button onClick={calculatePSAKinetics} className="w-full">
            <Calculator className="h-4 w-4 mr-2" />
            Recalculate PSA Kinetics
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default PSADoubling

