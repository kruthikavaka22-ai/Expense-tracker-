
if (sessionStorage.getItem("adminLoggedIn") !== "true") {
    window.location.href = "adminlogin.html";
}

// Display dashboard details
function refreshAdmin() {

    let users = getUsers();
    let sessions = getSessions();
    let transactions = getTransactions();

    // Find currently active users
    let active = {};

    Object.keys(sessions).forEach(function(id) {
        if (Date.now() - sessions[id].time < 30000) {
            active[id] = sessions[id];
        }
    });

    saveSessions(active);

    // Calculate login count
    let totalLogins = 0;

    users.forEach(function(user) {
        totalLogins += user.loginCount || 0;
    });

    // Calculate transactions
    let count = 0;

    Object.values(transactions).forEach(function(list) {
        count += list.length;
    });

    document.getElementById("totalUsers").innerText = users.length;
    document.getElementById("activeUsers").innerText =
        Object.keys(active).length;
    document.getElementById("totalLogins").innerText = totalLogins;
    document.getElementById("totalTransactions").innerText = count;

    // Display users
    let output = document.getElementById("userList");
    output.innerHTML = "";

    users.forEach(function(user) {

        let div = document.createElement("div");
        div.className = "item";

        let details = document.createElement("p");

        details.textContent =
            "Name: " + user.name +
            " | Username: " + user.username +
            " | Login Count: " + (user.loginCount || 0);

        let btn = document.createElement("button");
        btn.innerText = "Delete User";
        btn.className = "delete";

        btn.onclick = function() {
            deleteUser(user.username);
        };

        div.appendChild(details);
        div.appendChild(btn);
        output.appendChild(div);
    });
}

// Delete a user
function deleteUser(username) {

    if (!confirm("Are you sure you want to delete this user?")) {
        return;
    }

    let users = getUsers();
    users = users.filter(user => user.username !== username);

    saveUsers(users);

    // Delete user's transactions
    let transactions = getTransactions();
    delete transactions[username];
    saveTransactions(transactions);

    // Delete user's sessions
    let sessions = getSessions();

    Object.keys(sessions).forEach(function(id) {
        if (sessions[id].username === username) {
            delete sessions[id];
        }
    });

    saveSessions(sessions);

    alert("User deleted successfully");
    refreshAdmin();
}

// Save website changes
function saveWebsite() {

    let settings = {
        title: document.getElementById("siteTitle").value,
        tagline: document.getElementById("siteTagline").value,
        color: document.getElementById("siteColor").value,
        notice: document.getElementById("siteNotice").value
    };

    if (!settings.title || !settings.tagline) {
        alert("Enter website name and tagline");
        return;
    }

    localStorage.setItem("websiteSettings",
                         JSON.stringify(settings));

    alert("Website updated successfully!");
}

// Load existing website settings
function loadWebsite() {

    let settings = JSON.parse(
        localStorage.getItem("websiteSettings") || "null"
    );

    if (settings) {
        document.getElementById("siteTitle").value = settings.title;
        document.getElementById("siteTagline").value = settings.tagline;
        document.getElementById("siteColor").value = settings.color;
        document.getElementById("siteNotice").value = settings.notice;
    } else {
        document.getElementById("siteTitle").value = "Expense Tracker";
        document.getElementById("siteTagline").value =
            "Manage your money smartly and easily!";
        document.getElementById("siteColor").value = "#eef2ff";
        document.getElementById("siteNotice").value = "";
    }
}

refreshAdmin();
loadWebsite();

setInterval(refreshAdmin, 5000);
