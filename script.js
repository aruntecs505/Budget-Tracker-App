let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("transactionList");
const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");
const balance = document.getElementById("balance");
const filter = document.getElementById("filter");

let chart;

addBtn.addEventListener("click", addTransaction);
filter.addEventListener("change", renderTransactions);

function addTransaction() {
    if (description.value === "" || amount.value === "") {
        alert("Please fill all fields");
        return;
    }

    const transaction = {
        id: Date.now(),
        description: description.value,
        amount: parseFloat(amount.value),
        type: type.value
    };

    transactions.push(transaction);
    updateLocalStorage();
    renderTransactions();
    clearFields();
}

function renderTransactions() {
    list.innerHTML = "";
    const selectedFilter = filter.value;

    const filtered = transactions.filter(t => 
        selectedFilter === "all" || t.type === selectedFilter
    );

    filtered.forEach(t => {
        const li = document.createElement("li");
        li.classList.add(t.type);

        li.innerHTML = `
            ${t.description} - ₹${t.amount}
            <button class="delete-btn" onclick="deleteTransaction(${t.id})">X</button>
        `;

        list.appendChild(li);
    });

    calculateTotals();
}

function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    updateLocalStorage();
    renderTransactions();
}

function calculateTotals() {
    const income = transactions
        .filter(t => t.type === "income")
        .reduce((acc, t) => acc + t.amount, 0);

    const expense = transactions
        .filter(t => t.type === "expense")
        .reduce((acc, t) => acc + t.amount, 0);

    totalIncome.textContent = income;
    totalExpense.textContent = expense;
    balance.textContent = income - expense;

    updateChart(income, expense);
}

function updateLocalStorage() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function clearFields() {
    description.value = "";
    amount.value = "";
}

function updateChart(income, expense) {
    const ctx = document.getElementById("chart").getContext("2d");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: ["Income", "Expense"],
            datasets: [{
                data: [income, expense],
                backgroundColor: ["green", "red"]
            }]
        }
    });
}

renderTransactions();
