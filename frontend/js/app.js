// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeTabs();
    loadDashboard();
    loadExpenses();
    loadIncome();
    
    // Set default dates to today
    document.getElementById('expenseDate').valueAsDate = new Date();
    document.getElementById('incomeDate').valueAsDate = new Date();
    
    // Form submissions
    document.getElementById('expenseForm').addEventListener('submit', handleExpenseSubmit);
    document.getElementById('incomeForm').addEventListener('submit', handleIncomeSubmit);
});

// Tab navigation
function initializeTabs() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const tabs = document.querySelectorAll('.tab-content');
    
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');
            
            // Update active states
            navButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            tabs.forEach(tab => tab.classList.remove('active'));
            document.getElementById(tabId).classList.add('active');
            
            // Refresh data when switching tabs
            if (tabId === 'dashboard') {
                loadDashboard();
            } else if (tabId === 'expenses') {
                loadExpenses();
            } else if (tabId === 'income') {
                loadIncome();
            } else if (tabId === 'analytics') {
                loadAnalytics();
            }
        });
    });
}

// Load dashboard data
async function loadDashboard() {
    try {
        const analytics = await API.getAnalytics();
        
        document.getElementById('totalIncome').textContent = `$${analytics.totalIncome.toFixed(2)}`;
        document.getElementById('totalExpenses').textContent = `$${analytics.totalExpenses.toFixed(2)}`;
        document.getElementById('balance').textContent = `$${analytics.balance.toFixed(2)}`;
        
        if (analytics.balance >= 0) {
            document.getElementById('balance').style.color = '#27ae60';
        } else {
            document.getElementById('balance').style.color = '#e74c3c';
        }
        
        // Update charts
        if (analytics.expensesByCategory && analytics.expensesByCategory.length > 0) {
            ChartManager.updateCategoryChart('categoryChart', analytics.expensesByCategory);
        }
        
        if (analytics.monthlyData && analytics.monthlyData.length > 0) {
            ChartManager.updateMonthlyChart('monthlyChart', analytics.monthlyData);
        }
        
        // Load recent transactions
        const recent = await API.getRecentTransactions();
        displayRecentTransactions(recent);
        
    } catch (error) {
        console.error('Error loading dashboard:', error);
    }
}

// Display recent transactions
function displayRecentTransactions(transactions) {
    const container = document.getElementById('recentTransactions');
    
    if (transactions.length === 0) {
        container.innerHTML = '<p>No transactions yet</p>';
        return;
    }
    
    container.innerHTML = transactions.map(transaction => `
        <div class="transaction-item">
            <div class="transaction-info">
                <span class="transaction-type ${transaction.transaction_type}">
                    ${transaction.transaction_type === 'expense' ? '💸' : '💰'} ${transaction.type}
                </span>
                <span>${transaction.description || 'No description'}</span>
                <span>${transaction.date}</span>
            </div>
            <div class="transaction-amount ${transaction.transaction_type}">
                ${transaction.transaction_type === 'expense' ? '-' : '+'}$${transaction.amount.toFixed(2)}
            </div>
        </div>
    `).join('');
}

// Load expenses
async function loadExpenses() {
    try {
        const expenses = await API.getExpenses();
        displayExpenses(expenses);
    } catch (error) {
        console.error('Error loading expenses:', error);
    }
}

function displayExpenses(expenses) {
    const tbody = document.getElementById('expensesList');
    
    if (expenses.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5">No expenses found</td></tr>';
        return;
    }
    
    tbody.innerHTML = expenses.map(expense => `
        <tr>
            <td>${expense.date}</td>
            <td>${expense.category}</td>
            <td>${expense.description || '-'}</td>
            <td>$${expense.amount.toFixed(2)}</td>
            <td><button class="delete-btn" onclick="deleteExpense(${expense.id})">Delete</button></td>
        </tr>
    `).join('');
}

