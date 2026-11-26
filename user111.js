
let currentUser = sessionStorage.getItem("currentUser");

if (!currentUser) {
    window.location.href = "userlogin1.html";
} else {

    document.getElementById("welcome").innerText =
        "Welcome, " + currentUser;

    loadTransactions();
}

function addIncome() {

    let amount = Number(document.getElementById("incomeAmount").value);
    let category = document.getElementById("incomeCategory").value.trim();

    if (amount <= 0 || !Number.isFinite(amount) || category === "") {
        alert("Enter valid income details");
        return;
    }

    saveTransaction("Income", amount, category);

    document.getElementById("incomeAmount").value = "";
    document.getElementById("incomeCategory").value = "";

    alert("Income added successfully!");
    loadTransactions();
}

function addExpense() {

    let amount = Number(document.getElementById("expenseAmount").value);
    let category = document.getElementById("expenseCategory").value;

    if (amount <= 0 || !Number.isFinite(amount) || category === "") {
        alert("Enter valid expense details");
        return;
    }

    let data = getTransactions();
    let list = data[currentUser] || [];

    let income = 0;
    let expense = 0;

    list.forEach(function(t) {
        if (t.type === "Income") {
            income += t.amount;
        } else {
            expense += t.amount;
        }
    });

    if (amount > income - expense) {
        alert("Insufficient balance! Add income first.");
        return;
    }

    saveTransaction("Expense", amount, category);

    document.getElementById("expenseAmount").value = "";
    document.getElementById("expenseCategory").value = "";

    alert("Expense added successfully!");
    loadTransactions();
}

function saveTransaction(type, amount, category) {

    let data = getTransactions();

    if (!data[currentUser]) {
        data[currentUser] = [];
    }

    data[currentUser].push({
        type: type,
        amount: amount,
        category: category,
        date: new Date().toLocaleDateString()
    });

    saveTransactions(data);
}

function loadTransactions() {

    let data = getTransactions();
    let list = data[currentUser] || [];

    let income = 0;
    let expense = 0;

    let output = document.getElementById("transactions");
    output.innerHTML = "";

    list.forEach(function(t, index) {

        if (t.type === "Income") {
            income += t.amount;
        } else {
            expense += t.amount;
        }

        let div = document.createElement("div");
        div.className = "item";

        div.innerHTML =
            "<p>" + t.category + " - " + t.type +
            " - ₹" + t.amount + " - " + t.date + "</p>";

        let btn = document.createElement("button");
        btn.innerText = "Delete";

        btn.onclick = function() {
            deleteTransaction(index);
        };

        div.appendChild(btn);
        output.appendChild(div);
    });

    document.getElementById("income").innerText = income;
    document.getElementById("expense").innerText = expense;
    document.getElementById("balance").innerText = income - expense;
}

function deleteTransaction(index) {

    if (!confirm("Delete this transaction?")) {
        return;
    }

    let data = getTransactions();

    data[currentUser].splice(index, 1);

    saveTransactions(data);
    loadTransactions();
}
