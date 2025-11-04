// Mock data for the application
// TODO: Replace with actual backend API calls

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  monthlyIncome: number;
}

export const mockUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  monthlyIncome: 75000,
};

export const mockTransactions: Transaction[] = [
  { id: '1', date: '2025-10-01', description: 'Electricity Bill', amount: 2500, category: 'Mandatory/Utility' },
  { id: '2', date: '2025-10-02', description: 'Grocery Shopping', amount: 4500, category: 'Non-Mandatory (Food/Grocery/Households)' },
  { id: '3', date: '2025-10-03', description: 'Restaurant Dinner', amount: 3200, category: 'Luxury/Discretionary' },
  { id: '4', date: '2025-10-05', description: 'Mutual Fund SIP', amount: 10000, category: 'Investment/Savings' },
  { id: '5', date: '2025-10-07', description: 'Internet Bill', amount: 1200, category: 'Mandatory/Utility' },
  { id: '6', date: '2025-10-10', description: 'Movie Tickets', amount: 800, category: 'Luxury/Discretionary' },
  { id: '7', date: '2025-10-12', description: 'Flight Booking', amount: 8500, category: 'Travel' },
  { id: '8', date: '2025-10-15', description: 'Grocery Store', amount: 3800, category: 'Non-Mandatory (Food/Grocery/Households)' },
  { id: '9', date: '2025-10-18', description: 'Refund - Online Order', amount: -1200, category: 'Adjustment (Refunds/Reversals)' },
  { id: '10', date: '2025-10-20', description: 'Gas Bill', amount: 800, category: 'Mandatory/Utility' },
];

export const categories = [
  'Mandatory/Utility',
  'Non-Mandatory (Food/Grocery/Households)',
  'Luxury/Discretionary',
  'Investment/Savings',
  'Travel',
  'Adjustment (Refunds/Reversals)',
];

export const investmentProducts = [
  {
    id: 'fd',
    name: 'Fixed Deposit',
    risk: 'Low',
    returns: '5-7%',
    description: 'Safe and guaranteed returns with fixed tenure and interest rate.',
    icon: '🏦',
  },
  {
    id: 'rd',
    name: 'Recurring Deposit',
    risk: 'Low',
    returns: '5-6.5%',
    description: 'Regular monthly savings with guaranteed returns.',
    icon: '📅',
  },
  {
    id: 'equity',
    name: 'Equity SIP',
    risk: 'High',
    returns: '12-15%',
    description: 'Long-term wealth creation through stock market investments.',
    icon: '📈',
  },
  {
    id: 'debt',
    name: 'Debt Funds',
    risk: 'Medium',
    returns: '7-9%',
    description: 'Invest in fixed-income securities with moderate risk.',
    icon: '💼',
  },
  {
    id: 'gold',
    name: 'Gold',
    risk: 'Medium',
    returns: '8-10%',
    description: 'Hedge against inflation with precious metal investments.',
    icon: '🪙',
  },
  {
    id: 'crypto',
    name: 'Cryptocurrency',
    risk: 'Very High',
    returns: '15-30%',
    description: 'High-risk, high-reward digital asset investments.',
    icon: '₿',
  },
];

export const riskProfiles = {
  conservative: {
    name: 'Conservative',
    description: 'Low risk tolerance, focus on capital preservation',
    allocation: { low: 70, medium: 25, high: 5 },
  },
  moderate: {
    name: 'Moderate',
    description: 'Balanced approach with moderate risk',
    allocation: { low: 40, medium: 40, high: 20 },
  },
  aggressive: {
    name: 'Aggressive',
    description: 'High risk tolerance, focus on maximum growth',
    allocation: { low: 20, medium: 30, high: 50 },
  },
};
