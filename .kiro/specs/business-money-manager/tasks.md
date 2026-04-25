# Implementation Tasks

## Task 1: Project Setup & File Structure

- [ ] Create `business-money-manager/` project directory
- [ ] Create `css/` and `js/` subdirectories
- [ ] Create `index.html` with HTML5 boilerplate
- [ ] Create `css/styles.css`
- [ ] Create `js/storage.js`
- [ ] Create `js/income.js`
- [ ] Create `js/expenses.js`
- [ ] Create `js/employees.js`
- [ ] Create `js/pnl.js`
- [ ] Create `js/categories.js`
- [ ] Create `js/charts.js`
- [ ] Create `js/utils.js`
- [ ] Create `js/app.js`
- [ ] Create `README.md`
- [ ] Create `OPEN_APP.bat` (Windows launcher)
- [ ] Create `START_HERE.html` (quick-start landing page)
- [ ] Create `.gitignore`

---

## Task 2: HTML Structure & Navigation

- [ ] Add navigation tabs: Dashboard, Income, Expenses, Employees, P&L Report, Settings
- [ ] Create Dashboard section (summary cards + chart containers)
- [ ] Create Income section (add form + table)
- [ ] Create Expenses section (add form + table)
- [ ] Create Employees section (employee list + monthly payroll table)
- [ ] Create P&L Report section (summary table + charts)
- [ ] Create Settings section (category/service type management + data export/import)
- [ ] Add month selector (previous/next buttons) visible on Income, Expenses, and Dashboard tabs
- [ ] Include Chart.js via CDN
- [ ] Add responsive meta viewport tag

---

## Task 3: CSS Styling & Design System

- [ ] Define CSS variables (colors, spacing, typography)
- [ ] Apply dark theme as default (`#0f172a` background)
- [ ] Style navigation tabs with active state indicator
- [ ] Style summary/KPI cards (Income, Expenses, Net P&L with color coding)
- [ ] Style income form and table (green accent)
- [ ] Style expenses form and table (red accent)
- [ ] Style employees table and payroll table
- [ ] Style P&L summary table (green row = profit, red row = loss)
- [ ] Style settings forms
- [ ] Implement responsive layout (mobile stacked, desktop sidebar)
- [ ] Add hover effects, transitions, and micro-animations
- [ ] Style error/success toast notifications

---

## Task 4: LocalStorage Module (storage.js)

- [ ] Implement `saveIncome(entries)` / `loadIncome()`
- [ ] Implement `saveExpenses(entries)` / `loadExpenses()`
- [ ] Implement `saveEmployees(list)` / `loadEmployees()`
- [ ] Implement `savePayroll(entries)` / `loadPayroll()`
- [ ] Implement `saveCategories(list)` / `loadCategories()`
- [ ] Implement `clearAllData()`
- [ ] Add LocalStorage availability check
- [ ] Add error handling for storage quota exceeded

---

## Task 5: Category & Service Type Management (categories.js)

- [ ] Initialize default income service types: Car Service, Car Wash, Paint Work, Ad-hoc Work
- [ ] Initialize default expense categories: Rent, Electricity, Water, Internet, Spare Parts, Tools & Equipment, Salaries, Marketing, Miscellaneous
- [ ] Initialize default employee roles: Manager, Service Agent, Cleaner, Ad-hoc Worker
- [ ] Implement `addCategory(name, type)` with uniqueness validation
- [ ] Implement `deleteCategory(id)` (block delete of defaults)
- [ ] Implement `getCategories(type)` — filter by "income" or "expense"
- [ ] Implement `renderServiceTypeDropdown()` in Income form
- [ ] Implement `renderExpenseCategoryDropdown()` in Expenses form
- [ ] Render category lists in Settings view with delete buttons

---

## Task 6: Income CRUD (income.js)

- [ ] Implement `addIncome(entry)` with UUID generation
- [ ] Implement `updateIncome(id, entry)`
- [ ] Implement `deleteIncome(id)` with confirmation
- [ ] Implement `getIncomeByMonth(month)` — returns filtered array
- [ ] Implement `calculateMonthlyIncome(month)` — sums amounts
- [ ] Implement `calculateIncomeByServiceType(month)` — for pie chart data
- [ ] Implement `renderIncomeTable(month)` — populates UI table
- [ ] Add inline edit — pre-fill form on Edit button click
- [ ] Display monthly income total below table

---

## Task 7: Expense CRUD (expenses.js)

- [ ] Implement `addExpense(entry)` with UUID generation
- [ ] Implement `updateExpense(id, entry)`
- [ ] Implement `deleteExpense(id)` with confirmation
- [ ] Implement `getExpensesByMonth(month)`
- [ ] Implement `calculateMonthlyExpenses(month)` — includes payroll
- [ ] Implement `calculateExpenseByCategory(month)` — for pie chart
- [ ] Implement `renderExpenseTable(month)`
- [ ] Mark payroll-generated expense rows with a badge `[Payroll]`
- [ ] Display monthly expense total below table

---

## Task 8: Employee & Payroll Management (employees.js)

- [ ] Implement `addEmployee(employee)` form with role dropdown
- [ ] Implement `updateEmployee(id, employee)`
- [ ] Implement `deactivateEmployee(id)` (soft delete)
- [ ] Implement `getActiveEmployees()`
- [ ] Implement `renderEmployeeList()` — display all employees with edit/deactivate
- [ ] Implement `generatePayrollForMonth(month)` — creates payroll entries from active employees
- [ ] Render editable payroll table showing base salary + adjustable amount + notes
- [ ] Implement `calculateTotalPayroll(month)`
- [ ] Implement `commitPayrollToExpenses(month)` — creates a "Salaries" expense entry, marks `isPayroll: true`
- [ ] Prevent double-commit: warn if payroll already committed for that month
- [ ] Display total payroll cost prominently

