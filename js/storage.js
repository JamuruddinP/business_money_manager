// ============================================================
// storage.js — LocalStorage management
// Business Money Manager
// ============================================================

const KEYS = {
    INCOME:     'bmm_income',
    EXPENSES:   'bmm_expenses',
    EMPLOYEES:  'bmm_employees',
    PAYROLL:    'bmm_payroll',
    CATEGORIES: 'bmm_categories',
};

// ---------- Helpers ----------
function _save(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (e) {
        if (e.name === 'QuotaExceededError') {
            showToast('Storage is full! Please export and clear old data.', 'error');
        }
        return false;
    }
}

function _load(key, fallback = []) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

// ---------- Income ----------
function saveIncome(entries)    { return _save(KEYS.INCOME, entries); }
function loadIncome()           { return _load(KEYS.INCOME, []); }

// ---------- Expenses ----------
function saveExpenses(entries)  { return _save(KEYS.EXPENSES, entries); }
function loadExpenses()         { return _load(KEYS.EXPENSES, []); }

// ---------- Employees ----------
function saveEmployees(list)    { return _save(KEYS.EMPLOYEES, list); }
function loadEmployees()        { return _load(KEYS.EMPLOYEES, []); }

// ---------- Payroll ----------
function savePayroll(entries)   { return _save(KEYS.PAYROLL, entries); }
function loadPayroll()          { return _load(KEYS.PAYROLL, []); }

// ---------- Categories ----------
function saveCategories(list)   { return _save(KEYS.CATEGORIES, list); }
function loadCategories()       { return _load(KEYS.CATEGORIES, []); }

// ---------- Clear All ----------
function clearAllData() {
    Object.values(KEYS).forEach(k => localStorage.removeItem(k));
}

// ---------- Export JSON ----------
function exportToJSON() {
    const data = {
        exportedAt: new Date().toISOString(),
        income:     loadIncome(),
        expenses:   loadExpenses(),
        employees:  loadEmployees(),
        payroll:    loadPayroll(),
        categories: loadCategories(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `business-money-manager-${getTodayISO()}.json`;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Data exported as JSON!');
}

// ---------- Export CSV ----------
function exportToCSV() {
    const income   = loadIncome();
    const expenses = loadExpenses();

    const rows = [
        ['Type','Date','Service/Category','Customer/Vendor','Amount','Description','Month'],
        ...income.map(e => ['Income', e.date, e.serviceType, e.customerName || '', e.amount, e.description || '', e.month]),
        ...expenses.map(e => ['Expense', e.date, e.category, e.vendor || '', e.amount, e.description || '', e.month])
    ];

    const csvContent = rows.map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `business-transactions-${getTodayISO()}.csv`;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Data exported as CSV!');
}

// ---------- Import JSON ----------
function importFromFile(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = e => {
            try {
                const data = JSON.parse(e.target.result);
                if (!data.income && !data.expenses) throw new Error('Invalid file format');

                // Merge by ID to avoid duplicates
                const merge = (existing, imported) => {
                    const map = {};
                    existing.forEach(x => map[x.id] = x);
                    (imported || []).forEach(x => map[x.id] = x);
                    return Object.values(map);
                };

                saveIncome(merge(loadIncome(), data.income));
                saveExpenses(merge(loadExpenses(), data.expenses));
                saveEmployees(merge(loadEmployees(), data.employees));
                savePayroll(merge(loadPayroll(), data.payroll));
                if (data.categories) saveCategories(merge(loadCategories(), data.categories));

                resolve('Data imported successfully!');
            } catch (err) {
                reject('Import failed: ' + err.message);
            }
        };
        reader.readAsText(file);
    });
}
