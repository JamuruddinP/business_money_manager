// ============================================================
// pnl.js — Profit & Loss calculation engine
// Business Money Manager
// ============================================================

/**
 * Calculate P&L for a single month
 * @returns { month, income, expenses, netPnL, marginPercent, isProfit }
 */
function calculateMonthlyPnL(month) {
    const income   = calculateMonthlyIncome(month);
    const expenses = calculateMonthlyExpenses(month);
    const netPnL   = income - expenses;
    const margin   = income > 0 ? ((netPnL / income) * 100).toFixed(1) : 0;
    return { month, income, expenses, netPnL, marginPercent: parseFloat(margin), isProfit: netPnL >= 0 };
}

/**
 * Get all months that have any data (income or expense)
 */
function getAllMonthsWithData() {
    const incomeMonths  = [...new Set(loadIncome().map(e => e.month))];
    const expenseMonths = [...new Set(loadExpenses().map(e => e.month))];
    const all = [...new Set([...incomeMonths, ...expenseMonths])];
    return all.sort(); // chronological
}

/**
 * Get P&L data for all months
 */
function calculateCumulativePnL() {
    return getAllMonthsWithData().map(m => calculateMonthlyPnL(m));
}

/**
 * Grand totals across all months
 */
function getGrandTotals() {
    const all = calculateCumulativePnL();
    const totalIncome   = all.reduce((s, m) => s + m.income, 0);
    const totalExpenses = all.reduce((s, m) => s + m.expenses, 0);
    const totalPnL      = totalIncome - totalExpenses;
    const margin        = totalIncome > 0 ? ((totalPnL / totalIncome) * 100).toFixed(1) : 0;
    return { totalIncome, totalExpenses, totalPnL, marginPercent: parseFloat(margin) };
}

// -------------------------------------------------------
// Render P&L Report View
// -------------------------------------------------------
function renderPnLReport() {
    const tbody  = document.getElementById('pnl-table-body');
    const footer = document.getElementById('pnl-table-footer');
    if (!tbody) return;

    const rows   = calculateCumulativePnL();
    const totals = getGrandTotals();

    if (rows.length === 0) {
        tbody.innerHTML = `<tr class="no-data"><td colspan="5">No data recorded yet. Start adding income and expenses.</td></tr>`;
        if (footer) footer.innerHTML = '';
        return;
    }

    tbody.innerHTML = rows.map(r => `
        <tr class="${r.isProfit ? 'profit-row' : 'loss-row'}">
            <td>${getMonthName(r.month)}</td>
            <td class="income-amount">${formatCurrency(r.income)}</td>
            <td class="expense-amount">${formatCurrency(r.expenses)}</td>
            <td class="${r.isProfit ? 'income-amount' : 'expense-amount'} pnl-amount">
                ${r.isProfit ? '+' : ''}${formatCurrency(r.netPnL)}
            </td>
            <td>
                <span class="pnl-badge ${r.isProfit ? 'pnl-profit' : 'pnl-loss'}">
                    ${r.isProfit ? '🟢 Profit' : '🔴 Loss'} (${r.marginPercent}%)
                </span>
            </td>
        </tr>
    `).join('');

    if (footer) {
        footer.innerHTML = `
            <tr class="grand-total-row">
                <td><strong>GRAND TOTAL</strong></td>
                <td class="income-amount"><strong>${formatCurrency(totals.totalIncome)}</strong></td>
                <td class="expense-amount"><strong>${formatCurrency(totals.totalExpenses)}</strong></td>
                <td class="${totals.totalPnL >= 0 ? 'income-amount' : 'expense-amount'} pnl-amount">
                    <strong>${totals.totalPnL >= 0 ? '+' : ''}${formatCurrency(totals.totalPnL)}</strong>
                </td>
                <td>
                    <span class="pnl-badge ${totals.totalPnL >= 0 ? 'pnl-profit' : 'pnl-loss'}">
                        ${totals.totalPnL >= 0 ? '🟢 Overall Profit' : '🔴 Overall Loss'} (${totals.marginPercent}%)
                    </span>
                </td>
            </tr>
        `;
    }
}
