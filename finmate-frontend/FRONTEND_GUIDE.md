# FINMATE - Frontend Documentation

## 🎯 Project Overview
FINMATE is a smart investment advisory platform built with React, Vite, TypeScript, and TailwindCSS. This is the **frontend-only** implementation with mock data and clear integration points for a Java backend.

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/              # Shadcn UI components
│   ├── Navbar.tsx       # Main navigation
│   └── Footer.tsx       # Footer component
├── pages/
│   ├── Home.tsx         # Landing page with hero section
│   ├── Login.tsx        # Login page
│   ├── Signup.tsx       # Registration page
│   ├── Dashboard.tsx    # Main dashboard with charts
│   ├── Transactions.tsx # Transaction management & upload
│   ├── RiskAssessment.tsx # Risk profile form
│   ├── Advisory.tsx     # Investment recommendations
│   ├── Knowledge.tsx    # Investment education center
│   ├── Profile.tsx      # User profile & settings
│   └── NotFound.tsx     # 404 page
├── utils/
│   └── mockData.ts      # Mock data & types
├── App.tsx              # Main app with routing
└── index.css            # Design system & global styles
```

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3b82f6) - Trust & professionalism
- **Secondary**: Green (#10b981) - Growth & money
- **Accent**: Gold (#f59e0b) - Highlights & CTAs

### Gradients
- `gradient-primary`: Blue gradient
- `gradient-secondary`: Green gradient  
- `gradient-hero`: Multi-color hero gradient

All colors use HSL format and are defined in `src/index.css` as CSS variables.

## 🚀 Features Implemented

### 1. Authentication (UI Only)
- **Pages**: `/login`, `/signup`
- **TODO**: Connect to Java backend API endpoints
- Uses React state for form handling
- Toast notifications for feedback

### 2. Transaction Management
- **Page**: `/transactions`
- CSV/XLSX upload UI component
- 6-category categorization display:
  - Mandatory/Utility
  - Non-Mandatory (Food/Grocery/Households)
  - Luxury/Discretionary
  - Investment/Savings
  - Travel
  - Adjustment (Refunds/Reversals)
- **TODO**: Parse uploaded files and send to backend

### 3. Dashboard & Analytics
- **Page**: `/dashboard`
- Interactive charts using Recharts:
  - Pie chart for spending by category
  - Line chart for monthly trends
- Key metrics cards (spending, income, investments)
- **TODO**: Fetch real data from backend API

### 4. Risk Assessment
- **Page**: `/risk-assessment`
- Comprehensive form collecting:
  - Age, Monthly Income, EMI Burden %
  - Number of Dependents
  - Job Type, Growth Preference
- Mock calculation to determine risk profile
- Results: Conservative / Moderate / Aggressive
- **TODO**: Send form data to backend for ML-based calculation

### 5. Investment Advisory
- **Page**: `/advisory`
- Interactive sliders to adjust spending reductions
- Real-time calculation of projected savings
- Allocation pie chart (Low/Medium/High risk)
- Product recommendation table
- 12-month projection chart
- **TODO**: Get personalized recommendations from backend

### 6. Knowledge Center
- **Page**: `/knowledge`
- Educational cards for investment products:
  - Fixed Deposit, Recurring Deposit
  - Equity SIP, Debt Funds
  - Gold, Cryptocurrency
- Detailed modal dialogs with features & suitability
- Investment tips section

### 7. User Profile
- **Page**: `/profile`
- Edit personal information
- View account statistics
- Quick action buttons
- Logout functionality
- **TODO**: Save profile updates to backend

## 🔌 Backend Integration Points

### Authentication
```typescript
// src/pages/Login.tsx (line ~17)
// TODO: Connect to backend API endpoint for authentication
// POST /api/auth/login
// Body: { email, password }

// src/pages/Signup.tsx (line ~22)  
// TODO: Connect to backend API endpoint for user registration
// POST /api/auth/signup
// Body: { name, email, password }
```

### Transactions
```typescript
// src/pages/Transactions.tsx (line ~13)
// TODO: Parse CSV/XLSX file and categorize transactions
// TODO: Send to backend API for processing
// POST /api/transactions/upload
// Body: FormData with file

// TODO: Fetch user transactions from backend
// GET /api/transactions
```

### Risk Assessment
```typescript
// src/pages/RiskAssessment.tsx (line ~22)
// TODO: Send form data to backend API for risk calculation
// POST /api/risk-assessment
// Body: { age, monthlyIncome, emiBurden, dependents, jobType, growthPreference }
// Response: { riskProfile: 'Conservative' | 'Moderate' | 'Aggressive' }
```

### Advisory
```typescript
// src/pages/Advisory.tsx (line ~18)
// TODO: Fetch actual spending data from backend
// GET /api/spending/summary

// TODO: Get personalized investment recommendations
// POST /api/advisory/recommendations
// Body: { riskProfile, investableAmount }
```

### Profile
```typescript
// src/pages/Profile.tsx (line ~14)
// TODO: Send updated profile data to backend API
// PUT /api/user/profile
// Body: { name, email, monthlyIncome }

// TODO: Clear authentication tokens and session
// POST /api/auth/logout
```

## 🛠️ Development

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

## 📊 Mock Data

All mock data is centralized in `src/utils/mockData.ts`:
- `mockUser`: Sample user data
- `mockTransactions`: Sample transaction records
- `categories`: 6 transaction categories
- `investmentProducts`: Product information
- `riskProfiles`: Risk profile definitions

## 🎯 Next Steps for Backend Integration

1. **Set up API client** (e.g., Axios)
2. **Replace mock data** with API calls
3. **Implement authentication** state management
4. **Add error handling** for API failures
5. **Implement file parsing** for CSV/XLSX uploads
6. **Connect ML models** for risk assessment
7. **Integrate database** (SQLite) via Java backend

## 🔐 Security Considerations

- Add CORS configuration on backend
- Implement JWT token management
- Add request/response validation
- Secure file upload endpoints
- Sanitize user inputs

## 📱 Responsive Design

All pages are fully responsive and tested for:
- Mobile (< 768px)
- Tablet (768px - 1024px)
- Desktop (> 1024px)

## 🎨 UI Components

Uses Shadcn UI components:
- Cards, Buttons, Inputs
- Tables, Badges, Dialogs
- Sliders, Select dropdowns
- Toast notifications (Sonner)
- Charts (Recharts)

## 📝 Notes

- No backend logic included (as per requirements)
- All TODO comments mark backend integration points
- Code is modular and production-ready
- TypeScript for type safety
- Clean, maintainable code structure
