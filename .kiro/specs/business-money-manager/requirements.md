# Requirements Document

## Introduction

This feature implements a **Business Money Manager** — a web application built with HTML, CSS, and JavaScript tailored for small business owners (e.g., a car workshop offering services such as car service, car wash, paint work, and ad-hoc jobs). The system enables tracking of all income streams, operational expenses, employee payroll, and monthly profit/loss. Data is stored locally in the browser using LocalStorage. The system is extensible so new service types, expense categories, and employee roles can be added without structural changes.

## Glossary

- **Business_Money_Manager**: The web application managing all financial data for the workshop
- **Income_Entry**: A single record of money received (e.g., a car service job completed)
- **Expense_Entry**: A single record of money spent (e.g., spare parts, rent, utilities)
- **Service_Type**: Classification of income (e.g., Car Service, Car Wash, Paint Work, Ad-hoc)
- **Expense_Category**: Classification of expenses (e.g., Rent, Salaries, Spare Parts, Utilities)
- **Employee**: A staff member with a role and salary/wage information
- **Employee_Role**: Classification of staff (e.g., Service Agent, Manager, Cleaner, Ad-hoc Worker)
- **Payroll_Entry**: A monthly record of wages paid to an employee
- **Month_View**: A view displaying income and expenses for a specific month
- **Consolidated_View**: A summary view aggregating all months' data
- **P&L_Statement**: Profit and Loss statement — Total Income minus Total Expenses for a period
- **LocalStorage**: Browser-based storage for persisting all data locally

---

## Requirements

### Requirement 1: Monthly Income Tracking

**User Story:** As a workshop owner, I want to record all income earned each month per service type, so that I can understand which services are generating the most revenue.

#### Acceptance Criteria

1. THE Business_Money_Manager SHALL provide a Month_View for recording income entries
2. Each Income_Entry SHALL capture: Date, Service_Type, Customer Name (optional), Amount, and Description
3. WHEN a new income entry is added, THE System SHALL update the monthly income total immediately
4. THE System SHALL support predefined Service_Types: Car Service, Car Wash, Paint Work, Ad-hoc Work
5. WHILE viewing a Month_View, THE User SHALL be able to add, edit, and delete Income_Entries
6. WHERE a month has no income, THE Month_View SHALL display zero for income total

---

### Requirement 2: Monthly Expense Tracking

**User Story:** As a workshop owner, I want to track all business expenses monthly, so that I can control costs and understand where money is going.

#### Acceptance Criteria

1. THE Business_Money_Manager SHALL provide a form to record Expense_Entries per month
2. Each Expense_Entry SHALL capture: Date, Expense_Category, Amount, Vendor/Supplier (optional), and Description
3. THE System SHALL support predefined Expense_Categories: Rent, Electricity, Water, Internet, Spare Parts, Tools & Equipment, Marketing, Miscellaneous
4. WHEN an Expense_Entry is created, THE System SHALL validate that Category, Date, and Amount are provided
5. THE System SHALL allow users to add custom Expense_Categories through the Settings view
6. WHERE an expense has no description, THE System SHALL accept it with a default value of "No description"

---

### Requirement 3: Employee & Payroll Management

**User Story:** As a workshop owner, I want to manage my employees and track their monthly wages, so that I can account for payroll as a business expense and monitor staffing costs.

#### Acceptance Criteria

1. THE System SHALL allow the owner to add, edit, and deactivate employees
2. Each Employee record SHALL include: Name, Role, Employment Type (Full-time / Part-time / Ad-hoc), Base Salary/Daily Rate, and Join Date
3. THE System SHALL support predefined Employee_Roles: Manager, Service Agent, Cleaner, Ad-hoc Worker
4. WHEN a new month begins, THE System SHALL generate Payroll_Entries for all active employees based on their base salary
5. THE User SHALL be able to adjust individual payroll amounts (e.g., for ad-hoc workers or deductions)
6. WHEN a Payroll_Entry is saved, THE System SHALL automatically add the total payroll as an Expense_Entry under the "Salaries" category for that month
7. THE System SHALL display the total payroll cost per month in both the Payroll view and the Consolidated view

---

### Requirement 4: Profit & Loss (P&L) Statement

