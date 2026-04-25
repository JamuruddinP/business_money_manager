// ============================================================
// app.js — Application initialization & tab navigation
// Business Money Manager
// ============================================================

let currentMonth = getCurrentMonth();

// -------------------------------------------------------
// Dashboard KPI refresh
// -------------------------------------------------------
function refreshDashboard(month) {
    const pnl = calculateMonthlyPnL(month);

    // KPI cards
    _setText('kpi-income',   formatCurrency(pnl.income));
    _setText('kpi-expenses', formatCurrency(pnl.expenses));
    _setText('kpi-pnl',      (pnl.isProfit ? '+' : '') + formatCurrency(pnl.netPnL));
    _setText('kpi-margin',   pnl.marginPercent + '%');

    const pnlCard = document.getElementById('kpi-pnl-card');
    if (pnlCard) {
        pnlCard.classList.toggle('kpi-profit', pnl.isProfit);
        pnlCard.classList.toggle('kpi-loss',   !pnl.isProfit);
    }

    // Recent entries
    renderRecentIncome(month);
    renderRecentExpenses(month);
}

function _setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
}

function renderRecentIncome(month) {
    const el = document.getElementById('recent-income-list');
    if (!el) return;
    const entries = sortByDate(getIncomeByMonth(month)).slice(0, 5);
    if (entries.length === 0) { el.innerHTML = '<li class="no-data-li">No income this month</li>'; return; }
    el.innerHTML = entries.map(e => `
        <li class="recent-item">
            <span class="recent-label">${e.serviceType}</span>
            <span class="recent-amount income-amount">${formatCurrency(e.amount)}</span>
        </li>
    `).join('');
}

function renderRecentExpenses(month) {
    const el = document.getElementById('recent-expense-list');
    if (!el) return;
    const entries = sortByDate(getExpensesByMonth(month)).slice(0, 5);
    if (entries.length === 0) { el.innerHTML = '<li class="no-data-li">No expenses this month</li>'; return; }
    el.innerHTML = entries.map(e => `
        <li class="recent-item">
            <span class="recent-label">${e.category}</span>
            <span class="recent-amount expense-amount">${formatCurrency(e.amount)}</span>
        </li>
    `).join('');
}

// -------------------------------------------------------
// Month display update
// -------------------------------------------------------
function updateMonthDisplay(month) {
    const el = document.getElementById('current-month-display');
    if (el) { el.textContent = getMonthName(month); el.dataset.month = month; }
    const pm = document.getElementById('payroll-month-display');
    if (pm) { pm.textContent = getMonthName(month); pm.dataset.month = month; }
}

// -------------------------------------------------------
// Tab switching
// -------------------------------------------------------
function switchTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(sec => sec.classList.remove('active'));

    const btn = document.querySelector(`.tab-btn[data-tab="${tabName}"]`);
    const sec = document.getElementById(`${tabName}-view`);
    if (btn) btn.classList.add('active');
    if (sec) sec.classList.add('active');

    // Refresh content on tab switch
    if (tabName === 'dashboard') {
        refreshDashboard(currentMonth);
        renderIncomeVsExpensesChart(currentMonth);
        renderProfitTrendChart();
    } else if (tabName === 'income') {
        renderIncomeTable(currentMonth);
    } else if (tabName === 'expenses') {
        renderExpenseTable(currentMonth);
    } else if (tabName === 'employees') {
        renderEmployeeList();
        renderPayrollTable(currentMonth);
    } else if (tabName === 'pnl') {
        renderPnLReport();
        renderIncomeByServicePieChart(currentMonth);
        renderExpenseByCategoryPieChart(currentMonth);
        renderPnLBarChart();
    } else if (tabName === 'settings') {
        renderAllCategorySettings();
    }
}

