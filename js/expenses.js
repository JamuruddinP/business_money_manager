// ============================================================
// expenses.js — Expense CRUD & calculations
// Business Money Manager
// ============================================================

function addExpense(entry) {
    const list = loadExpenses();
    list.push({ ...entry, id: generateUUID() });
    saveExpenses(list);
}

function updateExpense(id, updated) {
    const list = loadExpenses().map(e => e.id === id ? { ...e, ...updated } : e);
    saveExpenses(list);
}

function deleteExpense(id) {
    saveExpenses(loadExpenses().filter(e => e.id !== id));
}

function getExpensesByMonth(month) {
    return loadExpenses().filter(e => e.month === month);
}

function calculateMonthlyExpenses(month) {
    return getExpensesByMonth(month).reduce((sum, e) => sum + parseFloat(e.amount), 0);
}

function calculateExpenseByCategory(month) {
    const entries = getExpensesByMonth(month);
    const map = {};
    entries.forEach(e => {
        map[e.category] = (map[e.category] || 0) + parseFloat(e.amount);
    });
    return map;
}

// -------------------------------------------------------
// Render expense table for a given month
// -------------------------------------------------------
function renderExpenseTable(month) {
    const tbody  = document.getElementById('expense-table-body');
    const totalEl = document.getElementById('expense-monthly-total');
    if (!tbody) return;

    const entries = sortByDate(getExpensesByMonth(month));
    const total   = calculateMonthlyExpenses(month);

    if (entries.length === 0) {
        tbody.innerHTML = `<tr class="no-data"><td colspan="6">No expenses recorded for this month</td></tr>`;
    } else {
        tbody.innerHTML = entries.map(e => `
            <tr ${e.isPayroll ? 'class="payroll-row"' : ''}>
                <td>${formatDate(e.date)}</td>
                <td>
                    <span class="badge badge-expense">${e.category}</span>
                    ${e.isPayroll ? '<span class="badge badge-payroll">Payroll</span>' : ''}
                </td>
                <td>${e.vendor || '—'}</td>
                <td class="amount-cell expense-amount">${formatCurrency(e.amount)}</td>
                <td class="desc-cell">${e.description || '—'}</td>
                <td>
                    <div class="action-buttons">
                        ${!e.isPayroll ? `<button class="btn btn-small btn-edit" onclick="editExpense('${e.id}')">✏️</button>` : ''}
                        <button class="btn btn-small btn-danger" onclick="confirmDeleteExpense('${e.id}')">🗑️</button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    if (totalEl) totalEl.textContent = formatCurrency(total);
}

// -------------------------------------------------------
// Edit — pre-fill form
// -------------------------------------------------------
function editExpense(id) {
    const entry = loadExpenses().find(e => e.id === id);
    if (!entry) return;

    document.getElementById('expense-id').value          = entry.id;
    document.getElementById('expense-date').value        = entry.date;
    document.getElementById('expense-category').value   = entry.category;
    document.getElementById('expense-vendor').value      = entry.vendor || '';
    document.getElementById('expense-amount').value      = entry.amount;
    document.getElementById('expense-description').value = entry.description || '';

    document.getElementById('expense-submit-btn').textContent = 'Update Expense';
    document.getElementById('expense-cancel-btn').style.display = 'inline-block';
    document.getElementById('expense-form-container').scrollIntoView({ behavior: 'smooth' });
}

// -------------------------------------------------------
// Delete with confirmation
// -------------------------------------------------------
function confirmDeleteExpense(id) {
    if (confirm('Delete this expense entry?')) {
        deleteExpense(id);
        const month = document.getElementById('current-month-display').dataset.month;
        renderExpenseTable(month);
        refreshDashboard(month);
        updateAllCharts(month);
        showToast('Expense entry deleted.');
    }
}
