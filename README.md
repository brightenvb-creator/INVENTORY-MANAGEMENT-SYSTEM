# 📦 Inventory Management System

A modern, full-featured web-based inventory management system built with React, TypeScript, and Tailwind CSS. This application helps businesses efficiently track products, manage suppliers, monitor stock levels, and generate comprehensive reports.

![React](https://img.shields.io/badge/React-18.3.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.1-blue)
![Vite](https://img.shields.io/badge/Vite-5.4.2-purple)

## ✨ Features

### 🏠 Dashboard
- **Real-time Overview**: Key metrics and statistics at a glance
- **Stock Alerts Widget**: Critical items requiring immediate attention
- **Top Categories**: Performance analysis by product category
- **Recent Activity**: Latest inventory updates and changes

### 📦 Product Management
- **Complete Product Catalog**: Track SKU, descriptions, categories, and pricing
- **Stock Level Monitoring**: Set min/max thresholds with automatic alerts
- **Supplier Association**: Link products to their suppliers
- **Advanced Search & Filter**: Find products quickly by name, SKU, or category
- **CRUD Operations**: Add, edit, and delete products seamlessly

### 🏢 Supplier Management
- **Comprehensive Supplier Database**: Contact info, payment terms, order history
- **Product Count Tracking**: Monitor how many products each supplier provides
- **Status Management**: Active/inactive supplier status control
- **Search & Filter**: Quick supplier lookup capabilities

### ⚠️ Smart Stock Alerts
- **Automatic Detection**: Real-time low stock identification
- **Priority System**: Critical, high, medium, and low priority alerts
- **Reorder Suggestions**: Intelligent quantity recommendations
- **One-Click Reorder**: Quick stock replenishment functionality

### 📊 Advanced Reporting
- **Inventory Overview**: Total products, value, and category breakdowns
- **Suppliers Report**: Performance metrics and supplier statistics
- **Low Stock Report**: Items requiring immediate reorder
- **Financial Summary**: Value analysis and trend insights
- **Export Capabilities**: CSV and PDF export options

### 🔐 Authentication System
- **User Management**: Login/signup functionality
- **Role-Based Access**: Admin, manager, and staff roles
- **Session Persistence**: Secure login state management
- **Mock Authentication**: Ready for backend integration

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/brightenvb-creator/INVENTORY-MANAGEMENT-SYSTEM.git
   cd INVENTORY-MANAGEMENT-SYSTEM
   ```

2. **Navigate to project directory**
   ```bash
   cd project
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173/`

### Login Credentials
- **Admin**: `admin@inventory.com` / `password`
- **Manager**: `manager@inventory.com` / `password`

## 🛠️ Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS for responsive design
- **Routing**: React Router for navigation
- **Icons**: Lucide React icon library
- **Build Tool**: Vite for fast development
- **Data Storage**: LocalStorage (mock persistence)
- **Export**: jsPDF and CSV export functionality

## 📁 Project Structure

```
project/
├── src/
│   ├── components/
│   │   ├── alerts/          # Stock alerts components
│   │   ├── auth/            # Authentication components
│   │   ├── common/          # Shared UI components
│   │   ├── dashboard/       # Dashboard components
│   │   ├── products/        # Product management
│   │   ├── reports/         # Reporting components
│   │   └── suppliers/       # Supplier management
│   ├── data/
│   │   └── mockData.ts      # Sample data
│   ├── hooks/
│   │   ├── useAuth.ts       # Authentication logic
│   │   └── useInventory.ts  # Inventory management logic
│   ├── types/
│   │   └── index.ts         # TypeScript interfaces
│   └── utils/
│       ├── exports.ts       # Export functionality
│       └── storage.ts       # LocalStorage utilities
├── package.json
└── README.md
```

## 🎯 Key Features in Detail

### Product Management
- **SKU Tracking**: Unique product identification
- **Category Organization**: Electronics, Furniture, Safety, etc.
- **Pricing Management**: Unit prices and total value calculation
- **Stock Thresholds**: Min/max stock level configuration
- **Supplier Linking**: Direct supplier association

### Supplier Management
- **Contact Information**: Complete supplier details
- **Payment Terms**: Net 15, 30, 45 day terms
- **Order History**: Last order date tracking
- **Product Count**: Number of products per supplier
- **Status Control**: Active/inactive supplier management

### Stock Alerts System
- **Priority Levels**:
  - 🔴 **Critical**: Out of stock (0 items)
  - 🟠 **High**: Below 30% of minimum stock
  - 🟡 **Medium**: Below 70% of minimum stock
  - 🔵 **Low**: Below minimum stock threshold
- **Smart Suggestions**: Automatic reorder quantity calculation
- **One-Click Actions**: Quick reorder functionality

### Reporting & Analytics
- **Inventory Value**: Total monetary value of all products
- **Category Analysis**: Performance by product category
- **Supplier Performance**: Top suppliers by value and product count
- **Low Stock Analysis**: Items requiring immediate attention
- **Export Options**: CSV and PDF report generation

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📊 Sample Data

The application comes pre-loaded with sample data:

- **6 Sample Products**: Electronics, furniture, and safety equipment
- **3 Sample Suppliers**: TechSupply Corp, Office Solutions Ltd, Industrial Parts Inc
- **Various Stock Levels**: Demonstrates the alert system functionality

## 🚀 Deployment

The application is ready for deployment to platforms like:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Build the project:
```bash
npm run build
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Bright Envb**
- GitHub: [@brightenvb-creator](https://github.com/brightenvb-creator)

## 🙏 Acknowledgments

- Built with React and TypeScript
- Styled with Tailwind CSS
- Icons provided by Lucide React
- Export functionality by jsPDF

---

⭐ **Star this repository if you found it helpful!**