// -------------------------------------------------------
// Income Form
// -------------------------------------------------------
function setupIncomeForm() {
    const form = document.getElementById('income-form');
    if (!form) return;

    form.addEventListener('submit', e => {
        e.preventDefault();
        if (!validateIncomeForm()) return;

        const id     = document.getElementById('income-id').value;
        const entry  = {
            date:         document.getElementById('income-date').value,
            serviceType:  document.getElementById('income-service-type').value,
            customerName: document.getElementById('income-customer').value.trim(),
            amount:       parseFloat(document.getElementById('income-amount').value),
            description:  document.getElementById('income-description').value.trim() || 'No description',
            month:        currentMonth,
        };

        if (id) {
            updateIncome(id, entry);
            showToast('Income updated!');
        } else {
            addIncome(entry);
            showToast('Income added!');
        }

        resetIncomeForm();
        renderIncomeTable(currentMonth);
        refreshDashboard(currentMonth);
        updateAllCharts(currentMonth);
    });

    document.getElementById('income-cancel-btn')?.addEventListener('click', resetIncomeForm);
}

function resetIncomeForm() {
    document.getElementById('income-form').reset();
    document.getElementById('income-id').value = '';
    document.getElementById('income-submit-btn').textContent = 'Add Income';
    document.getElementById('income-cancel-btn').style.display = 'none';
    document.querySelectorAll('#income-form .error-message').forEach(el => el.textContent = '');
}

function validateIncomeForm() {
    let valid = true;
    const date   = document.getElementById('income-date').value;
    const type   = document.getElementById('income-service-type').value;
    const amount = document.getElementById('income-amount').value;

    _setError('income-date-error',   !date   ? 'Date is required.' : '');
    _setError('income-type-error',   !type   ? 'Service type is required.' : '');
    _setError('income-amount-error', !amount || parseFloat(amount) <= 0 ? 'Enter a valid amount.' : '');

    if (!date || !type || !amount || parseFloat(amount) <= 0) valid = false;
    return valid;
}

// -------------------------------------------------------
// Expense Form
// -------------------------------------------------------
function setupExpenseForm() {
    const form = document.getElementById('expense-form');
    if (!form) return;

    form.addEventListener('submit', e => {
        e.preventDefault();
        if (!validateExpenseForm()) return;

        const id    = document.getElementById('expense-id').value;
        const entry = {
            date:        document.getElementById('expense-date').value,
            category:    document.getElementById('expense-category').value,
            vendor:      document.getElementById('expense-vendor').value.trim(),
            amount:      parseFloat(document.getElementById('expense-amount').value),
            description: document.getElementById('expense-description').value.trim() || 'No description',
            month:       currentMonth,
            isPayroll:   false,
        };

        if (id) {
            updateExpense(id, entry);
            showToast('Expense updated!');
        } else {
            addExpense(entry);
            showToast('Expense added!');
        }

        resetExpenseForm();
        renderExpenseTable(currentMonth);
        refreshDashboard(currentMonth);
        updateAllCharts(currentMonth);
    });

    document.getElementById('expense-cancel-btn')?.addEventListener('click', resetExpenseForm);
}

function resetExpenseForm() {
    document.getElementById('expense-form').reset();
    document.getElementById('expense-id').value = '';
    document.getElementById('expense-submit-btn').textContent = 'Add Expense';
    document.getElementById('expense-cancel-btn').style.display = 'none';
    document.querySelectorAll('#expense-form .error-message').forEach(el => el.textContent = '');
}

function validateExpenseForm() {
    let valid = true;
    const date     = document.getElementById('expense-date').value;
    const category = document.getElementById('expense-category').value;
    const amount   = document.getElementById('expense-amount').value;

    _setError('expense-date-error',     !date     ? 'Date is required.' : '');
    _setError('expense-cat-error',      !category ? 'Category is required.' : '');
    _setError('expense-amount-error',   !amount || parseFloat(amount) <= 0 ? 'Enter a valid amount.' : '');

    if (!date || !category || !amount || parseFloat(amount) <= 0) valid = false;
    return valid;
}

// -------------------------------------------------------
// Employee Form
// -------------------------------------------------------
function setupEmployeeForm() {
    const form = document.getElementById('employee-form');
    if (!form) return;

    form.addEventListener('submit', e => {
        e.preventDefault();
        if (!validateEmployeeForm()) return;

        const id  = document.getElementById('employee-id').value;
        const emp = {
            name:           document.getElementById('employee-name').value.trim(),
            role:           document.getElementById('employee-role').value,
            employmentType: document.getElementById('employee-type').value,
            baseSalary:     parseFloat(document.getElementById('employee-salary').value),
            joinDate:       document.getElementById('employee-join-date').value,
        };

        if (id) {
            updateEmployee(id, emp);
            showToast('Employee updated!');
        } else {
            addEmployee(emp);
            showToast('Employee added!');
        }

        resetEmployeeForm();
        renderEmployeeList();
        renderPayrollTable(currentMonth);
    });

    document.getElementById('employee-cancel-btn')?.addEventListener('click', resetEmployeeForm);
}

