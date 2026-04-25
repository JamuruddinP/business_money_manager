# Design Document

## Overview

This document outlines the technical design for the Household Expense Tracker web application. The design follows a modular approach with clear separation of concerns between data storage (LocalStorage), business logic (JavaScript), and user interface (HTML/CSS).

## System Architecture

### High-Level Architecture

```
+--------------------------------------------------+
|              User Interface Layer                |
|  - HTML Structure (Views & Forms)                |
|  - CSS Styling (Responsive Design)               |
|  - Navigation (Tabs/Buttons)                     |
+--------------------------------------------------+
|              Application Logic Layer             |
|  - Expense Management (CRUD operations)          |
|  - Category Management                           |
|  - Calculations (Totals, Aggregations)           |
|  - Chart Rendering (Chart.js)                    |
+--------------------------------------------------+
|              Data Storage Layer                  |
|  - LocalStorage (Expenses, Categories)           |
|  - Data Models (Expense, Category)               |
|  - Import/Export (JSON, CSV)                     |
+--------------------------------------------------+
```

## Application Structure

### File Structure

```
household-expense-tracker/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Application styles
├── js/
│   ├── app.js          # Main application logic
│   ├── storage.js      # LocalStorage management
│   ├── expenses.js     # Expense CRUD operations
│   ├── categories.js   # Category management
│   ├── charts.js       # Chart rendering
│   └── utils.js        # Utility functions
└── README.md           # User documentation
```

### Data Models

#### Expense Model

```javascript
{
  id: "unique-id",           // UUID
  date: "2025-01-15",        // ISO date string
  category: "Rent",          // Category name
  amount: 1500.00,           // Number (positive)
  description: "Monthly rent", // String
  month: "2025-01"           // YYYY-MM format
}
```

#### Category Model

```javascript
{
  id: "unique-id",           // UUID
  name: "Rent",              // Category name (unique)
  createdAt: "2025-01-01"    // ISO date string
}
```

#### Default Categories

```javascript
["EMI", "Rent", "Electricity", "Water", "Internet"];
```

## User Interface Design

### View Structure

The application will have three main views accessible via tabs:

1. **Monthly View** - Add and view expenses for a specific month
2. **Consolidated View** - View summary and charts across all months
3. **Settings View** - Manage categories and export/import data

### Monthly View Layout

```
+--------------------------------------------------+
| [Monthly View] [Consolidated] [Settings]         |
+--------------------------------------------------+
| Month Selector: [< January 2025 >]               |
+--------------------------------------------------+
| Add Expense Form:                                 |
| Date: [____] Category: [____] Amount: [____]     |
| Description: [________________] [Add Button]      |
+--------------------------------------------------+
| Expense List:                                     |
| +------+----------+--------+----------+--------+  |
| | Date | Category | Amount | Desc     | Action |  |
| +------+----------+--------+----------+--------+  |
| | 1/15 | Rent     | $1500  | Monthly  | [Edit] |  |
| | 1/20 | Electric | $120   | Bill     | [Del]  |  |
| +------+----------+--------+----------+--------+  |
|                                                   |
| Monthly Total: $1,620                             |
+--------------------------------------------------+
```

### Consolidated View Layout

```
+--------------------------------------------------+
| [Monthly View] [Consolidated] [Settings]         |
+--------------------------------------------------+
| Summary Table:                                    |
| +--------+------+------+-------+-------+--------+ |
| | Month  | EMI  | Rent | Elec  | Water | Total  | |
| +--------+------+------+-------+-------+--------+ |
| | Jan 25 | $500 | $1500| $120  | $50   | $2170  | |
| | Feb 25 | $500 | $1500| $130  | $55   | $2185  | |
| +--------+------+------+-------+-------+--------+ |
| Grand Total: $4,355                               |
+--------------------------------------------------+
| Charts:                                           |
| [Monthly Trend Line Chart]                        |
| [Category Breakdown Pie Chart]                    |
+--------------------------------------------------+
```

### Settings View Layout

```
+--------------------------------------------------+
| [Monthly View] [Consolidated] [Settings]         |
+--------------------------------------------------+
| Manage Categories:                                |
| Current Categories: EMI, Rent, Electricity...     |
| Add New Category: [________] [Add]                |
+--------------------------------------------------+
| Data Management:                                  |
| [Export Data (JSON)] [Export Data (CSV)]          |
| [Import Data] [Clear All Data]                    |
+--------------------------------------------------+
```

## Data Flow

### Data Entry Flow

```
User Input → Validation → LocalStorage → UI Update → Chart Refresh
```

1. User enters expense data in the form
2. JavaScript validates the input
3. Data is saved to LocalStorage
4. UI updates to show the new expense
5. Charts refresh automatically

### Category Management Flow

```
User Adds Category → Validation → LocalStorage → Dropdown Update
```

1. User adds new category in Settings
2. JavaScript validates uniqueness
3. Category is saved to LocalStorage
4. Category dropdowns update across all views

## Core Functions

