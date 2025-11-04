import { useState, useEffect } from 'react';
import { TrendingUp, Shield, Target, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';
import { riskAssessmentAPI } from '@/services/api';
import type { RiskAssessment } from '@/services/api';

const RiskAssessment = () => {
  const [loading, setLoading] = useState(false);
  const [latestAssessment, setLatestAssessment] = useState<RiskAssessment | null>(null);
  const [formData, setFormData] = useState({
    age: '',
    monthlyIncome: '',
    emiBurdenPercentage: '',
    numberOfDependents: '',
    jobType: '' as 'stable' | 'moderate' | 'variable' | '',
    growthPreference: '' as 'low' | 'medium' | 'high' | '',
  });

  useEffect(() => {
    fetchLatestAssessment();
  }, []);

  const fetchLatestAssessment = async () => {
    try {
      const response = await riskAssessmentAPI.getLatest();
      if (response.data.success) {
        setLatestAssessment(response.data.data.assessment);
      }
    } catch (error) {
      // No assessment found yet
      console.log('No previous assessment found');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.age ||
      !formData.monthlyIncome ||
      !formData.emiBurdenPercentage ||
      !formData.jobType ||
      !formData.growthPreference
    ) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      const response = await riskAssessmentAPI.create({
        age: parseInt(formData.age),
        monthlyIncome: parseFloat(formData.monthlyIncome),
        emiBurdenPercentage: parseFloat(formData.emiBurdenPercentage),
        numberOfDependents: parseInt(formData.numberOfDependents) || 0,
        jobType: formData.jobType as 'stable' | 'moderate' | 'variable',
        growthPreference: formData.growthPreference as 'low' | 'medium' | 'high',
      });

      if (response.data.success) {
        setLatestAssessment(response.data.data.assessment);
        toast.success('Risk assessment completed successfully!');
      }
    } catch (error: any) {
      console.error('Error submitting assessment:', error);
      toast.error(error.response?.data?.message || 'Failed to submit assessment');
    } finally {
      setLoading(false);
    }
  };

  const riskProfile = latestAssessment?.riskProfile;
  const riskScore = latestAssessment?.riskScore;

  const getRiskColor = (profile: string) => {
    switch (profile) {
      case 'Conservative':
        return 'text-blue-600';
      case 'Moderate':
        return 'text-yellow-600';
      case 'Aggressive':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getRiskBgColor = (profile: string) => {
    switch (profile) {
      case 'Conservative':
        return 'bg-blue-100 border-blue-300';
      case 'Moderate':
        return 'bg-yellow-100 border-yellow-300';
      case 'Aggressive':
        return 'bg-red-100 border-red-300';
      default:
        return 'bg-gray-100 border-gray-300';
    }
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">Risk Profile Assessment</h1>
          <p className="text-muted-foreground">
            Determine your investment risk profile
          </p>
        </div>

        {/* Current Risk Profile Display */}
        {latestAssessment && (
          <Card className={`mb-8 border-2 ${getRiskBgColor(riskProfile || '')}`}>
            <CardHeader>
              <CardTitle className="flex items-center justify-center text-2xl">
                <Shield className="mr-3 h-8 w-8" />
                Your Risk Profile: <span className={`ml-2 ${getRiskColor(riskProfile || '')}`}>{riskProfile}</span>
              </CardTitle>
              <CardDescription className="text-center text-lg">
                Risk Score: {riskScore}/100
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground">
                {riskProfile === 'Conservative' &&
                  'Focus on capital preservation with low-risk investments.'}
                {riskProfile === 'Moderate' &&
                  'Balanced approach with moderate risk tolerance.'}
                {riskProfile === 'Aggressive' &&
                  'High growth potential with higher risk tolerance.'}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Assessment Form */}
        <Card>
          <CardHeader>
            <CardTitle>
              {latestAssessment ? 'Update Your Assessment' : 'Complete Your Assessment'}
            </CardTitle>
            <CardDescription>
              Fill out the form to discover your personalized risk profile and get tailored
              investment recommendations.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Age *</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="28"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    min="18"
                    max="100"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="income">Monthly Income (₹) *</Label>
                  <Input
                    id="income"
                    type="number"
                    placeholder="75000"
                    value={formData.monthlyIncome}
                    onChange={(e) =>
                      setFormData({ ...formData, monthlyIncome: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="emi">EMI Burden (%) *</Label>
                  <Input
                    id="emi"
                    type="number"
                    placeholder="20"
                    value={formData.emiBurdenPercentage}
                    onChange={(e) =>
                      setFormData({ ...formData, emiBurdenPercentage: e.target.value })
                    }
                    min="0"
                    max="100"
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    Percentage of income going towards EMIs
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dependents">Number of Dependents</Label>
                  <Input
                    id="dependents"
                    type="number"
                    placeholder="2"
                    value={formData.numberOfDependents}
                    onChange={(e) =>
                      setFormData({ ...formData, numberOfDependents: e.target.value })
                    }
                    min="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="jobType">Job Type *</Label>
                  <Select
                    value={formData.jobType}
                    onValueChange={(value: 'stable' | 'moderate' | 'variable') =>
                      setFormData({ ...formData, jobType: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select job type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="stable">Stable (Government/PSU)</SelectItem>
                      <SelectItem value="moderate">Moderate (Private Sector)</SelectItem>
                      <SelectItem value="variable">Variable (Self-employed/Freelance)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="growth">Growth Preference *</Label>
                  <Select
                    value={formData.growthPreference}
                    onValueChange={(value: 'low' | 'medium' | 'high') =>
                      setFormData({ ...formData, growthPreference: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select preference" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low (Capital Preservation)</SelectItem>
                      <SelectItem value="medium">Medium (Balanced Growth)</SelectItem>
                      <SelectItem value="high">High (Aggressive Growth)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button type="submit" className="w-full" size="lg" disabled={loading}>
                {loading ? 'Calculating...' : 'Calculate Risk Profile'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Risk Profile Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center text-blue-600">
                <Shield className="mr-2 h-5 w-5" />
                Conservative
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">Low risk, steady returns</p>
              <ul className="text-xs space-y-1 text-muted-foreground">
                <li>• Fixed Deposits</li>
                <li>• Bonds & Debt Funds</li>
                <li>• Low volatility</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center text-yellow-600">
                <Target className="mr-2 h-5 w-5" />
                Moderate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">Balanced risk-reward</p>
              <ul className="text-xs space-y-1 text-muted-foreground">
                <li>• Hybrid Funds</li>
                <li>• Balanced Portfolio</li>
                <li>• Moderate volatility</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center text-red-600">
                <Zap className="mr-2 h-5 w-5" />
                Aggressive
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">High risk, high growth</p>
              <ul className="text-xs space-y-1 text-muted-foreground">
                <li>• Equity & Growth Stocks</li>
                <li>• High return potential</li>
                <li>• High volatility</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default RiskAssessment;


