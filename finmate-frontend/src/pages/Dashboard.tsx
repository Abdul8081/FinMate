import { useEffect, useState } from 'react';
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
import {
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Wallet,
  CreditCard,
  PiggyBank,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { authAPI, transactionsAPI } from '@/services/api';
import { toast } from 'sonner';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    totalSpending: 0,
    totalInvestments: 0,
    monthlyIncome: 0,
    remainingBalance: 0,
  });
  const [categoryData, setCategoryData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Fetch spending by category data
      const categoryResponse = await transactionsAPI.getSpendingByCategory();
      const spendingItems = categoryResponse.data.data.spending;

      // Compute Total Spending: sum of all category amounts
      const totalSpending = spendingItems.reduce(
        (sum: number, item: any) => sum + item.totalAmount,
        0
      );

      // Compute Investments: amount from "Investment/Savings" category
      const investmentCategory = spendingItems.find(
        (item: any) => item._id === 'Investment/Savings'
      );
      const totalInvestments = investmentCategory
        ? investmentCategory.totalAmount
        : 0;

      // Get monthly income from user profile
      let monthlyIncome = 0;
      try {
        const userResponse = await authAPI.getMe();
        monthlyIncome = userResponse.data.data.user.monthlyIncome || 0;
      } catch {
        // Fallback: try localStorage
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          const user = JSON.parse(storedUser);
          monthlyIncome = user.monthlyIncome || 0;
        }
      }

      // Savings = Monthly Income - Total Spending
      const remainingBalance = monthlyIncome - totalSpending;

      setDashboardData({
        totalSpending,
        totalInvestments,
        monthlyIncome,
        remainingBalance,
      });

      // Prepare pie chart data
      const spendingData = spendingItems.map((item: any) => ({
        name: item._id.split('/')[0] || item._id,
        value: item.totalAmount,
      }));
      setCategoryData(spendingData);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  // BNP Paribas inspired colors
  const COLORS = [
    '#009464',
    '#00B894',
    '#006B4D',
    '#00D9A3',
    '#007A52',
    '#52D6AB',
  ];

  const monthlyData = [
    { month: 'May', spending: 35000 },
    { month: 'Jun', spending: 42000 },
    { month: 'Jul', spending: 38000 },
    { month: 'Aug', spending: 45000 },
    { month: 'Sep', spending: 40000 },
    { month: 'Oct', spending: dashboardData.totalSpending },
  ];

  const stats = [
    {
      title: 'Total Spending',
      value: `₹${dashboardData.totalSpending.toLocaleString()}`,
      change: '-12%',
      positive: true,
      icon: Wallet,
      gradient: 'from-[#009464] to-[#00B894]',
    },
    {
      title: 'Investments',
      value: `₹${dashboardData.totalInvestments.toLocaleString()}`,
      change: '+8%',
      positive: true,
      icon: TrendingUp,
      gradient: 'from-[#00B894] to-[#00D9A3]',
    },
    {
      title: 'Monthly Income',
      value: `₹${dashboardData.monthlyIncome.toLocaleString()}`,
      change: '+5%',
      positive: true,
      icon: CreditCard,
      gradient: 'from-[#006B4D] to-[#009464]',
    },
    {
      title: 'Savings',
      value: `₹${dashboardData.remainingBalance.toLocaleString()}`,
      change: '+15%',
      positive: true,
      icon: PiggyBank,
      gradient: 'from-[#007A52] to-[#00B894]',
    },
  ];

  if (loading) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-[#009464] border-r-transparent"></div>
          <p className="mt-4 text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground text-lg">
          Your financial overview at a glance
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card
            key={index}
            className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-[#009464]/20"
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`bg-gradient-to-br ${stat.gradient} p-3 rounded-xl`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div
                  className={`flex items-center text-sm font-medium ${
                    stat.positive ? 'text-[#009464]' : 'text-red-600'
                  }`}
                >
                  {stat.positive ? (
                    <ArrowUpRight className="h-4 w-4" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4" />
                  )}
                  {stat.change}
                </div>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Spending by Category */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-1 h-6 bg-[#009464] rounded-full"></div>
              Spending by Category
            </CardTitle>
            <CardDescription>
              Distribution of your expenses across categories
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                    outerRadius={90}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-muted-foreground">
                No spending data available
              </div>
            )}
          </CardContent>
        </Card>

        {/* Monthly Trend */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-1 h-6 bg-[#009464] rounded-full"></div>
              Spending Trend
            </CardTitle>
            <CardDescription>Your spending over the last 6 months</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData}>
                <XAxis dataKey="month" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '2px solid #009464',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="spending"
                  stroke="#009464"
                  strokeWidth={3}
                  name="Spending (₹)"
                  dot={{ fill: '#009464', r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