### Storage Module (storage.js)

```javascript
// Save data to LocalStorage
function saveExpenses(expenses) { ... }
function saveCategories(categories) { ... }

// Load data from LocalStorage
function loadExpenses() { ... }
function loadCategories() { ... }

// Export/Import
function exportToJSON() { ... }
function exportToCSV() { ... }
function importFromFile(file) { ... }
```

### Expense Module (expenses.js)

```javascript
// CRUD operations
function addExpense(expense) { ... }
function updateExpense(id, expense) { ... }
function deleteExpense(id) { ... }
function getExpensesByMonth(month) { ... }

// Calculations
function calculateMonthlyTotal(month) { ... }
function calculateCategoryTotal(category, month) { ... }
function calculateGrandTotal() { ... }
```

### Category Module (categories.js)

```javascript
// Category management
function addCategory(name) { ... }
function deleteCategory(id) { ... }
function getCategories() { ... }
function initializeDefaultCategories() { ... }
```

### Chart Module (charts.js)

```javascript
// Chart rendering using Chart.js
function renderMonthlyTrendChart(data) { ... }
function renderCategoryPieChart(data) { ... }
function updateCharts() { ... }
```

## Charts and Visualizations

### Chart Library: Chart.js

We'll use Chart.js (CDN) for rendering charts.

### Chart 1: Monthly Expense Trend (Line Chart)

**Data Source:** Aggregated monthly totals

**Configuration:**

```javascript
{
  type: 'line',
  data: {
    labels: ['Jan 2025', 'Feb 2025', ...],
    datasets: [{
      label: 'Monthly Expenses',
      data: [2170, 2185, ...],
      borderColor: 'rgb(75, 192, 192)',
      tension: 0.1
    }]
  }
}
```

### Chart 2: Category Breakdown (Pie Chart)

**Data Source:** Category totals for current month

**Configuration:**

```javascript
{
  type: 'pie',
  data: {
    labels: ['EMI', 'Rent', 'Electricity', ...],
    datasets: [{
      data: [500, 1500, 120, ...],
      backgroundColor: [
        'rgb(255, 99, 132)',
        'rgb(54, 162, 235)',
        'rgb(255, 205, 86)',
        ...
      ]
    }]
  }
}
```

## Input Validation

### Client-Side Validation Rules

**Date Field:**

- Required
- Must be valid date format
- Cannot be future date

**Category Field:**

- Required
- Must exist in categories list

**Amount Field:**

- Required
- Must be positive number
- Minimum: 0.01
- Maximum: 999999.99

**Description Field:**

- Optional
- Maximum length: 200 characters

## Error Handling

### LocalStorage Errors

- Check if LocalStorage is available
- Handle quota exceeded errors
- Provide fallback messages

### Data Validation Errors

- Display inline error messages
- Highlight invalid fields
- Prevent form submission until valid

### Import Errors

- Validate file format
- Check data structure
- Display detailed error messages

## Performance Considerations

### Optimization Strategies

1. Use event delegation for dynamic elements
2. Debounce search/filter operations
3. Lazy load charts only when Consolidated view is active
4. Cache calculated totals when possible
5. Use efficient array methods (map, filter, reduce)

### LocalStorage Limits

- Maximum size: ~5-10MB (browser dependent)
- Estimated capacity: ~10,000 expense entries
- Monitor storage usage and warn users

## Responsive Design

### Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Mobile Optimizations

- Stack form fields vertically
- Use full-width buttons
- Simplify table layout (card view)
- Touch-friendly tap targets (min 44px)

## Technology Stack

### Frontend

- **HTML5** - Structure and semantics
- **CSS3** - Styling and responsive design
- **Vanilla JavaScript (ES6+)** - Application logic
- **Chart.js** - Data visualization (via CDN)

### Storage

- **LocalStorage API** - Client-side data persistence

### No Build Tools Required

- Pure HTML/CSS/JS (no bundlers, no npm)
- Can be opened directly in browser
- Easy to deploy (static hosting)

## Browser Compatibility

### Minimum Requirements

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

### Required APIs

- LocalStorage
- ES6 features (arrow functions, template literals, destructuring)
- Fetch API (for future enhancements)

## Future Enhancements

### Phase 2 Features

1. Budget planning and alerts
2. Recurring expense templates
3. Multi-currency support
4. Dark mode theme
5. PWA (Progressive Web App) support for offline access
6. Cloud sync with Firebase/Supabase
7. PDF export for reports
8. Search and advanced filtering

## Implementation Checklist

- [ ] Create HTML structure with three views
- [ ] Implement CSS styling (responsive design)
- [ ] Create storage module for LocalStorage
- [ ] Implement expense CRUD operations
- [ ] Implement category management
- [ ] Create monthly view with form and table
- [ ] Create consolidated view with summary table
- [ ] Integrate Chart.js for visualizations
- [ ] Implement export/import functionality
- [ ] Add input validation
- [ ] Test on multiple browsers and devices
- [ ] Create user documentation
