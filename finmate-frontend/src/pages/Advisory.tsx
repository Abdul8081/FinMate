// import { useState } from 'react';
// import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend } from 'recharts';
// import { TrendingUp, Sparkles, Percent } from 'lucide-react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Slider } from '@/components/ui/slider';
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
// import { Badge } from '@/components/ui/badge';

// const Advisory = () => {
//   const [trimPercentages, setTrimPercentages] = useState({
//     mandatory: 0,
//     nonMandatory: 10,
//     luxury: 20,
//     travel: 15,
//   });

//   // TODO: Fetch actual spending data from backend
//   const baseSpending = {
//     mandatory: 4500,
//     nonMandatory: 8300,
//     luxury: 4000,
//     travel: 8500,
//     investment: 10000,
//   };

//   const calculateSavings = () => {
//     const mandatorySavings = (baseSpending.mandatory * trimPercentages.mandatory) / 100;
//     const nonMandatorySavings = (baseSpending.nonMandatory * trimPercentages.nonMandatory) / 100;
//     const luxurySavings = (baseSpending.luxury * trimPercentages.luxury) / 100;
//     const travelSavings = (baseSpending.travel * trimPercentages.travel) / 100;
    
//     return mandatorySavings + nonMandatorySavings + luxurySavings + travelSavings;
//   };

//   const projectedSavings = calculateSavings();
//   const totalInvestable = baseSpending.investment + projectedSavings;

//   // Mock allocation based on moderate risk profile
//   const allocation = {
//     low: Math.round(totalInvestable * 0.4),
//     medium: Math.round(totalInvestable * 0.4),
//     high: Math.round(totalInvestable * 0.2),
//   };

//   const allocationData = [
//     { name: 'Low Risk', value: allocation.low, color: '#10b981' },
//     { name: 'Medium Risk', value: allocation.medium, color: '#3b82f6' },
//     { name: 'High Risk', value: allocation.high, color: '#f59e0b' },
//   ];

//   const products = [
//     { name: 'Fixed Deposit', risk: 'Low', allocation: allocation.low * 0.5, returns: '6.5%' },
//     { name: 'Recurring Deposit', risk: 'Low', allocation: allocation.low * 0.5, returns: '6%' },
//     { name: 'Debt Funds', risk: 'Medium', allocation: allocation.medium * 0.6, returns: '8%' },
//     { name: 'Gold', risk: 'Medium', allocation: allocation.medium * 0.4, returns: '9%' },
//     { name: 'Equity SIP', risk: 'High', allocation: allocation.high * 0.8, returns: '14%' },
//     { name: 'Cryptocurrency', risk: 'High', allocation: allocation.high * 0.2, returns: '20%' },
//   ];

//   // Mock 12-month projection
//   const projectionData = Array.from({ length: 12 }, (_, i) => ({
//     month: new Date(2025, i).toLocaleString('default', { month: 'short' }),
//     returns: totalInvestable * (1 + (0.1 * (i + 1)) / 12),
//   }));

//   return (
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//       <div className="mb-8">
//         <h1 className="text-3xl font-bold text-foreground mb-2">Investment Advisory</h1>
//         <p className="text-muted-foreground">Personalized recommendations based on your profile</p>
//       </div>

