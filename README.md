<div align="center">

# 💰 FINMATE - Smart Investment Advisory

### Your Personal Finance Companion for Smarter Savings & Investments

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-v18+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18.x-blue.svg)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6.x-green.svg)](https://www.mongodb.com/)

[Features](#features) • [Demo](#demo) • [Installation](#installation) • [Tech Stack](#tech-stack) • [Documentation](#documentation)

</div>


## 🎯 About The Project

**FINMATE** is an intelligent web application designed to democratize financial planning and investment advisory for individuals who cannot afford professional financial advisors. The platform automatically analyzes bank statements, categorizes transactions, identifies savings opportunities, and provides personalized investment recommendations based on individual risk profiles.

### Problem Statement

Most individuals struggle to understand their spending patterns and saving potential. Bank statements contain valuable information but remain unstructured and difficult to interpret. FINMATE solves this by:

- 🏦 Automatically categorizing transactions from bank statements
- 💡 Identifying avoidable expenses and potential savings
- 📊 Providing personalized investment portfolios based on risk appetite
- 📈 Projecting 12-month returns with clear risk-reward analysis
- 🎓 Educating users about investment products

---

## ✨ Features

### Core Features

- **🔐 User Authentication**
  - Secure login/signup with password hashing
  - Multi-user support with individual profiles

- **📄 Transaction Analysis**
  - CSV/XLSX file upload support
  - AI-powered transaction categorization into 6 categories:
    - Mandatory/Utility
    - Non-mandatory (Food/Grocery/Households)
    - Luxury/Discretionary
    - Investment/Savings
    - Travel
    - Adjustment (refunds/reversals)

- **💰 Surplus Calculation**
  - Interactive sliders to adjust expense trims
  - Real-time monthly surplus calculation
  - Visual spending breakdown

- **🎯 Risk Profiling**
  - Comprehensive risk assessment form
  - Automatic classification: Conservative, Moderate, or Aggressive
  - Factors considered: Age, Income, EMI burden, Dependents, Job type

- **📊 Portfolio Recommendations**
  - Personalized investment allocation across:
    - FD/RD (Fixed/Recurring Deposits)
    - Debt Funds
    - Index Funds
    - Equity SIP
    - Smallcases
    - Crypto
  - Risk-return clarity matrix
  - 12-month return projections

- **📚 Investment Knowledge Center**
  - Educational content on investment products
  - Benefits and risks explained in simple terms
  - Interactive learning modules

- **📈 Interactive Dashboard**
  - Pie charts for spending categories
  - Line charts for savings trends
  - Donut charts for portfolio allocation
  - Growth projection visualizations

### Advanced Features

- **📄 PDF Report Export** - Download comprehensive advisory reports
- **🏆 Gamification** - Earn badges like "Saver of the Month" and "Disciplined Investor"
- **🤖 Advanced ML Classification** - BERT-based transaction classification for improved accuracy

---

## 🎬 Demo

<!-- Add your demo video or GIF here -->

**Live Demo:** 
<!-- Option 2: Link to video -->
[![Watch the demo](./docs/images/video-thumbnail.png)](https://drive.google.com/file/d/1-Xc4auRmgD2TLW7tVV0dKIoBNk-VPe8-/view?usp=sharing)

---

## 🛠️ Tech Stack

### Frontend
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)

- **React.js vite** - UI library for building interactive interfaces
- **React Router** - Client-side routing
- **Axios** - HTTP client for API requests
- **Chart.js / Recharts** - Data visualization
- **React Hook Form** - Form management
- **Tailwind CSS / Material-UI** - Styling framework

### Backend
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)

- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **bcrypt** - Password hashing
- **jsonwebtoken** - JWT authentication
- **Multer** - File upload handling
- **xlsx / csv-parser** - Spreadsheet parsing

### Database
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)

- **MongoDB 6.x** - NoSQL database
- **Mongoose** - MongoDB object modeling

### AI/ML
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)

- **Sentence-Transformers** - Text embeddings for classification
- **Scikit-learn** - Machine learning models
- **OpenAI API / Langchain** - LLM-based classification (optional)
- **Pandas / NumPy** - Data processing

