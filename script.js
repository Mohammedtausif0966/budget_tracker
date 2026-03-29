// App data
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
const MONTHLY_BUDGET = 500;

// Icons for categories
const categoryIcons = {
    coffee: '☕',
    food: '🍕',
    transport: '🚗',
    shopping: '🛒',
    entertainment: '🎮',
    gym: '🏋️',
    other: '📝'
};

function saveExpenses() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

function updateBudgetDisplay() {
    const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const remaining = MONTHLY_BUDGET - totalSpent;
    
    document.getElementById('spent').textContent = `$${totalSpent.toFixed(2)}`;
    document.getElementById('remaining').textContent = `$${remaining.toFixed(2)}`;
    
    const percentage = (totalSpent / MONTHLY_BUDGET) * 100;
    document.getElementById('budgetBar').style.width = Math.min(percentage, 100) + '%';
    
    // Update status
    const statusEl = document.getElementById('budgetStatus');
    if (percentage < 70) {
        statusEl.textContent = 'All good! ✅';
        statusEl.className = 'safe';
    } else if (percentage < 90) {
        statusEl.textContent = 'Watch spending ⚠️';
        statusEl.className = 'warning';
    } else {
        statusEl.textContent = 'Over budget! 🚨';
        statusEl.className = 'danger';
    }
}

function addExpense() {
    const category = document.getElementById('category').value;
    const amount = parseFloat(document.getElementById('amount').value);
    
    if (!amount || amount <= 0) {
        alert('Please enter a valid amount');
        return;
    }

    const expense = {
        id: Date.now(),
        category,
        amount,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})
    };

    expenses.unshift(expense);
    saveExpenses();
    renderExpenses();
    updateBudgetDisplay();
    
    document.getElementById('amount').value = '';
}

function deleteExpense(id) {
    expenses = expenses.filter(expense => expense.id !== id);
    saveExpenses();
    renderExpenses();
    updateBudgetDisplay();
}

function renderExpenses() {
    const expensesList = document.getElementById('expensesList');
    
    if (expenses.length === 0) {
        expensesList.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #6b7280;">
                <div style="font-size: 48px; margin-bottom: 16px;">🎉</div>
                <p>No expenses yet!<br>Add your first one above 👆</p>
            </div>
        `;
        return;
    }

    expensesList.innerHTML = expenses.map(expense => `
        <div class="expense-item">
            <div class="expense-info">
                <span class="expense-icon">${categoryIcons[expense.category]}</span>
                <div class="expense-details">
                    <h4>${expense.category.charAt(0).toUpperCase() + expense.category.slice(1)}</h4>
                    <small style="color: #6b7280;">${expense.date} ${expense.time}</small>
                </div>
            </div>
            <div>
                <span class="expense-amount">$${expense.amount.toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteExpense(${expense.id})">×</button>
            </div>
        </div>
    `).join('');
}

function resetMonth() {
    if (confirm('Reset all expenses for this month?')) {
        expenses = [];
        saveExpenses();
        renderExpenses();
        updateBudgetDisplay();
    }
}

// Enter key support
document.getElementById('amount').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addExpense();
    }
});

// Initialize app
renderExpenses();
updateBudgetDisplay();

// Auto-save every 30 seconds
setInterval(saveExpenses, 30000);