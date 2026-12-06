function addExpense(){
    const nameInput = document.querySelector('.js-input-name');
    const amountInput = document.querySelector('.js-input-amount');
    const categoryInput = document.querySelector('.js-input-category');

    const name = nameInput.value;
    const amount = Number(amountInput.value);
    const category = categoryInput.value;


    document.querySelector('.js-expense-list').innerHTML = `
    <div class="expense" >
    <span>${name}</span>
    <span class="category">${category}</span>
    <span>$${amount.toFixed(2)}</span>
    </div>
    `;
    nameInput.value="";
    amountInput.value="";
}