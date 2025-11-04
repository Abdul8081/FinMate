import { Link } from 'react-router-dom';
import {
  ArrowRight,
  TrendingUp,
  PieChart,
  Shield,
  Zap,
  CheckCircle2,
  BarChart3,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const Home = () => {
  const features = [
    {
      icon: <PieChart className="h-8 w-8" />,
      title: 'Smart Categorization',
      description:
        'Automatically categorize your transactions into 6 intelligent buckets for better insights.',
      bgColor: 'bg-emerald-50 dark:bg-emerald-950',
      iconColor: 'text-emerald-700',
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: 'Personalized Advisory',
      description:
        'Get tailored investment recommendations based on your risk profile and financial goals.',
      bgColor: 'bg-teal-50 dark:bg-teal-950',
      iconColor: 'text-teal-700',
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Risk Assessment',
      description:
        'Understand your risk appetite with our comprehensive profiling system.',
      bgColor: 'bg-green-50 dark:bg-green-950',
      iconColor: 'text-green-700',
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Real-time Analytics',
      description:
        'Track your spending patterns and investment performance with interactive charts.',
      bgColor: 'bg-cyan-50 dark:bg-cyan-950',
      iconColor: 'text-cyan-700',
    },
  ];

  const benefits = [
    'AI-powered transaction categorization',
    'Comprehensive risk profiling',
    'Portfolio optimization suggestions',
    'Real-time financial insights',
    'Secure & encrypted data',
    'Multi-device sync',
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with BNP Paribas Green */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#009464] via-[#00B894] to-[#006B4D] py-20 lg:py-32">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white mb-8 shadow-xl">
              <Sparkles className="h-5 w-5 mr-2 text-yellow-200" />
              <span className="text-sm font-semibold">
                Your Smart Financial Companion
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in leading-tight drop-shadow-lg">
              Smart Investment Advisory
              <br />
              <span className="text-yellow-200">Made Simple</span>
            </h1>

            {/* Subheading */}
            <p className="text-xl md:text-2xl text-white/95 mb-10 max-w-3xl mx-auto animate-fade-in leading-relaxed drop-shadow">
              Analyze your spending, understand your risk profile, and get
              personalized investment recommendations - all in one place.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in mb-16">
              <Link to="/signup">
                <Button
                  size="lg"
                  className="bg-white text-[#009464] hover:bg-gray-50 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 text-lg px-10 py-7 font-bold"
                >
                  Get Started Free
                  <ArrowRight className="ml-2 h-6 w-6" />
                </Button>
              </Link>
              <Link to="/login">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-[#009464] hover:bg-white/20 backdrop-blur-sm text-lg px-10 py-7 transition-all duration-300 hover:scale-105 font-semibold"
                >
                  Sign In
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
              {[
                { value: '10K+', label: 'Active Users' },
                { value: '₹50Cr+', label: 'Managed Assets' },
                { value: '4.9★', label: 'User Rating' },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all"
                >
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/90">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
          >
            <path
              d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="hsl(var(--background))"
            />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-[#009464]/10 rounded-full text-[#009464] text-sm font-medium mb-4">
              <TrendingUp className="h-4 w-4 mr-2" />
              Why Choose Us
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose <span className="text-[#009464]">FINMATE</span>?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A comprehensive platform that combines transaction analysis, risk
              profiling, and investment advisory.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-[#009464]/20 group cursor-pointer"
              >
                <div
                  className={`${feature.bgColor} p-4 rounded-xl w-fit mb-4 transition-transform group-hover:scale-110 duration-300`}
                >
                  <div className={feature.iconColor}>{feature.icon}</div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-[#009464] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left - Illustration */}
            <div className="relative">
              <div className="bg-gradient-to-br from-[#009464] to-[#006B4D] rounded-3xl p-12 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-white/5 backdrop-blur-sm"></div>
                <BarChart3 className="h-64 w-64 mx-auto text-white/20 relative z-10" />
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <div className="text-center text-white">
                    <div className="text-7xl font-bold mb-3">100%</div>
                    <div className="text-2xl font-semibold">Secure & Reliable</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Benefits */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Everything You Need to Manage Your Finances
              </h2>
              <p className="text-muted-foreground mb-8 text-lg">
                FINMATE provides all the tools you need to take control of your
                financial future.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="mt-1 flex-shrink-0 bg-[#009464]/10 rounded-full p-1">
                      <CheckCircle2 className="h-6 w-6 text-[#009464]" />
                    </div>
                    <p className="text-foreground font-medium text-lg">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#009464]/10 via-[#00B894]/10 to-[#006B4D]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-card rounded-3xl shadow-2xl p-12 border-2 border-[#009464]/20">
            <div className="bg-[#009464]/10 rounded-full p-4 w-20 h-20 mx-auto mb-6 flex items-center justify-center">
              <TrendingUp className="h-10 w-10 text-[#009464]" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ready to Take Control of Your Finances?
            </h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Join thousands of users who trust FINMATE for their financial
              planning and investment decisions. Start your journey today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <Button
                  size="lg"
                  className="bg-[#009464] hover:bg-[#007A52] shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 text-lg px-10 py-7 font-bold"
                >
                  Start Your Financial Journey
                  <ArrowRight className="ml-2 h-6 w-6" />
                </Button>
              </Link>
              <Link to="/knowledge">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-[#009464] text-[#009464] hover:bg-[#009464]/10 text-lg px-10 py-7 font-semibold transition-all duration-300 hover:scale-105"
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