//       {/* Savings Optimizer */}
//       <Card className="mb-8">
//         <CardHeader>
//           <CardTitle className="flex items-center">
//             <Sparkles className="mr-2 h-5 w-5 text-accent" />
//             Optimize Your Savings
//           </CardTitle>
//           <CardDescription>
//             Adjust spending reductions to see potential additional savings
//           </CardDescription>
//         </CardHeader>
//         <CardContent className="space-y-6">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div className="space-y-4">
//               <div>
//                 <div className="flex justify-between mb-2">
//                   <Label>Mandatory/Utility</Label>
//                   <span className="text-sm font-medium">{trimPercentages.mandatory}%</span>
//                 </div>
//                 <Slider
//                   value={[trimPercentages.mandatory]}
//                   onValueChange={(val) => setTrimPercentages({ ...trimPercentages, mandatory: val[0] })}
//                   max={30}
//                   step={5}
//                 />
//                 <p className="text-xs text-muted-foreground mt-1">
//                   Save: ₹{((baseSpending.mandatory * trimPercentages.mandatory) / 100).toFixed(0)}
//                 </p>
//               </div>
//               <div>
//                 <div className="flex justify-between mb-2">
//                   <Label>Non-Mandatory</Label>
//                   <span className="text-sm font-medium">{trimPercentages.nonMandatory}%</span>
//                 </div>
//                 <Slider
//                   value={[trimPercentages.nonMandatory]}
//                   onValueChange={(val) => setTrimPercentages({ ...trimPercentages, nonMandatory: val[0] })}
//                   max={50}
//                   step={5}
//                 />
//                 <p className="text-xs text-muted-foreground mt-1">
//                   Save: ₹{((baseSpending.nonMandatory * trimPercentages.nonMandatory) / 100).toFixed(0)}
//                 </p>
//               </div>
//             </div>
//             <div className="space-y-4">
//               <div>
//                 <div className="flex justify-between mb-2">
//                   <Label>Luxury/Discretionary</Label>
//                   <span className="text-sm font-medium">{trimPercentages.luxury}%</span>
//                 </div>
//                 <Slider
//                   value={[trimPercentages.luxury]}
//                   onValueChange={(val) => setTrimPercentages({ ...trimPercentages, luxury: val[0] })}
//                   max={80}
//                   step={5}
//                 />
//                 <p className="text-xs text-muted-foreground mt-1">
//                   Save: ₹{((baseSpending.luxury * trimPercentages.luxury) / 100).toFixed(0)}
//                 </p>
//               </div>
//               <div>
//                 <div className="flex justify-between mb-2">
//                   <Label>Travel</Label>
//                   <span className="text-sm font-medium">{trimPercentages.travel}%</span>
//                 </div>
//                 <Slider
//                   value={[trimPercentages.travel]}
//                   onValueChange={(val) => setTrimPercentages({ ...trimPercentages, travel: val[0] })}
//                   max={70}
//                   step={5}
//                 />
//                 <p className="text-xs text-muted-foreground mt-1">
//                   Save: ₹{((baseSpending.travel * trimPercentages.travel) / 100).toFixed(0)}
//                 </p>
//               </div>
//             </div>
//           </div>
//           <div className="bg-gradient-primary p-4 rounded-lg text-primary-foreground">
//             <p className="text-sm mb-1">Projected Additional Savings</p>
//             <p className="text-3xl font-bold">₹{projectedSavings.toFixed(0)}/month</p>
//             <p className="text-sm mt-1">Total Investable: ₹{totalInvestable.toFixed(0)}</p>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Allocation & Projection */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
//         <Card>
//           <CardHeader>
//             <CardTitle>Recommended Allocation</CardTitle>
//             <CardDescription>Based on your Moderate risk profile</CardDescription>
//           </CardHeader>
//           <CardContent>
//             <ResponsiveContainer width="100%" height={250}>
//               <PieChart>
//                 <Pie
//                   data={allocationData}
//                   cx="50%"
//                   cy="50%"
//                   labelLine={false}
//                   label={({ name, value }) => `${name}: ₹${value.toLocaleString()}`}
//                   outerRadius={80}
//                   fill="#8884d8"
//                   dataKey="value"
//                 >
//                   {allocationData.map((entry, index) => (
//                     <Cell key={`cell-${index}`} fill={entry.color} />
//                   ))}
//                 </Pie>
//                 <Tooltip />
//               </PieChart>
//             </ResponsiveContainer>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader>
//             <CardTitle>12-Month Projection</CardTitle>
//             <CardDescription>Expected portfolio value growth</CardDescription>
//           </CardHeader>
//           <CardContent>
//             <ResponsiveContainer width="100%" height={250}>
//               <LineChart data={projectionData}>
//                 <XAxis dataKey="month" />
//                 <YAxis />
//                 <Tooltip formatter={(value: number) => `₹${value.toFixed(0)}`} />
//                 <Legend />
//                 <Line type="monotone" dataKey="returns" stroke="#10b981" strokeWidth={2} name="Portfolio Value" />
//               </LineChart>
//             </ResponsiveContainer>
//           </CardContent>
//         </Card>
//       </div>