---

## Task 9: P&L Calculation Engine (pnl.js)

- [ ] Implement `calculateMonthlyPnL(month)` → `{ income, expenses, netPnL, marginPercent }`
- [ ] Implement `calculateCumulativePnL()` → array of monthly P&L objects
- [ ] Implement `getPnLSummaryTable()` → formatted data for P&L Report view
- [ ] Implement `getIncomeBreakdown(month)` → service type totals
- [ ] Implement `getExpenseBreakdown(month)` → category totals
- [ ] Recalculate P&L on every income/expense change and refresh UI

---

## Task 10: Dashboard View

- [ ] Implement KPI summary cards (Total Income, Total Expenses, Net P&L) for current month
- [ ] Color-code Net P&L card: green if profit, red if loss
- [ ] Show recent 5 income entries
- [ ] Show recent 5 expense entries
- [ ] Integrate Income vs Expenses bar chart for current month
- [ ] Integrate Profit Trend line chart (last 6 months)
- [ ] Auto-refresh dashboard on tab switch

---

## Task 11: P&L Report View

- [ ] Render P&L summary table with all months (chronological order)
- [ ] Highlight profit rows in green, loss rows in red
- [ ] Show Grand Total row at the bottom
- [ ] Add period filter: current month / last 3 months / last 6 months / all time
- [ ] Render Income by Service Type pie chart
- [ ] Render Expenses by Category pie chart
- [ ] Render Net P&L bar chart (all months)

---

## Task 12: Chart Integration (charts.js)

- [ ] Initialize Chart.js
- [ ] Implement `renderIncomeVsExpensesChart(month)` — grouped bar chart
- [ ] Implement `renderProfitTrendChart()` — line chart over last 6 months
- [ ] Implement `renderIncomeByServicePieChart(month)`
- [ ] Implement `renderExpenseByCategoryPieChart(month)`
- [ ] Implement `renderPnLBarChart()` — monthly P&L values
- [ ] Implement `updateAllCharts()` — called after any data change
- [ ] Handle empty data gracefully (display "No data yet" message)
- [ ] Make all charts responsive

---

## Task 13: Export & Import (storage.js)

- [ ] Implement `exportToJSON()` — download all data as `.json`
- [ ] Implement `exportToCSV()` — download income + expenses as `.csv`
- [ ] Implement `importFromFile(file)` — parse JSON, validate structure
- [ ] Merge imported data (avoid duplicates by ID)
- [ ] Show success/error toast on import completion

---

## Task 14: App Initialization (app.js)

- [ ] Initialize app on `DOMContentLoaded`
- [ ] Load all data from LocalStorage
- [ ] Initialize default categories/service types if first run
- [ ] Set current month to today's month
- [ ] Render Dashboard tab by default
- [ ] Set up tab navigation event listeners (show/hide sections)
- [ ] Set up global event listeners (forms, buttons)

---

## Task 15: Input Validation & Error Handling

- [ ] Validate Date: required, valid date, no future dates
- [ ] Validate Amount: required, positive number, min 0.01
- [ ] Validate Category / Service Type: required, must exist in list
- [ ] Validate Employee Name: required, non-empty
- [ ] Display inline field errors with red highlights
- [ ] Show toast notifications for success/error actions
- [ ] Handle LocalStorage errors gracefully

---

## Task 16: Utility Functions (utils.js)

- [ ] `generateUUID()` — unique ID per entry
- [ ] `formatCurrency(amount)` — e.g., `₹ 15,000.00`
- [ ] `formatDate(dateStr)` — e.g., `15 Apr 2026`
- [ ] `getCurrentMonth()` — returns `YYYY-MM`
- [ ] `getMonthName(monthStr)` — `"2026-04"` → `"April 2026"`
- [ ] `sortByDate(entries)` — sort array by date descending
- [ ] `debounce(fn, delay)` — for search/filter performance

---

## Task 17: Testing with Sample Data

- [ ] Seed income entries across 3+ months (all 4 service types)
- [ ] Seed expense entries across 3+ months (all categories)
- [ ] Add 4 sample employees (Manager, 2 Service Agents, 1 Cleaner)
- [ ] Generate and commit payroll for 2 months
- [ ] Verify P&L calculates correctly (Income - Expenses = Net P&L)
- [ ] Verify charts render correctly with seeded data
- [ ] Test add/edit/delete for income, expenses, employees
- [ ] Test export to JSON and CSV
- [ ] Test import from exported file
- [ ] Test category and service type add/delete in Settings

---

## Task 18: Mobile Responsiveness Testing

- [ ] Test Dashboard on mobile (< 768px) — cards stack vertically
- [ ] Test Income/Expense forms on mobile
- [ ] Test tables on mobile (card layout or horizontal scroll)
- [ ] Verify all tap targets are min 44px
- [ ] Test charts on mobile viewport
- [ ] Verify no unintended horizontal scroll

---

## Task 19: Git & GitHub Setup

- [ ] Confirm `.gitignore` is correctly set up
- [ ] Make initial commit: "Initial commit: Business Money Manager web application"
- [ ] Create new GitHub repository: `business_money_manager`
- [ ] Add remote origin
- [ ] Push `main` branch to GitHub
- [ ] Verify repo is visible at `https://github.com/JamuruddinP/business_money_manager`

---

## Task 20: Documentation & Final Review

- [ ] Write `README.md` with project overview, features, and usage instructions
- [ ] Document how to record income, expenses, and payroll
- [ ] Document how to read P&L reports
- [ ] Document export/import functionality
- [ ] Add inline code comments to all JS modules
- [ ] Review all requirements against final implementation
- [ ] Performance test with 500+ entries