async function handleExpenseSubmit(e) {
    e.preventDefault();
    
    const expense = {
        amount: parseFloat(document.getElementById('expenseAmount').value),
        category: document.getElementById('expenseCategory').value,
        description: document.getElementById('expenseDescription').value,
        date: document.getElementById('expenseDate').value
    };
    
    try {
        await API.addExpense(expense);
        alert('Expense added successfully!');
        document.getElementById('expenseForm').reset();
        document.getElementById('expenseDate').valueAsDate = new Date();
        loadExpenses();
        loadDashboard();
    } catch (error) {
        console.error('Error adding expense:', error);
        alert('Error adding expense');
    }
}

async function deleteExpense(id) {
    if (confirm('Are you sure you want to delete this expense?')) {
        try {
            await API.deleteExpense(id);
            loadExpenses();
            loadDashboard();
        } catch (error) {
            console.error('Error deleting expense:', error);
            alert('Error deleting expense');
        }
    }
}

// Load income
async function loadIncome() {
    try {
        const income = await API.getIncome();
        displayIncome(income);
    } catch (error) {
        console.error('Error loading income:', error);
    }
}

function displayIncome(income) {
    const tbody = document.getElementById('incomeList');
    
    if (income.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5">No income found</td></tr>';
        return;
    }
    
    tbody.innerHTML = income.map(incomeItem => `
        <tr>
            <td>${incomeItem.date}</td>
            <td>${incomeItem.source}</td>
            <td>${incomeItem.description || '-'}</td>
            <td>$${incomeItem.amount.toFixed(2)}</td>
            <td><button class="delete-btn" onclick="deleteIncome(${incomeItem.id})">Delete</button></td>
        </tr>
    `).join('');
}

async function handleIncomeSubmit(e) {
    e.preventDefault();
    
    const income = {
        amount: parseFloat(document.getElementById('incomeAmount').value),
        source: document.getElementById('incomeSource').value,
        description: document.getElementById('incomeDescription').value,
        date: document.getElementById('incomeDate').value
    };
    
    try {
        await API.addIncome(income);
        alert('Income added successfully!');
        document.getElementById('incomeForm').reset();
        document.getElementById('incomeDate').valueAsDate = new Date();
        loadIncome();
        loadDashboard();
    } catch (error) {
        console.error('Error adding income:', error);
        alert('Error adding income');
    }
}

async function deleteIncome(id) {
    if (confirm('Are you sure you want to delete this income?')) {
        try {
            await API.deleteIncome(id);
            loadIncome();
            loadDashboard();
        } catch (error) {
            console.error('Error deleting income:', error);
            alert('Error deleting income');
        }
    }
}

// Load analytics
async function loadAnalytics() {
    try {
        const analytics = await API.getAnalytics();
        
        // Update insights
        if (analytics.expensesByCategory && analytics.expensesByCategory.length > 0) {
            const topCategory = analytics.expensesByCategory[0];
            document.getElementById('topCategory').innerHTML = `
                <strong>Top Spending Category:</strong> ${topCategory.category} ($${topCategory.total.toFixed(2)})
            `;
        }
        
        const avgExpense = analytics.totalExpenses / (analytics.expensesByCategory.length || 1);
        document.getElementById('averageExpense').innerHTML = `
            <strong>Average Expense per Category:</strong> $${avgExpense.toFixed(2)}
        `;
        
        const savingsRate = analytics.totalIncome > 0 ? ((analytics.totalIncome - analytics.totalExpenses) / analytics.totalIncome * 100) : 0;
        document.getElementById('savingsRate').innerHTML = `
            <strong>Savings Rate:</strong> ${savingsRate.toFixed(1)}%
        `;
        
        // Update charts
        if (analytics.expensesByCategory && analytics.expensesByCategory.length > 0) {
            ChartManager.updateAnalyticsCategoryChart(analytics.expensesByCategory);
        }
        
        if (analytics.monthlyData && analytics.monthlyData.length > 0) {
            ChartManager.updateAnalyticsMonthlyChart(analytics.monthlyData);
        }
        
    } catch (error) {
        console.error('Error loading analytics:', error);
    }
}