// ============================================================
// income.js — Income CRUD & calculations
// Business Money Manager
// ============================================================

function addIncome(entry) {
    const list = loadIncome();
    list.push({ ...entry, id: generateUUID() });
    saveIncome(list);
}

function updateIncome(id, updated) {
    const list = loadIncome().map(e => e.id === id ? { ...e, ...updated } : e);
    saveIncome(list);
}

function deleteIncome(id) {
    saveIncome(loadIncome().filter(e => e.id !== id));
}

function getIncomeByMonth(month) {
    return loadIncome().filter(e => e.month === month);
}

function calculateMonthlyIncome(month) {
    return getIncomeByMonth(month).reduce((sum, e) => sum + parseFloat(e.amount), 0);
}

function calculateIncomeByServiceType(month) {
    const entries = getIncomeByMonth(month);
    const map = {};
    entries.forEach(e => {
        map[e.serviceType] = (map[e.serviceType] || 0) + parseFloat(e.amount);
    });
    return map;
}

// -------------------------------------------------------
// Render income table for a given month
// -------------------------------------------------------
function renderIncomeTable(month) {
    const tbody  = document.getElementById('income-table-body');
    const totalEl = document.getElementById('income-monthly-total');
    if (!tbody) return;

    const entries = sortByDate(getIncomeByMonth(month));
    const total   = calculateMonthlyIncome(month);

    if (entries.length === 0) {
        tbody.innerHTML = `<tr class="no-data"><td colspan="6">No income recorded for this month</td></tr>`;
    } else {
        tbody.innerHTML = entries.map(e => `
            <tr>
                <td>${formatDate(e.date)}</td>
                <td><span class="badge badge-income">${e.serviceType}</span></td>
                <td>${e.customerName || '—'}</td>
                <td class="amount-cell income-amount">${formatCurrency(e.amount)}</td>
                <td class="desc-cell">${e.description || '—'}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-small btn-edit" onclick="editIncome('${e.id}')">✏️</button>
                        <button class="btn btn-small btn-danger" onclick="confirmDeleteIncome('${e.id}')">🗑️</button>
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
function editIncome(id) {
    const entry = loadIncome().find(e => e.id === id);
    if (!entry) return;

    document.getElementById('income-id').value           = entry.id;
    document.getElementById('income-date').value         = entry.date;
    document.getElementById('income-service-type').value = entry.serviceType;
    document.getElementById('income-customer').value     = entry.customerName || '';
    document.getElementById('income-amount').value       = entry.amount;
    document.getElementById('income-description').value  = entry.description || '';

    document.getElementById('income-submit-btn').textContent = 'Update Income';
    document.getElementById('income-cancel-btn').style.display = 'inline-block';
    document.getElementById('income-form-container').scrollIntoView({ behavior: 'smooth' });
}

// -------------------------------------------------------
// Delete with confirmation
// -------------------------------------------------------
function confirmDeleteIncome(id) {
    if (confirm('Delete this income entry?')) {
        deleteIncome(id);
        const month = document.getElementById('current-month-display').dataset.month;
        renderIncomeTable(month);
        refreshDashboard(month);
        updateAllCharts(month);
        showToast('Income entry deleted.');
    }
}