function resetEmployeeForm() {
    document.getElementById('employee-form').reset();
    document.getElementById('employee-id').value = '';
    document.getElementById('employee-submit-btn').textContent = 'Add Employee';
    document.getElementById('employee-cancel-btn').style.display = 'none';
}

function validateEmployeeForm() {
    const name   = document.getElementById('employee-name').value.trim();
    const role   = document.getElementById('employee-role').value;
    const salary = document.getElementById('employee-salary').value;

    _setError('employee-name-error',   !name   ? 'Name is required.' : '');
    _setError('employee-role-error',   !role   ? 'Role is required.' : '');
    _setError('employee-salary-error', !salary || parseFloat(salary) < 0 ? 'Enter a valid salary.' : '');

    return name && role && salary && parseFloat(salary) >= 0;
}

// -------------------------------------------------------
// Shared error helper
// -------------------------------------------------------
function _setError(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
}

// -------------------------------------------------------
// Month navigation
// -------------------------------------------------------
function setupMonthNavigation() {
    document.getElementById('prev-month')?.addEventListener('click', () => {
        currentMonth = navigateMonth(currentMonth, -1);
        updateMonthDisplay(currentMonth);
        const activeTab = document.querySelector('.tab-btn.active')?.dataset.tab;
        if (activeTab) switchTab(activeTab);
    });
    document.getElementById('next-month')?.addEventListener('click', () => {
        currentMonth = navigateMonth(currentMonth, 1);
        updateMonthDisplay(currentMonth);
        const activeTab = document.querySelector('.tab-btn.active')?.dataset.tab;
        if (activeTab) switchTab(activeTab);
    });
}

// -------------------------------------------------------
// Settings: Data management
// -------------------------------------------------------
function setupSettingsHandlers() {
    document.getElementById('export-json-btn')?.addEventListener('click', exportToJSON);
    document.getElementById('export-csv-btn')?.addEventListener('click', exportToCSV);
    document.getElementById('clear-data-btn')?.addEventListener('click', () => {
        if (confirm('Are you sure? This will delete ALL data and cannot be undone!')) {
            clearAllData();
            initializeDefaultCategories();
            switchTab('dashboard');
            showToast('All data cleared.', 'error');
        }
    });

    const importFile = document.getElementById('import-file');
    importFile?.addEventListener('change', async e => {
        const file = e.target.files[0];
        if (!file) return;
        try {
            const msg = await importFromFile(file);
            showToast(msg);
            switchTab('dashboard');
        } catch (err) {
            showToast(err, 'error');
        }
        importFile.value = '';
    });
}

// -------------------------------------------------------
// Payroll commit button
// -------------------------------------------------------
function setupPayrollCommit() {
    document.getElementById('commit-payroll-btn')?.addEventListener('click', () => {
        const committed = commitPayrollToExpenses(currentMonth);
        if (committed) {
            showToast(`Payroll committed to expenses for ${getMonthName(currentMonth)}!`);
            renderPayrollTable(currentMonth);
            renderExpenseTable(currentMonth);
            refreshDashboard(currentMonth);
            updateAllCharts(currentMonth);
        }
    });
}

// -------------------------------------------------------
// App Initialization
// -------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize default categories
    initializeDefaultCategories();

    // 2. Set current month
    updateMonthDisplay(currentMonth);

    // 3. Populate dropdowns
    refreshAllDropdowns();

    // 4. Set default dates to today
    const todayISO = getTodayISO();
    ['income-date','expense-date','employee-join-date'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = todayISO;
    });

    // 5. Setup forms & handlers
    setupIncomeForm();
    setupExpenseForm();
    setupEmployeeForm();
    setupMonthNavigation();
    setupSettingsHandlers();
    setupPayrollCommit();

    // 6. Tab navigation
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // 7. Load dashboard (default tab)
    switchTab('dashboard');
});