### DevOps & Tools
- **Git** - Version control
- **Docker** (optional) - Containerization
- **Postman** - API testing

---

UI Screenshots
Home page 
<img width="1854" height="966" alt="image" src="https://github.com/user-attachments/assets/30630655-6cc0-4a03-96f6-18b7ac4d133b" />

<img width="1859" height="968" alt="image" src="https://github.com/user-attachments/assets/3be1186f-bda6-485b-89f7-2660c13b1695" />

User Dashboard
<img width="1854" height="969" alt="image" src="https://github.com/user-attachments/assets/9a9c52e7-39dc-42cf-9960-57908fb014ae" />

Risk Assessment 
<img width="1853" height="970" alt="image" src="https://github.com/user-attachments/assets/133d52b5-35cb-4c4b-b47f-6a8e2eb8cb05" />

<img width="1854" height="973" alt="image" src="https://github.com/user-attachments/assets/6eed55a6-bdb1-457c-93c1-eba9ceb50ffa" />

Model Advisory
<img width="1857" height="971" alt="image" src="https://github.com/user-attachments/assets/a5fd83fa-28aa-4e45-9458-bd73828ccdcd" />

<img width="1855" height="967" alt="image" src="https://github.com/user-attachments/assets/b5e451f9-76a7-40bd-baa7-594c759b2743" />

Knowledge Centre
<img width="1852" height="974" alt="image" src="https://github.com/user-attachments/assets/0049dedd-3c5e-4848-83fc-6346d50a3bf0" />

<img width="1852" height="961" alt="image" src="https://github.com/user-attachments/assets/230e57af-4f3d-4b26-98d6-cc76a06a3f8f" />

User Profile & Update Section
<img width="1847" height="972" alt="image" src="https://github.com/user-attachments/assets/60535c8b-a1d4-4efb-94fc-abe55d71b945" />

Database
<img width="1917" height="1000" alt="image" src="https://github.com/user-attachments/assets/4e5a26e4-238d-4fff-a900-06997fed4aa2" />

<img width="1919" height="1019" alt="image" src="https://github.com/user-attachments/assets/ad8bbf40-8399-4902-bd54-76b9cf9cd2d6" />

<img width="1919" height="1025" alt="image" src="https://github.com/user-attachments/assets/66106d79-a180-4438-8189-325d64b52a7a" />

## 📁 Project Structure

<img width="699" height="652" alt="image" src="https://github.com/user-attachments/assets/d2106832-4faa-4c31-b1f2-68779579886f" />
<img width="670" height="660" alt="image" src="https://github.com/user-attachments/assets/e1951a90-e5cf-45a8-9546-809e7f019e4e" />
<img width="744" height="616" alt="image" src="https://github.com/user-attachments/assets/e600c0c0-7f63-47b5-887e-5972c63ae786" />
<img width="592" height="654" alt="image" src="https://github.com/user-attachments/assets/b90bff5b-4193-40f3-b07d-ad00429cc245" />
<img width="619" height="656" alt="image" src="https://github.com/user-attachments/assets/f5c5ddfb-2645-42bb-a61e-7e79139bc49b" />
<img width="607" height="646" alt="image" src="https://github.com/user-attachments/assets/607a8f17-603e-4674-9269-2063f85b3c19" />
<img width="597" height="637" alt="image" src="https://github.com/user-attachments/assets/99772cdd-289c-43d1-b701-bb50b22deb64" />
<img width="622" height="665" alt="image" src="https://github.com/user-attachments/assets/74895f8e-fae9-4571-967c-8d7052be4eac" />
<img width="675" height="384" alt="image" src="https://github.com/user-attachments/assets/30cc3ae3-3562-48ff-b213-d454ca545259" />

## 🎯 Conclusion

**FINMATE** democratizes financial planning by making professional-grade investment advisory accessible to everyone. With AI-powered transaction analysis, personalized risk profiling, and tailored portfolio recommendations, users can take control of their finances and make informed investment decisions. Whether you're starting your financial journey or optimizing your savings, FINMATE provides the clarity and guidance needed to achieve your financial goals.
