
function getUsers() {
    return JSON.parse(localStorage.getItem("users") || "[]");
}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

function getTransactions() {
    return JSON.parse(localStorage.getItem("transactions") || "{}");
}

function saveTransactions(data) {
    localStorage.setItem("transactions", JSON.stringify(data));
}
