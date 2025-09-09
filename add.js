
let balance = document.getElementById("balance");
let income = document.getElementById("income");
let expense = document.getElementById("expense");
let transactionList = document.getElementById("transaction-list");
let form = document.getElementById("transaction-form");
let text = document.getElementById("text");
let amount = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (text.value.trim() === "" || amount.value.trim() === "") {
        alert("⚠️ Please enter description and amount!");
        return;
    }

    let transaction = {
        id: Date.now(),
        text: text.value,
        amount: +amount.value
    };

    transactions.push(transaction);

    updateLocalStorage();
    addTransactionToDOM(transaction);
    updateBalance();

    text.value = "";
    amount.value = "";
});

function addTransactionToDOM(transaction) {
    const li = document.createElement("li");

    li.classList.add(transaction.amount > 0 ? "income-item" : "expense-item");

    li.innerHTML = `
        ${transaction.text}
        <span>${transaction.amount > 0 ? "+" : "-"} PKR ${Math.abs(transaction.amount)}</span>
        <button class="delete-btn" onclick="deleteTransaction(${transaction.id})">❌</button>
    `;

    transactionList.appendChild(li);
}

function deleteTransaction(id) {
    transactions = transactions.filter(txn => txn.id !== id);
    updateLocalStorage();
    init();
}

function updateBalance() {
    const amounts = transactions.map(txn => txn.amount);

    const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);

    const incomeTotal = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => acc + item, 0)
        .toFixed(2);

    const expenseTotal = (
        amounts.filter(item => item < 0).reduce((acc, item) => acc + item, 0) * -1
    ).toFixed(2);

    balance.innerHTML = `PKR ${total}`;
    income.innerHTML = `PKR ${incomeTotal}`;
    expense.innerHTML = `PKR ${expenseTotal}`;
}

function updateLocalStorage() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function init() {
    transactionList.innerHTML = "";
    transactions.forEach(addTransactionToDOM);
    updateBalance();
}

init();