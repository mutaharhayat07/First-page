
let bootstrapModal;

document.addEventListener("DOMContentLoaded", () => {
    bootstrapModal = new bootstrap.Modal(document.getElementById('editExpenseModal'));
    renderExpenseTable();
    populateSummary();
});


let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

const expenseForm = document.querySelector('form');
const titleInput = document.getElementById('expenseTitle');
const amountInput = document.getElementById('amount');
const categoryInput = document.getElementById('category');
const dateInput = document.querySelector('input[type="date"]');

expenseForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const titleValue = titleInput.value.trim();
    const amountValue = parseFloat(amountInput.value);
    const categoryValue = categoryInput.value;
    const dateValue = dateInput.value;

    if (!titleValue || isNaN(amountValue) || amountValue <= 0 || !categoryValue || !dateValue) {
        alert('Please fill in all fields with valid values. Amount must be a positive number.');
        return;
    }

    const newExpense = {
        id: Date.now(),
        title: titleValue,
        amount: amountValue,
        category: categoryValue,
        date: dateValue
    };

    expenses.push(newExpense);
    localStorage.setItem('expenses', JSON.stringify(expenses));
    expenseForm.reset();
    renderExpenseTable();
});

function renderExpenseTable() {
    const tableBody = document.getElementById('expenseTableBody');
    tableBody.innerHTML = '';
    expenses.sort((a, b) => new Date(b.date) - new Date(a.date));

    expenses.forEach(expense => {
        let row = tableBody.insertRow();

        let cell1 = row.insertCell(0);
        let cell2 = row.insertCell(1);
        let cell3 = row.insertCell(2);
        let cell4 = row.insertCell(3);
        let cell5 = row.insertCell(4);

        cell1.textContent = expense.date;
        cell2.textContent = expense.title;
        cell3.textContent = expense.category;
        cell4.textContent = `$${expense.amount.toFixed(2)}`;
        cell5.innerHTML = `<button class="btn btn-sm btn-primary edit-btn" onclick="editExpense(${expense.id})">Edit</button>  
                           <button class="btn btn-sm btn-danger delete-btn" onclick="deleteExpense(${expense.id})">Delete</button>`;
    });

    populateSummary();
}

function editExpense(id) {

    const expense = expenses.find(obj => obj.id === id);

    document.getElementById('EditExpenseId').value = expense.id;
    document.getElementById('EditExpenseTitle').value = expense.title;
    document.getElementById('EditAmount').value = expense.amount;
    document.getElementById('EditCategory').value = expense.category;
    document.getElementById('EditDate').value = expense.date;

    bootstrapModal.show();
}

function deleteExpense(id) {
    expenses = expenses.filter(obj => obj.id !== id);
    localStorage.setItem('expenses', JSON.stringify(expenses));
    renderExpenseTable();
}

function saveExpense() {
    const id = parseInt(document.getElementById('EditExpenseId').value);
    const title = document.getElementById('EditExpenseTitle').value.trim();
    const amount = parseFloat(document.getElementById('EditAmount').value);
    const category = document.getElementById('EditCategory').value;
    const date = document.getElementById('EditDate').value;

    if (!title || isNaN(amount) || amount <= 0 || !category || !date) {
        alert('Please fill in all fields with valid values. Amount must be a positive number.');
        return;
    }

    const expense = expenses.find(obj => obj.id === id);
    if (expense)
        Object.assign(expense, { title, amount, category, date });

    localStorage.setItem('expenses', JSON.stringify(expenses));
    renderExpenseTable();

    bootstrapModal.hide();
}

function populateSummary() {
    document.getElementById('totalExpenses').textContent = `$${expenses.reduce((total, expense) => total + expense.amount, 0).toFixed(2)}`;
    document.getElementById('foodExpenses').textContent = `$${expenses.filter(expense => expense.category === 'Food').reduce((total, expense) => total + expense.amount, 0).toFixed(2)}`;
    document.getElementById('utilitiesExpenses').textContent = `$${expenses.filter(expense => expense.category === 'Utilities').reduce((total, expense) => total + expense.amount, 0).toFixed(2)}`;
    document.getElementById('transportationExpenses').textContent = `$${expenses.filter(expense => expense.category === 'Transportation').reduce((total, expense) => total + expense.amount, 0).toFixed(2)}`;
}