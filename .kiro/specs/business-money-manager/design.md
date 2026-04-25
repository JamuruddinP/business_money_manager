# Design Document

## Overview

Technical design for the **Business Money Manager** — a browser-based financial tracker for small business owners (car workshop). Built with HTML, CSS, and Vanilla JavaScript. Extends the personal money manager pattern to support income tracking, employee payroll, and Profit & Loss (P&L) reporting.

---

## System Architecture

```
+----------------------------------------------------------+
|                  User Interface Layer                    |
|  HTML Structure, CSS Styling, Navigation Tabs            |
|  (Dashboard, Income, Expenses, Employees, P&L, Settings) |
+----------------------------------------------------------+
|                Application Logic Layer                   |
|  Income CRUD | Expense CRUD | Payroll | P&L Engine        |
|  Category Management | Chart Rendering (Chart.js)         |
+----------------------------------------------------------+
|                  Data Storage Layer                      |
|  LocalStorage (Income, Expenses, Employees, Payroll)     |
|  Import/Export (JSON, CSV)                               |
+----------------------------------------------------------+
```

---

## File Structure

```
business-money-manager/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── app.js           # Init & tab navigation
│   ├── storage.js       # LocalStorage read/write
│   ├── income.js        # Income CRUD
│   ├── expenses.js      # Expense CRUD
│   ├── employees.js     # Employee & payroll management
│   ├── pnl.js           # P&L calculation engine
│   ├── categories.js    # Service types & categories
│   ├── charts.js        # Chart.js rendering
│   └── utils.js         # Shared utilities
├── OPEN_APP.bat
├── README.md
└── START_HERE.html
```

---

## Data Models

### Income Entry
```javascript
{
  id: "uuid",
  date: "2026-04-15",
  serviceType: "Car Wash",
  customerName: "Ali Hassan",   // Optional
  amount: 350.00,
  description: "Full car wash", // Optional
  month: "2026-04"
}
```

### Expense Entry
```javascript
{
  id: "uuid",
  date: "2026-04-10",
  category: "Spare Parts",
  vendor: "AutoParts Depot",    // Optional
  amount: 1200.00,
  description: "Engine oil",
  month: "2026-04",
  isPayroll: false              // true if auto-generated from payroll
}
```

### Employee
```javascript
{
  id: "uuid",
  name: "Rashid Khan",
  role: "Service Agent",
  employmentType: "Full-time",  // Full-time | Part-time | Ad-hoc
  baseSalary: 15000.00,
  joinDate: "2025-01-01",
  isActive: true
}
```

### Payroll Entry
```javascript
{
  id: "uuid",
  employeeId: "uuid",
  employeeName: "Rashid Khan",
  month: "2026-04",
  baseSalary: 15000.00,
  adjustedAmount: 15000.00,
  notes: "No deductions"
}
```

### Category / Service Type
```javascript
{
  id: "uuid",
  name: "Car Wash",
  type: "income" | "expense",
  isDefault: true,
  createdAt: "2026-01-01"
}
```

### Defaults

**Income Service Types:**
```javascript
["Car Service", "Car Wash", "Paint Work", "Ad-hoc Work"]
```

**Expense Categories:**
```javascript
["Rent", "Electricity", "Water", "Internet", "Spare Parts",
 "Tools & Equipment", "Salaries", "Marketing", "Miscellaneous"]
```

---

## UI Layout — Navigation Tabs

```
[ Dashboard ] [ Income ] [ Expenses ] [ Employees ] [ P&L Report ] [ Settings ]
```

---

### Dashboard View
```
+----------------------------------------------------------+
| Business Money Manager          Month: [< April 2026 >]  |
+----------------------------------------------------------+
| 💰 Total Income | 💸 Total Expenses | 📈 Net Profit       |
|   ₹ 85,000      |    ₹ 62,000       |   ₹ 23,000 🟢      |
+----------------------------------------------------------+
| [Income vs Expenses Bar Chart]                           |
| [Profit Trend Line Chart — last 6 months]                |
| [Recent Income] [Recent Expenses]                        |
+----------------------------------------------------------+
```

### Income View
```
| Date | Service Type▼ | Customer | Amount | Desc | [Add]  |
| ---- table of entries with Edit/Delete ----             |
| Monthly Income Total: ₹ 85,000                          |
```

### Expenses View
```
| Date | Category▼ | Vendor | Amount | Desc | [Add]        |
| ---- table of entries with Edit/Delete ----             |
| Monthly Expense Total: ₹ 62,000                         |
```

