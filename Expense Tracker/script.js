const expenseForm = document.getElementById('expense-form');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const expenseList = document.getElementById('expense-list');
const balanceDisplay = document.getElementById('balance');

let expenses = [];

function updateBalance() {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  balanceDisplay.textContent = `$${total.toFixed(2)}`;
}

function renderExpenses() {
  expenseList.innerHTML = '';
  expenses.forEach((expense, index) => {
    const li = document.createElement('li');
    li.className = 'expense-item';
    li.innerHTML = `
      ${expense.description} - <span>$${expense.amount.toFixed(2)}</span>
      <button class="delete-btn" onclick="deleteExpense(${index})">X</button>
    `;
    expenseList.appendChild(li);
  });
  updateBalance();
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  renderExpenses();
}

expenseForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const description = descriptionInput.value.trim();
  const amount = parseFloat(amountInput.value);

  if (description && !isNaN(amount)) {
    expenses.push({ description, amount });
    renderExpenses();
    descriptionInput.value = '';
    amountInput.value = '';
  }
});
