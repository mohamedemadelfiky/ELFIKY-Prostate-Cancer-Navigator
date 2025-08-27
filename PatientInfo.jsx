import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Info } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip.jsx'

const PatientInfo = ({ data, setData }) => {
  const handleInputChange = (field, value) => {
    setData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const ecogScores = [
    { value: '0', label: '0 - Fully active, no restrictions', description: 'Able to carry on all pre-disease performance without restriction' },
    { value: '1', label: '1 - Restricted in strenuous activity', description: 'Restricted in physically strenuous activity but ambulatory and able to carry out work of a light or sedentary nature' },
    { value: '2', label: '2 - Ambulatory, up >50% of time', description: 'Ambulatory and capable of all selfcare but unable to carry out any work activities; up and about more than 50% of waking hours' },
    { value: '3', label: '3 - Limited selfcare, confined >50%', description: 'Capable of only limited selfcare; confined to bed or chair more than 50% of waking hours' },
    { value: '4', label: '4 - Completely disabled', description: 'Completely disabled; cannot carry on any selfcare; totally confined to bed or chair' }
  ]

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span>Patient Information</span>
          <Badge variant="outline">Demographics</Badge>
        </CardTitle>
        <CardDescription>
          Enter basic patient demographics and performance status
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="name">Patient Name</Label>
            <Input
              id="name"
              placeholder="Enter patient name"
              value={data.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="id">Patient ID</Label>
            <Input
              id="id"
              placeholder="Enter patient ID"
              value={data.id}
              onChange={(e) => handleInputChange('id', e.target.value)}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="age">Age (years)</Label>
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
          
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Label htmlFor="ecog">ECOG Performance Status</Label>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="h-4 w-4 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Eastern Cooperative Oncology Group Performance Status</p>
                    <p>Measures functional status and ability to perform daily activities</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <Select value={data.ecog} onValueChange={(value) => handleInputChange('ecog', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select ECOG score" />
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
        </div>

        {/* Patient Summary */}
        {(data.name || data.age || data.ecog) && (
          <div className="mt-6 p-4 bg-muted rounded-lg">
            <h3 className="font-semibold mb-2">Patient Summary</h3>
            <div className="space-y-1 text-sm">
              {data.name && <p><strong>Name:</strong> {data.name}</p>}
              {data.id && <p><strong>ID:</strong> {data.id}</p>}
              {data.age && <p><strong>Age:</strong> {data.age} years</p>}
              {data.ecog && (
                <p><strong>ECOG:</strong> {ecogScores.find(s => s.value === data.ecog)?.label}</p>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default PatientInfo

