// ============================================================
// employees.js — Employee & Payroll management
// Business Money Manager
// ============================================================

// -------------------------------------------------------
// Employee CRUD
// -------------------------------------------------------
function addEmployee(emp) {
    const list = loadEmployees();
    list.push({ ...emp, id: generateUUID(), isActive: true });
    saveEmployees(list);
}

function updateEmployee(id, updated) {
    const list = loadEmployees().map(e => e.id === id ? { ...e, ...updated } : e);
    saveEmployees(list);
}

function deactivateEmployee(id) {
    updateEmployee(id, { isActive: false });
}

function reactivateEmployee(id) {
    updateEmployee(id, { isActive: true });
}

function getActiveEmployees() {
    return loadEmployees().filter(e => e.isActive);
}

// -------------------------------------------------------
// Render employee list
// -------------------------------------------------------
function renderEmployeeList() {
    const tbody = document.getElementById('employee-table-body');
    if (!tbody) return;

    const employees = loadEmployees();

    if (employees.length === 0) {
        tbody.innerHTML = `<tr class="no-data"><td colspan="6">No employees added yet</td></tr>`;
        return;
    }

    tbody.innerHTML = employees.map(e => `
        <tr class="${e.isActive ? '' : 'inactive-row'}">
            <td>${e.name}</td>
            <td><span class="badge badge-role">${e.role}</span></td>
            <td>${e.employmentType}</td>
            <td class="amount-cell">${formatCurrency(e.baseSalary)}</td>
            <td>${formatDate(e.joinDate)}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-small btn-edit" onclick="editEmployee('${e.id}')">✏️</button>
                    ${e.isActive
                        ? `<button class="btn btn-small btn-warning" onclick="deactivateEmployee('${e.id}'); renderEmployeeList(); renderPayrollTable(document.getElementById('payroll-month-display').dataset.month);" title="Deactivate">⏸️</button>`
                        : `<button class="btn btn-small btn-secondary" onclick="reactivateEmployee('${e.id}'); renderEmployeeList(); renderPayrollTable(document.getElementById('payroll-month-display').dataset.month);" title="Reactivate">▶️</button>`
                    }
                </div>
            </td>
        </tr>
    `).join('');
}

// -------------------------------------------------------
// Edit — pre-fill form
// -------------------------------------------------------
function editEmployee(id) {
    const emp = loadEmployees().find(e => e.id === id);
    if (!emp) return;

    document.getElementById('employee-id').value           = emp.id;
    document.getElementById('employee-name').value         = emp.name;
    document.getElementById('employee-role').value         = emp.role;
    document.getElementById('employee-type').value         = emp.employmentType;
    document.getElementById('employee-salary').value       = emp.baseSalary;
    document.getElementById('employee-join-date').value    = emp.joinDate;

    document.getElementById('employee-submit-btn').textContent = 'Update Employee';
    document.getElementById('employee-cancel-btn').style.display = 'inline-block';
    document.getElementById('employee-form-container').scrollIntoView({ behavior: 'smooth' });
}

// -------------------------------------------------------
// Payroll for a given month
// -------------------------------------------------------
function generatePayrollForMonth(month) {
    const existing = loadPayroll().filter(p => p.month === month);
    const active   = getActiveEmployees();

    // Only generate for employees not already in payroll for this month
    const existingIds = existing.map(p => p.employeeId);
    const newEntries  = active
        .filter(e => !existingIds.includes(e.id))
        .map(e => ({
            id:             generateUUID(),
            employeeId:     e.id,
            employeeName:   e.name,
            role:           e.role,
            month,
            baseSalary:     parseFloat(e.baseSalary),
            adjustedAmount: parseFloat(e.baseSalary),
            notes:          '',
            committed:      false,
        }));

    const all = [...existing, ...newEntries];
    savePayroll([...loadPayroll().filter(p => p.month !== month), ...all]);
    return all;
}

function getPayrollByMonth(month) {
    return loadPayroll().filter(p => p.month === month);
}