### Employees View
```
| Employee List: Name | Role | Type | Salary | [Edit][Del] |
|----------------------------------------------------------+
| Monthly Payroll — April 2026:                            |
| Employee | Base Salary | Adjusted | Notes | [Save]       |
| Total Payroll: ₹ 35,000  [Commit Payroll to Expenses]   |
```

### P&L Report View
```
| Month    | Income   | Expenses  | Net P&L   | Status      |
| Jan 2026 | ₹80,000  | ₹65,000   | +₹15,000  | 🟢 Profit   |
| Feb 2026 | ₹72,000  | ₹78,000   | −₹6,000   | 🔴 Loss     |
| GRAND    | ₹500,000 | ₹420,000  | +₹80,000  | 🟢 Profit   |
|----------------------------------------------------------+
| [Income Pie] [Expense Pie] [P&L Bar Chart]               |
```

### Settings View
```
| Service Types (Income): Car Service, Car Wash...  [Add]  |
| Expense Categories: Rent, Electricity...          [Add]  |
| Employee Roles: Manager, Service Agent...         [Add]  |
| Data: [Export JSON] [Export CSV] [Import] [Clear All]    |
```

---

## Core Module APIs

### storage.js
```javascript
saveIncome(entries) / loadIncome()
saveExpenses(entries) / loadExpenses()
saveEmployees(list) / loadEmployees()
savePayroll(entries) / loadPayroll()
saveCategories(list) / loadCategories()
exportToJSON() / exportToCSV() / importFromFile(file)
```

### income.js
```javascript
addIncome(entry) / updateIncome(id, entry) / deleteIncome(id)
getIncomeByMonth(month)
calculateMonthlyIncome(month)
calculateIncomeByServiceType(month)
```

### expenses.js
```javascript
addExpense(entry) / updateExpense(id, entry) / deleteExpense(id)
getExpensesByMonth(month)
calculateMonthlyExpenses(month)
calculateExpenseByCategory(month)
```

### employees.js
```javascript
addEmployee(e) / updateEmployee(id, e) / deactivateEmployee(id)
getActiveEmployees()
generatePayrollForMonth(month)
commitPayrollToExpenses(month)    // Auto-creates Salaries expense entry
calculateTotalPayroll(month)
```

### pnl.js
```javascript
// P&L = Income - Expenses (incl. payroll)
calculateMonthlyPnL(month)
calculateCumulativePnL()
getPnLSummaryTable()
getIncomeBreakdown(month)
getExpenseBreakdown(month)
```

### charts.js
```javascript
renderIncomeVsExpensesChart(month)     // Bar chart
renderProfitTrendChart()               // Line chart
renderIncomeByServicePieChart(month)   // Pie
renderExpenseByCategoryPieChart(month) // Pie
renderPnLBarChart()
updateAllCharts()
```

---

## P&L Formula

```
Monthly Income    = SUM(Income_Entries for month)
Monthly Expenses  = SUM(Expense_Entries for month) + Payroll
Monthly P&L       = Monthly Income - Monthly Expenses
Cumulative P&L    = SUM(all Monthly P&L)
Gross Margin %    = (Monthly P&L / Monthly Income) * 100
```

---

## Color System

| Item        | Color                |
|-------------|----------------------|
| Income      | Green `#22c55e`      |
| Expense     | Red `#ef4444`        |
| Profit row  | Green highlight      |
| Loss row    | Red highlight        |
| Header/Nav  | Dark Blue `#1e3a5f`  |
| Background  | Dark `#0f172a`       |

---

## Technology Stack

| Layer    | Technology                        |
|----------|-----------------------------------|
| HTML     | HTML5 semantic                    |
| CSS      | Vanilla CSS3, responsive          |
| JS       | Vanilla JavaScript ES6+           |
| Charts   | Chart.js via CDN                  |
| Storage  | Browser LocalStorage              |

No build tools needed — open directly in browser.

---

## Responsive Breakpoints

| Breakpoint       | Layout                           |
|-----------------|----------------------------------|
| < 768px         | Stacked forms, card-view tables  |
| 768–1024px      | 2-column layout                  |
| > 1024px        | Sidebar + main content           |

---

## Future Enhancements (Phase 2)

1. Invoice / Receipt PDF generation for customers
2. GST / VAT tracking and tax estimation
3. Inventory & spare parts stock management
4. Multi-user roles (Owner + Manager access)
5. Cloud sync via Firebase / Supabase
6. PWA support for offline use on mobile
7. Annual P&L report with year-over-year comparison
8. WhatsApp / SMS notification for pending payments
