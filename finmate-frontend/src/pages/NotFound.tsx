import { useLocation, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Home, Search, ArrowLeft, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      '404 Error: User attempted to access non-existent route:',
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted/30 to-background px-4 py-12">
      <Card className="max-w-2xl w-full p-8 md:p-12 text-center shadow-2xl border-2">
        {/* Animated 404 Icon */}
        <div className="mb-8 relative">
          <div className="text-9xl md:text-[12rem] font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-pulse">
            404
          </div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-20">
            <Search className="h-32 w-32 text-primary animate-bounce" />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Oops! Page Not Found
            </h1>
            <p className="text-lg text-muted-foreground max-w-md mx-auto leading-relaxed">
              The page you're looking for seems to have taken a different investment route. Let's get you back on track!
            </p>
          </div>

          {/* Attempted Route */}
          <div className="bg-muted/50 rounded-lg p-4 border border-border">
            <p className="text-sm text-muted-foreground mb-1">You tried to access:</p>
            <code className="text-primary font-mono text-sm bg-background px-3 py-1 rounded">
              {location.pathname}
            </code>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link to="/">
              <Button size="lg" className="w-full sm:w-auto shadow-lg group">
                <Home className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Go to Home
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button size="lg" variant="outline" className="w-full sm:w-auto group">
                <TrendingUp className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Dashboard
              </Button>
            </Link>
          </div>

          {/* Quick Links */}
          <div className="pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground mb-4">Or explore these pages:</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/transactions">
                <Button variant="ghost" size="sm" className="text-primary hover:text-primary">
                  Transactions
                </Button>
              </Link>
              <Link to="/risk-assessment">
                <Button variant="ghost" size="sm" className="text-primary hover:text-primary">
                  Risk Assessment
                </Button>
              </Link>
              <Link to="/advisory">
                <Button variant="ghost" size="sm" className="text-primary hover:text-primary">
                  Advisory
                </Button>
              </Link>
              <Link to="/knowledge">
                <Button variant="ghost" size="sm" className="text-primary hover:text-primary">
                  Knowledge Center
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-8 pt-6 border-t border-border">
          <Button
            variant="link"
            onClick={() => window.history.back()}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go back to previous page
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default NotFound;