function updatePayrollEntry(id, adjustedAmount, notes) {
    const all = loadPayroll().map(p =>
        p.id === id ? { ...p, adjustedAmount: parseFloat(adjustedAmount), notes } : p
    );
    savePayroll(all);
}

function calculateTotalPayroll(month) {
    return getPayrollByMonth(month).reduce((sum, p) => sum + parseFloat(p.adjustedAmount), 0);
}

function isPayrollCommitted(month) {
    const entries = getPayrollByMonth(month);
    return entries.length > 0 && entries.every(p => p.committed);
}

// -------------------------------------------------------
// Commit payroll — creates Salaries expense entry
// -------------------------------------------------------
function commitPayrollToExpenses(month) {
    if (isPayrollCommitted(month)) {
        showToast('Payroll already committed for this month.', 'error');
        return false;
    }
    const entries = getPayrollByMonth(month);
    if (entries.length === 0) {
        showToast('No payroll entries to commit.', 'error');
        return false;
    }

    const total = calculateTotalPayroll(month);
    const firstDay = month + '-01';

    // Remove old payroll expense for this month (re-commit scenario)
    saveExpenses(loadExpenses().filter(e => !(e.isPayroll && e.month === month)));

    addExpense({
        date:        firstDay,
        category:    'Salaries',
        vendor:      '',
        amount:      total,
        description: `Payroll for ${getMonthName(month)} (${entries.length} employee${entries.length > 1 ? 's' : ''})`,
        month,
        isPayroll:   true,
    });

    // Mark all entries as committed
    const updated = loadPayroll().map(p =>
        p.month === month ? { ...p, committed: true } : p
    );
    savePayroll(updated);

    return true;
}

// -------------------------------------------------------
// Render payroll table
// -------------------------------------------------------
function renderPayrollTable(month) {
    const tbody    = document.getElementById('payroll-table-body');
    const totalEl  = document.getElementById('payroll-total');
    const commitEl = document.getElementById('commit-payroll-btn');
    if (!tbody) return;

    generatePayrollForMonth(month);
    const entries   = getPayrollByMonth(month);
    const committed = isPayrollCommitted(month);
    const total     = calculateTotalPayroll(month);

    if (entries.length === 0) {
        tbody.innerHTML = `<tr class="no-data"><td colspan="5">No active employees. Add employees first.</td></tr>`;
    } else {
        tbody.innerHTML = entries.map(p => `
            <tr class="${p.committed ? 'committed-row' : ''}">
                <td>${p.employeeName}<br><small class="text-muted">${p.role}</small></td>
                <td class="amount-cell">${formatCurrency(p.baseSalary)}</td>
                <td>
                    ${committed
                        ? `<span class="amount-cell">${formatCurrency(p.adjustedAmount)}</span>`
                        : `<input type="number" class="payroll-input" value="${p.adjustedAmount}" min="0" step="0.01"
                            onchange="updatePayrollEntry('${p.id}', this.value, document.getElementById('note-${p.id}').value); updatePayrollTotal('${month}');">`
                    }
                </td>
                <td>
                    ${committed
                        ? `<span>${p.notes || '—'}</span>`
                        : `<input type="text" id="note-${p.id}" class="payroll-note-input" value="${p.notes || ''}" placeholder="Notes..."
                            onchange="updatePayrollEntry('${p.id}', document.querySelector('[onchange*=\\'${p.id}\\']')?.value || ${p.adjustedAmount}, this.value);">`
                    }
                </td>
                <td>${p.committed ? '<span class="badge badge-committed">Committed</span>' : '<span class="badge badge-pending">Pending</span>'}</td>
            </tr>
        `).join('');
    }

    if (totalEl) totalEl.textContent = formatCurrency(total);
    if (commitEl) {
        commitEl.disabled    = committed || entries.length === 0;
        commitEl.textContent = committed ? '✅ Payroll Committed' : '💾 Commit Payroll to Expenses';
    }
}

function updatePayrollTotal(month) {
    const totalEl = document.getElementById('payroll-total');
    if (totalEl) totalEl.textContent = formatCurrency(calculateTotalPayroll(month));
}