**User Story:** As a workshop owner, I want to see my monthly and cumulative profit or loss, so that I can assess the financial health of my business and make informed decisions.

#### Acceptance Criteria

1. THE System SHALL calculate monthly P&L as: **Profit/Loss = Total Income − Total Expenses (including Payroll)**
2. THE Consolidated_View SHALL display a P&L summary table showing: Month, Total Income, Total Expenses, Net Profit/Loss for each month
3. WHEN a month results in a loss, THE System SHALL highlight that row in red; WHEN a profit, in green
4. THE System SHALL display the cumulative P&L across all recorded months (Grand Totals row)
5. THE System SHALL support a dedicated P&L Statement view showing the breakdown by income category and expense category for a selected month
6. WHEN income or expenses are added or updated, THE P&L figures SHALL recalculate automatically in real-time

---

### Requirement 5: Visual Charts & Reports

**User Story:** As a workshop owner, I want to see my financials in charts and graphs, so that I can quickly understand trends without manually reading all numbers.

#### Acceptance Criteria

1. THE Consolidated_View SHALL include a line/bar chart showing monthly income vs. expenses trend over time
2. THE Consolidated_View SHALL include a pie chart showing income breakdown by Service_Type for the selected month
3. THE Consolidated_View SHALL include a pie chart showing expense breakdown by Expense_Category for the selected month
4. THE System SHALL include a bar chart showing net Profit/Loss per month
5. WHEN data changes, ALL charts SHALL update automatically without page reload
6. WHERE a category or service type has zero value, THE Chart SHALL exclude it or display zero

---

### Requirement 6: Extensible Category & Service Management

**User Story:** As a workshop owner, I want to add new service types and expense categories over time, so that I can adapt the tracker to my business as it grows.

#### Acceptance Criteria

1. THE Settings view SHALL allow adding new Service_Types for income
2. THE Settings view SHALL allow adding new Expense_Categories
3. WHEN a new category or service type is added, THE System SHALL make it immediately available in all forms
4. IF a duplicate name is entered, THE System SHALL display an error and reject it
5. THE System SHALL allow deleting custom categories (not the default ones)

---

### Requirement 7: Data Entry & Validation

**User Story:** As a workshop owner, I want the system to validate all inputs, so that my financial records are accurate and reliable.

#### Acceptance Criteria

1. THE Amount field SHALL accept only positive numeric values (min: 0.01)
2. THE Date field SHALL be required and cannot be a future date
3. IF invalid data is entered, THE System SHALL display inline error messages and block submission
4. WHILE entering income or expense, THE System SHALL provide a dropdown for category/service type selection
5. WHERE a Description is not provided, THE System SHALL accept the entry with a default value

---

### Requirement 8: Data Persistence & Backup

**User Story:** As a workshop owner, I want all my data saved and exportable, so that I never lose financial records.

#### Acceptance Criteria

1. THE System SHALL auto-save all data to LocalStorage after every change
2. WHEN the browser is reopened, ALL data SHALL be restored from LocalStorage
3. THE System SHALL provide export to JSON and CSV format
4. THE System SHALL provide an import feature to restore from a backup file
5. WHERE LocalStorage is full or unavailable, THE System SHALL display a warning

---

### Requirement 9: User Interface & Usability

**User Story:** As a workshop owner, I want a clean and intuitive interface, so that I can track finances efficiently even without accounting knowledge.

#### Acceptance Criteria

1. THE application SHALL use a modern, responsive design that works on desktop and mobile
2. WHEN the application is opened, THE System SHALL display the current month's dashboard by default
3. THE navigation SHALL have clearly labeled tabs: Dashboard, Income, Expenses, Employees, P&L Report, Settings
4. THE System SHALL use color coding to distinguish income (green), expenses (red), and profit/loss
5. ALL interactive elements SHALL have a minimum tap target of 44px for mobile usability

---

### Requirement 10: Performance & Scalability

**User Story:** As a workshop owner, I want the application to remain fast as data grows over the years.

#### Acceptance Criteria

1. THE System SHALL update the UI within 100 milliseconds of a data change
2. THE System SHALL support up to 500 income/expense entries per month without performance degradation
3. THE System SHALL support tracking up to 120 months (10 years) of data
4. THE application SHALL load fully within 2 seconds on a modern browser
