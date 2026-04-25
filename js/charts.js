// ============================================================
// charts.js — Chart.js rendering
// Business Money Manager
// ============================================================

let _charts = {};

const CHART_COLORS = {
    income:   'rgba(34, 197, 94, 0.8)',
    expense:  'rgba(239, 68, 68, 0.8)',
    profit:   'rgba(59, 130, 246, 0.8)',
    incomeBorder:  'rgb(34, 197, 94)',
    expenseBorder: 'rgb(239, 68, 68)',
};

const PIE_PALETTE = [
    '#6366f1','#f59e0b','#10b981','#ef4444','#3b82f6',
    '#8b5cf6','#ec4899','#14b8a6','#f97316','#84cc16'
];

function _destroyChart(id) {
    if (_charts[id]) { _charts[id].destroy(); delete _charts[id]; }
}

function _noDataMessage(canvasId, message = 'No data yet') {
    _destroyChart(canvasId);
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.fillStyle = '#94a3b8';
    ctx.font = '14px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(message, canvas.width / 2, canvas.height / 2);
    ctx.restore();
}

// -------------------------------------------------------
// Dashboard: Income vs Expenses bar chart (current month)
// -------------------------------------------------------
function renderIncomeVsExpensesChart(month) {
    const canvasId = 'income-vs-expenses-chart';
    _destroyChart(canvasId);
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const income   = calculateMonthlyIncome(month);
    const expenses = calculateMonthlyExpenses(month);

    if (income === 0 && expenses === 0) { _noDataMessage(canvasId); return; }

    _charts[canvasId] = new Chart(canvas, {
        type: 'bar',
        data: {
            labels: ['Income', 'Expenses'],
            datasets: [{
                data: [income, expenses],
                backgroundColor: [CHART_COLORS.income, CHART_COLORS.expense],
                borderColor: [CHART_COLORS.incomeBorder, CHART_COLORS.expenseBorder],
                borderWidth: 2,
                borderRadius: 8,
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: true,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true, ticks: { callback: v => '₹' + v.toLocaleString('en-IN') } } }
        }
    });
}

// -------------------------------------------------------
// Dashboard: Profit trend line chart (last 6 months)
// -------------------------------------------------------
function renderProfitTrendChart() {
    const canvasId = 'profit-trend-chart';
    _destroyChart(canvasId);
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const allData = calculateCumulativePnL().slice(-6);
    if (allData.length === 0) { _noDataMessage(canvasId); return; }

    _charts[canvasId] = new Chart(canvas, {
        type: 'line',
        data: {
            labels: allData.map(d => getMonthName(d.month)),
            datasets: [
                {
                    label: 'Income',
                    data: allData.map(d => d.income),
                    borderColor: CHART_COLORS.incomeBorder,
                    backgroundColor: 'rgba(34,197,94,0.1)',
                    fill: true, tension: 0.4,
                },
                {
                    label: 'Expenses',
                    data: allData.map(d => d.expenses),
                    borderColor: CHART_COLORS.expenseBorder,
                    backgroundColor: 'rgba(239,68,68,0.1)',
                    fill: true, tension: 0.4,
                }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: true,
            plugins: { legend: { position: 'top' } },
            scales: { y: { beginAtZero: true, ticks: { callback: v => '₹' + v.toLocaleString('en-IN') } } }
        }
    });
}

// -------------------------------------------------------
// P&L: Income by service type pie
// -------------------------------------------------------
function renderIncomeByServicePieChart(month) {
    const canvasId = 'income-service-pie';
    _destroyChart(canvasId);
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const data   = calculateIncomeByServiceType(month);
    const labels = Object.keys(data);
    const values = Object.values(data);
    if (labels.length === 0) { _noDataMessage(canvasId); return; }

    _charts[canvasId] = new Chart(canvas, {
        type: 'doughnut',
        data: {
            labels,
            datasets: [{ data: values, backgroundColor: PIE_PALETTE, borderWidth: 2 }]
        },
        options: {
            responsive: true, maintainAspectRatio: true,
            plugins: { legend: { position: 'bottom' } }
        }
    });
}

// -------------------------------------------------------
// P&L: Expenses by category pie
// -------------------------------------------------------
function renderExpenseByCategoryPieChart(month) {
    const canvasId = 'expense-category-pie';
    _destroyChart(canvasId);
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const data   = calculateExpenseByCategory(month);
    const labels = Object.keys(data);
    const values = Object.values(data);
    if (labels.length === 0) { _noDataMessage(canvasId); return; }

    _charts[canvasId] = new Chart(canvas, {
        type: 'doughnut',
        data: {
            labels,
            datasets: [{ data: values, backgroundColor: PIE_PALETTE, borderWidth: 2 }]
        },
        options: {
            responsive: true, maintainAspectRatio: true,
            plugins: { legend: { position: 'bottom' } }
        }
    });
}

// -------------------------------------------------------
// P&L: Monthly P&L bar chart
// -------------------------------------------------------
function renderPnLBarChart() {
    const canvasId = 'pnl-bar-chart';
    _destroyChart(canvasId);
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const allData = calculateCumulativePnL();
    if (allData.length === 0) { _noDataMessage(canvasId); return; }

    _charts[canvasId] = new Chart(canvas, {
        type: 'bar',
        data: {
            labels: allData.map(d => getMonthName(d.month)),
            datasets: [{
                label: 'Net P&L',
                data: allData.map(d => d.netPnL),
                backgroundColor: allData.map(d => d.isProfit ? CHART_COLORS.income : CHART_COLORS.expense),
                borderRadius: 6,
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: true,
            plugins: { legend: { display: false } },
            scales: { y: { ticks: { callback: v => '₹' + v.toLocaleString('en-IN') } } }
        }
    });
}

// -------------------------------------------------------
// Update all charts (called after any data change)
// -------------------------------------------------------
function updateAllCharts(month) {
    const m = month || getCurrentMonth();
    renderIncomeVsExpensesChart(m);
    renderProfitTrendChart();
    renderIncomeByServicePieChart(m);
    renderExpenseByCategoryPieChart(m);
    renderPnLBarChart();
}
