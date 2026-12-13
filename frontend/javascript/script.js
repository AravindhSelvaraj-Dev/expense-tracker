const API_URL = 'http://localhost:8080/api/expenses';

let expenses = [];

async function loadExpenses() {
    const response = await fetch(API_URL);
    expenses = await response.json();
    renderExpenses();
}

async function addExpense() {
    const nameInput = document.querySelector('.js-input-name');
    const amountInput = document.querySelector('.js-input-amount');
    const categoryInput = document.querySelector('.js-input-category');

    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            name: nameInput.value,
            amount: Number(amountInput.value),
            category: categoryInput.value
        })
    });

    if (!response.ok) {
        const errors = await response.json();
        alert(Object.values(errors).join('\n'));
        return;
    }

    const savedExpense = await response.json();
    expenses.push(savedExpense);
    renderExpenses();

    nameInput.value = '';
    amountInput.value = '';
}

async function deleteExpense(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });

    if (!response.ok) {
        const error = await response.json();
        alert(error.error);
        return;
    }

    expenses = expenses.filter(expense => expense.id !== id);
    renderExpenses();
}

function renderExpenses() {
    let expensesHTML = '';
    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        const expense = expenses[i];

        expensesHTML += `
            <div class="expense">
                <span>${expense.name}</span>
                <span class="category">${expense.category}</span>
                <span>$${expense.amount.toFixed(2)}</span>
                <button class="delete-button" onclick="deleteExpense(${expense.id});">Delete</button>
            </div>
        `;

        total += expense.amount;
    }

    document.querySelector('.js-expense-list').innerHTML = expensesHTML;
    document.querySelector('.js-total').innerHTML = `$${total.toFixed(2)}`;
}

loadExpenses();