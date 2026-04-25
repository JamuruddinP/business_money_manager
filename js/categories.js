// ============================================================
// categories.js — Service types, expense categories, employee roles
// Business Money Manager
// ============================================================

const DEFAULT_SERVICE_TYPES = [
    'Car Service', 'Car Wash', 'Paint Work', 'Ad-hoc Work'
];

const DEFAULT_EXPENSE_CATEGORIES = [
    'Rent', 'Electricity', 'Water', 'Internet',
    'Spare Parts', 'Tools & Equipment', 'Salaries',
    'Marketing', 'Miscellaneous'
];

const DEFAULT_EMPLOYEE_ROLES = [
    'Manager', 'Service Agent', 'Cleaner', 'Ad-hoc Worker'
];

// -------------------------------------------------------
// Initialize defaults into LocalStorage if first run
// -------------------------------------------------------
function initializeDefaultCategories() {
    let cats = loadCategories();
    if (cats.length === 0) {
        const defaults = [
            ...DEFAULT_SERVICE_TYPES.map(name => ({
                id: generateUUID(), name, type: 'income', isDefault: true, createdAt: getTodayISO()
            })),
            ...DEFAULT_EXPENSE_CATEGORIES.map(name => ({
                id: generateUUID(), name, type: 'expense', isDefault: true, createdAt: getTodayISO()
            })),
            ...DEFAULT_EMPLOYEE_ROLES.map(name => ({
                id: generateUUID(), name, type: 'role', isDefault: true, createdAt: getTodayISO()
            }))
        ];
        saveCategories(defaults);
    }
}

// -------------------------------------------------------
// Getters
// -------------------------------------------------------
function getServiceTypes() {
    return loadCategories().filter(c => c.type === 'income');
}

function getExpenseCategories() {
    return loadCategories().filter(c => c.type === 'expense');
}

function getEmployeeRoles() {
    return loadCategories().filter(c => c.type === 'role');
}

// -------------------------------------------------------
// Add a new category/service type/role
// -------------------------------------------------------
function addCategory(name, type) {
    const trimmed = name.trim();
    if (!trimmed) return { success: false, message: 'Name cannot be empty.' };

    const cats = loadCategories();
    const duplicate = cats.find(c => c.type === type && c.name.toLowerCase() === trimmed.toLowerCase());
    if (duplicate) return { success: false, message: `"${trimmed}" already exists.` };

    cats.push({ id: generateUUID(), name: trimmed, type, isDefault: false, createdAt: getTodayISO() });
    saveCategories(cats);
    return { success: true };
}

// -------------------------------------------------------
// Delete a custom category (defaults protected)
// -------------------------------------------------------
function deleteCategory(id) {
    const cats = loadCategories();
    const cat = cats.find(c => c.id === id);
    if (!cat) return { success: false, message: 'Not found.' };
    if (cat.isDefault) return { success: false, message: 'Default categories cannot be deleted.' };

    saveCategories(cats.filter(c => c.id !== id));
    return { success: true };
}

// -------------------------------------------------------
// Populate a <select> element with options
// -------------------------------------------------------
function populateDropdown(selectEl, items, placeholder = 'Select...') {
    selectEl.innerHTML = `<option value="">${placeholder}</option>`;
    items.forEach(item => {
        const opt = document.createElement('option');
        opt.value = item.name;
        opt.textContent = item.name;
        selectEl.appendChild(opt);
    });
}

// -------------------------------------------------------
// Render category list in Settings
// -------------------------------------------------------
function renderCategorySection(containerId, addBtnId, inputId, errorId, type, label) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const items = loadCategories().filter(c => c.type === type);
    container.innerHTML = items.map(c => `
        <span class="category-tag ${c.isDefault ? 'tag-default' : 'tag-custom'}" data-id="${c.id}">
            ${c.name}
            ${!c.isDefault ? `<button class="tag-delete-btn" data-id="${c.id}" title="Remove">×</button>` : ''}
        </span>
    `).join('');

    // Delete handlers
    container.querySelectorAll('.tag-delete-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const result = deleteCategory(btn.dataset.id);
            if (result.success) {
                showToast(`Removed successfully.`);
                renderAllCategorySettings();
                refreshAllDropdowns();
            } else {
                showToast(result.message, 'error');
            }
        });
    });

    // Add button handler (attach fresh each render)
    const addBtn = document.getElementById(addBtnId);
    const input  = document.getElementById(inputId);
    const errEl  = document.getElementById(errorId);

    if (addBtn) {
        addBtn.onclick = () => {
            errEl.textContent = '';
            const result = addCategory(input.value, type);
            if (result.success) {
                input.value = '';
                showToast(`${label} added!`);
                renderAllCategorySettings();
                refreshAllDropdowns();
            } else {
                errEl.textContent = result.message;
            }
        };
    }
}

function renderAllCategorySettings() {
    renderCategorySection('service-type-list', 'add-service-type-btn', 'new-service-type', 'service-type-error', 'income', 'Service type');
    renderCategorySection('expense-category-list', 'add-expense-category-btn', 'new-expense-category', 'expense-category-error', 'expense', 'Expense category');
    renderCategorySection('employee-role-list', 'add-employee-role-btn', 'new-employee-role', 'employee-role-error', 'role', 'Employee role');
}

function refreshAllDropdowns() {
    const incSel = document.getElementById('income-service-type');
    const expSel = document.getElementById('expense-category');
    const empSel = document.getElementById('employee-role');
    if (incSel) populateDropdown(incSel, getServiceTypes(), 'Select Service Type');
    if (expSel) populateDropdown(expSel, getExpenseCategories(), 'Select Category');
    if (empSel) populateDropdown(empSel, getEmployeeRoles(), 'Select Role');
}
