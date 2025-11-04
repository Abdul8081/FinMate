import { useState } from 'react';
import { BookOpen, Info, TrendingUp, Shield, Lightbulb } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { investmentProducts } from '@/utils/mockData';

const Knowledge = () => {
  const [selectedProduct, setSelectedProduct] = useState<typeof investmentProducts[0] | null>(
    null
  );

  const detailedInfo: {
    [key: string]: { features: string[]; suitability: string; tenure: string };
  } = {
    fd: {
      features: [
        'Guaranteed fixed returns',
        'No market risk',
        'Premature withdrawal available',
        'Tax saving options available (5-year lock-in)',
      ],
      suitability: 'Conservative investors seeking capital protection',
      tenure: '7 days to 10 years',
    },
    rd: {
      features: [
        'Regular monthly investments',
        'Disciplined saving habit',
        'Guaranteed returns',
        'Flexible tenure options',
      ],
      suitability: 'Individuals with regular income wanting systematic savings',
      tenure: '6 months to 10 years',
    },
    equity: {
      features: [
        'Invest in stock market via mutual funds',
        'Rupee cost averaging benefit',
        'Long-term wealth creation',
        'Professional fund management',
      ],
      suitability: 'Investors with long-term goals and high risk tolerance',
      tenure: 'Minimum 5 years recommended',
    },
    debt: {
      features: [
        'Invest in bonds and fixed-income securities',
        'Better than FD returns',
        'Lower risk than equity',
        'Tax-efficient options available',
      ],
      suitability: 'Moderate risk investors seeking stable returns',
      tenure: '1 to 5 years',
    },
    gold: {
      features: [
        'Hedge against inflation',
        'Portfolio diversification',
        'Digital gold or gold ETFs',
        'High liquidity',
      ],
      suitability: 'Investors seeking inflation protection and diversification',
      tenure: 'Flexible, ideally 3+ years',
    },
    crypto: {
      features: [
        'Decentralized digital assets',
        'High volatility and potential returns',
        'Blockchain technology based',
        '24/7 trading available',
      ],
      suitability: 'High-risk investors with understanding of crypto markets',
      tenure: 'Highly variable, speculative',
    },
  };

  // Color schemes for different risk levels
  const getRiskColors = (risk: string) => {
    switch (risk) {
      case 'Low':
        return {
          badge: 'bg-green-100 text-green-700 border-green-300',
          border: 'hover:border-green-300',
          bg: 'bg-green-50 dark:bg-green-950/30',
        };
      case 'Medium':
        return {
          badge: 'bg-yellow-100 text-yellow-700 border-yellow-300',
          border: 'hover:border-yellow-300',
          bg: 'bg-yellow-50 dark:bg-yellow-950/30',
        };
      case 'High':
        return {
          badge: 'bg-red-100 text-red-700 border-red-300',
          border: 'hover:border-red-300',
          bg: 'bg-red-50 dark:bg-red-950/30',
        };
      default:
        return {
          badge: 'bg-gray-100 text-gray-700 border-gray-300',
          border: 'hover:border-gray-300',
          bg: 'bg-gray-50 dark:bg-gray-950/30',
        };
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-12 text-center">
        <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4">
          <BookOpen className="h-4 w-4 mr-2" />
          Learn & Grow
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 flex items-center justify-center gap-3">
          Investment Knowledge Center
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Learn about different investment products to make informed decisions and build your
          wealth wisely
        </p>
      </div>

      {/* Investment Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {investmentProducts.map((product) => {
          const details = detailedInfo[product.id];
          const colors = getRiskColors(product.risk);

          return (
            <Card
              key={product.id}
              className={`hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border-2 ${colors.border} group`}
            >
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <div className="text-5xl group-hover:scale-110 transition-transform duration-300">
                      {product.icon}
                    </div>
                    <div>
                      <CardTitle className="text-xl group-hover:text-primary transition-colors">
                        {product.name}
                      </CardTitle>
                      <Badge className={`mt-2 ${colors.badge} border`}>
                        {product.risk} Risk
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
                <div
                  className={`flex items-center justify-between p-4 ${colors.bg} rounded-xl border border-border`}
                >
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium text-foreground">Expected Returns</span>
                  </div>
                  <span className="text-xl font-bold text-primary">{product.returns}</span>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                      onClick={() => setSelectedProduct(product)}
                    >
                      <Info className="mr-2 h-4 w-4" />
                      Learn More
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="flex items-center text-2xl md:text-3xl gap-3">
                        <span className="text-4xl">{product.icon}</span>
                        {product.name}
                      </DialogTitle>
                      <DialogDescription className="text-base">
                        {product.description}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-6 mt-6">
                      {/* Key Features */}
                      <div className="bg-muted/50 p-6 rounded-xl">
                        <h4 className="font-bold text-foreground mb-4 flex items-center gap-2 text-lg">
                          <Shield className="h-5 w-5 text-primary" />
                          Key Features
                        </h4>
                        <ul className="space-y-3">
                          {details.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <div className="min-w-2 h-2 mt-2 rounded-full bg-primary"></div>
                              <span className="text-sm text-muted-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Stats Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl border border-primary/20">
                          <p className="text-xs text-muted-foreground mb-2 font-medium">
                            Risk Level
                          </p>
                          <p className="text-xl font-bold text-foreground">{product.risk}</p>
                        </div>
                        <div className="p-4 bg-gradient-to-br from-green-500/10 to-green-500/5 rounded-xl border border-green-500/20">
                          <p className="text-xs text-muted-foreground mb-2 font-medium">
                            Expected Returns
                          </p>
                          <p className="text-xl font-bold text-green-600">{product.returns} p.a.</p>
                        </div>
                      </div>

                      {/* Suitability */}
                      <div className="p-5 bg-blue-50 dark:bg-blue-950/30 rounded-xl border border-blue-200 dark:border-blue-800">
                        <p className="text-xs text-muted-foreground mb-2 font-medium">
                          Best Suited For
                        </p>
                        <p className="font-semibold text-foreground">{details.suitability}</p>
                      </div>

                      {/* Tenure */}
                      <div className="p-5 bg-purple-50 dark:bg-purple-950/30 rounded-xl border border-purple-200 dark:border-purple-800">
                        <p className="text-xs text-muted-foreground mb-2 font-medium">
                          Investment Tenure
                        </p>
                        <p className="font-semibold text-foreground">{details.tenure}</p>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Investment Tips Section */}
      <Card className="bg-gradient-to-br from-primary/5 via-secondary/5 to-primary/5 border-2 border-primary/20 shadow-xl">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-primary rounded-lg">
              <Lightbulb className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <CardTitle className="text-2xl md:text-3xl">Investment Tips</CardTitle>
              <CardDescription className="text-base">
                Important considerations for smart investing
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                number: '1',
                title: 'Diversify Your Portfolio',
                description:
                  "Don't put all eggs in one basket. Spread investments across different asset classes to minimize risk.",
                color: 'from-blue-500 to-cyan-500',
              },
              {
                number: '2',
                title: 'Start Early',
                description:
                  'The power of compounding works best over longer periods. Start investing as early as possible.',
                color: 'from-green-500 to-emerald-500',
              },
              {
                number: '3',
                title: 'Align with Goals',
                description:
                  'Choose investments that match your financial goals, risk tolerance, and investment horizon.',
                color: 'from-purple-500 to-pink-500',
              },
              {
                number: '4',
                title: 'Review Regularly',
                description:
                  'Periodically review and rebalance your portfolio based on market conditions and life changes.',
                color: 'from-orange-500 to-red-500',
              },
            ].map((tip, index) => (
              <div key={index} className="flex gap-4">
                <div
                  className={`flex-shrink-0 w-12 h-12 bg-gradient-to-br ${tip.color} text-white rounded-xl flex items-center justify-center text-xl font-bold shadow-lg`}
                >
                  {tip.number}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-foreground mb-2 text-lg">{tip.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {tip.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Knowledge;
