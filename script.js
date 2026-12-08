const expenses = [];

function addExpense() {
    const nameInput = document.querySelector('.js-input-name');
    const amountInput = document.querySelector('.js-input-amount');
    const categoryInput = document.querySelector('.js-input-category');

    expenses.push({
        name: nameInput.value,
        amount: Number(amountInput.value),
        category: categoryInput.value
    });

    renderExpenses();

    nameInput.value = '';
    amountInput.value = '';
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
            </div>
        `;

        total += expense.amount;
    }

    document.querySelector('.js-expense-list').innerHTML = expensesHTML;
    document.querySelector('.js-total').innerHTML = `$${total.toFixed(2)}`;
}