//       {/* Product Recommendations */}
//       <Card>
//         <CardHeader>
//           <CardTitle>Investment Product Mix</CardTitle>
//           <CardDescription>Suggested distribution across investment instruments</CardDescription>
//         </CardHeader>
//         <CardContent>
//           <Table>
//             <TableHeader>
//               <TableRow>
//                 <TableHead>Product</TableHead>
//                 <TableHead>Risk Level</TableHead>
//                 <TableHead>Expected Returns</TableHead>
//                 <TableHead className="text-right">Allocation</TableHead>
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {products.map((product, index) => (
//                 <TableRow key={index}>
//                   <TableCell className="font-medium">{product.name}</TableCell>
//                   <TableCell>
//                     <Badge
//                       variant={product.risk === 'Low' ? 'secondary' : product.risk === 'Medium' ? 'default' : 'destructive'}
//                     >
//                       {product.risk}
//                     </Badge>
//                   </TableCell>
//                   <TableCell className="text-secondary font-semibold">
//                     <Percent className="inline h-4 w-4 mr-1" />
//                     {product.returns}
//                   </TableCell>
//                   <TableCell className="text-right font-semibold">
//                     ₹{product.allocation.toFixed(0)}
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// const Label = ({ children }: { children: React.ReactNode }) => (
//   <span className="text-sm font-medium text-foreground">{children}</span>
// );

// export default Advisory;

import { useState, useEffect } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from 'recharts';
import { TrendingUp, Sparkles, Percent, Loader2 } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import axios from 'axios';

interface SpendingData {
  mandatory: number;
  nonMandatory: number;
  luxury: number;
  travel: number;
  investment: number;
}

const Advisory = () => {
  const [loading, setLoading] = useState(true);
  const [baseSpending, setBaseSpending] = useState<SpendingData>({
    mandatory: 0,
    nonMandatory: 0,
    luxury: 0,
    travel: 0,
    investment: 0,
  });

  const [trimPercentages, setTrimPercentages] = useState({
    mandatory: 0,
    nonMandatory: 10,
    luxury: 20,
    travel: 15,
  });

  useEffect(() => {
    fetchSpendingData();
  }, []);

  const fetchSpendingData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('authToken');

      // Fetch spending by category from backend
      const response = await axios.get(
        'http://localhost:5000/api/transactions/spending-by-category',
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (response.data.success) {
        const spending = response.data.data.spending;

        // Transform backend data to our format
        const spendingMap: SpendingData = {
          mandatory: 0,
          nonMandatory: 0,
          luxury: 0,
          travel: 0,
          investment: 0,
        };

        spending.forEach((item: { _id: string; totalAmount: number }) => {
          const category = item._id;
          if (category.includes('Mandatory')) {
            spendingMap.mandatory += item.totalAmount;
          } else if (category.includes('Non-Mandatory')) {
            spendingMap.nonMandatory += item.totalAmount;
          } else if (category.includes('Luxury')) {
            spendingMap.luxury += item.totalAmount;
          } else if (category.includes('Travel')) {
            spendingMap.travel += item.totalAmount;
          } else if (category.includes('Investment')) {
            spendingMap.investment += item.totalAmount;
          }
        });

        setBaseSpending(spendingMap);
      }
    } catch (error) {
      console.error('Error fetching spending data:', error);
      toast.error('Failed to load spending data');

      // Fallback to mock data
      setBaseSpending({
        mandatory: 4500,
        nonMandatory: 8300,
        luxury: 4000,
        travel: 8500,
        investment: 10000,
      });
    } finally {
      setLoading(false);
    }
  };

  const calculateSavings = () => {
    const mandatorySavings =
      (baseSpending.mandatory * trimPercentages.mandatory) / 100;
    const nonMandatorySavings =
      (baseSpending.nonMandatory * trimPercentages.nonMandatory) / 100;
    const luxurySavings = (baseSpending.luxury * trimPercentages.luxury) / 100;
    const travelSavings = (baseSpending.travel * trimPercentages.travel) / 100;

    return mandatorySavings + nonMandatorySavings + luxurySavings + travelSavings;
  };

  const projectedSavings = calculateSavings();
  const totalInvestable = baseSpending.investment + projectedSavings;

  // Allocation based on moderate risk profile
  const allocation = {
    low: Math.round(totalInvestable * 0.4),
    medium: Math.round(totalInvestable * 0.4),
    high: Math.round(totalInvestable * 0.2),
  };

  const allocationData = [
    { name: 'Low Risk', value: allocation.low, color: '#009464' },
    { name: 'Medium Risk', value: allocation.medium, color: '#00B894' },
    { name: 'High Risk', value: allocation.high, color: '#006B4D' },
  ];

  const products = [
    {
      name: 'Fixed Deposit',
      risk: 'Low',
      allocation: allocation.low * 0.5,
      returns: '6.5%',
    },
    {
      name: 'Recurring Deposit',
      risk: 'Low',
      allocation: allocation.low * 0.5,
      returns: '6%',
    },
    {
      name: 'Debt Funds',
      risk: 'Medium',
      allocation: allocation.medium * 0.6,
      returns: '8%',
    },
    {
      name: 'Gold',
      risk: 'Medium',
      allocation: allocation.medium * 0.4,
      returns: '9%',
    },
    {
      name: 'Equity SIP',
      risk: 'High',
      allocation: allocation.high * 0.8,
      returns: '14%',
    },
    {
      name: 'Cryptocurrency',
      risk: 'High',
      allocation: allocation.high * 0.2,
      returns: '20%',
    },
  ];

  // 12-month projection
  const projectionData = Array.from({ length: 12 }, (_, i) => ({
    month: new Date(2025, i).toLocaleString('default', { month: 'short' }),
    returns: totalInvestable * (1 + (0.1 * (i + 1)) / 12),
  }));

  if (loading) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="flex flex-col items-center justify-center min-h-[400px]">
          <Loader2 className="h-12 w-12 animate-spin text-[#009464] mb-4" />
          <p className="text-muted-foreground">Loading advisory data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-[#009464] to-[#00B894] bg-clip-text text-transparent mb-2">
          Investment Advisory
        </h1>
        <p className="text-muted-foreground text-lg">
          Personalized recommendations based on your spending patterns
        </p>
      </div>

      {/* Savings Optimizer */}
      <Card className="mb-8 border-2 border-[#009464]/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <Sparkles className="h-6 w-6 text-[#009464]" />
            Optimize Your Savings
          </CardTitle>
          <CardDescription className="text-base">
            Adjust spending reductions to see potential additional savings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <Label>Mandatory/Utility</Label>
                  <span className="text-sm font-medium">
                    {trimPercentages.mandatory}%
                  </span>
                </div>
                <Slider
                  value={[trimPercentages.mandatory]}
                  onValueChange={(val) =>
                    setTrimPercentages({ ...trimPercentages, mandatory: val[0] })
                  }
                  max={30}
                  step={5}
                  className="[&_[role=slider]]:bg-[#009464]"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Save: ₹
                  {((baseSpending.mandatory * trimPercentages.mandatory) / 100).toFixed(
                    0
                  )}
                </p>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <Label>Non-Mandatory</Label>
                  <span className="text-sm font-medium">
                    {trimPercentages.nonMandatory}%
                  </span>
                </div>
                <Slider
                  value={[trimPercentages.nonMandatory]}
                  onValueChange={(val) =>
                    setTrimPercentages({ ...trimPercentages, nonMandatory: val[0] })
                  }
                  max={50}
                  step={5}
                  className="[&_[role=slider]]:bg-[#009464]"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Save: ₹
                  {(
                    (baseSpending.nonMandatory * trimPercentages.nonMandatory) /
                    100
                  ).toFixed(0)}
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <Label>Luxury/Discretionary</Label>
                  <span className="text-sm font-medium">{trimPercentages.luxury}%</span>
                </div>
                <Slider
                  value={[trimPercentages.luxury]}
                  onValueChange={(val) =>
                    setTrimPercentages({ ...trimPercentages, luxury: val[0] })
                  }
                  max={80}
                  step={5}
                  className="[&_[role=slider]]:bg-[#009464]"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Save: ₹
                  {((baseSpending.luxury * trimPercentages.luxury) / 100).toFixed(0)}
                </p>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <Label>Travel</Label>
                  <span className="text-sm font-medium">{trimPercentages.travel}%</span>
                </div>
                <Slider
                  value={[trimPercentages.travel]}
                  onValueChange={(val) =>
                    setTrimPercentages({ ...trimPercentages, travel: val[0] })
                  }
                  max={70}
                  step={5}
                  className="[&_[role=slider]]:bg-[#009464]"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Save: ₹
                  {((baseSpending.travel * trimPercentages.travel) / 100).toFixed(0)}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-[#009464] to-[#00B894] p-6 rounded-xl text-white">
            <p className="text-sm mb-1 opacity-90">Projected Additional Savings</p>
            <p className="text-4xl font-bold">₹{projectedSavings.toFixed(0)}/month</p>
            <p className="text-sm mt-2 opacity-90">
              Total Investable: ₹{totalInvestable.toFixed(0)}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Allocation & Projection */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-1 h-6 bg-[#009464] rounded-full"></div>
              Recommended Allocation
            </CardTitle>
            <CardDescription>Based on your Moderate risk profile</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={allocationData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ₹${value.toLocaleString()}`}
                  outerRadius={90}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {allocationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-1 h-6 bg-[#009464] rounded-full"></div>
              12-Month Projection
            </CardTitle>
            <CardDescription>Expected portfolio value growth</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={projectionData}>
                <XAxis dataKey="month" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip formatter={(value: number) => `₹${value.toFixed(0)}`} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="returns"
                  stroke="#009464"
                  strokeWidth={3}
                  name="Portfolio Value"
                  dot={{ fill: '#009464', r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Product Recommendations */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <div className="w-1 h-6 bg-[#009464] rounded-full"></div>
            Investment Product Mix
          </CardTitle>
          <CardDescription>
            Suggested distribution across investment instruments
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="bg-[#009464]/5">
                <TableHead className="font-bold">Product</TableHead>
                <TableHead className="font-bold">Risk Level</TableHead>
                <TableHead className="font-bold">Expected Returns</TableHead>
                <TableHead className="text-right font-bold">Allocation</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product, index) => (
                <TableRow key={index} className="hover:bg-[#009464]/5">
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>
                    <Badge
                      className={
                        product.risk === 'Low'
                          ? 'bg-[#00B894]'
                          : product.risk === 'Medium'
                          ? 'bg-[#009464]'
                          : 'bg-[#006B4D]'
                      }
                    >
                      {product.risk}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-[#009464] font-semibold">
                    <Percent className="inline h-4 w-4 mr-1" />
                    {product.returns}
                  </TableCell>
                  <TableCell className="text-right font-bold text-[#009464]">
                    ₹{product.allocation.toFixed(0)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

const Label = ({ children }: { children: React.ReactNode }) => (
  <span className="text-sm font-medium text-foreground">{children}</span>
);

export default Advisory;

