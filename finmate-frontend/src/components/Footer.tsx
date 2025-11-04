import { TrendingUp } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <div className="bg-gradient-primary p-2 rounded-lg">
              <TrendingUp className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              FINMATE
            </span>
          </div>
          <div className="text-sm text-muted-foreground text-center md:text-right">
            <p>© 2025 FINMATE. Smart Investment Advisory Platform.</p>
            <p className="mt-1">Your trusted partner in financial planning.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
