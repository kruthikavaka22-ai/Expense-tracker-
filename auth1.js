
function signup() {

    let name = document.getElementById("name").value.trim();
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value;

    if (name === "" || username === "" || password === "") {
        alert("Please fill all details");
        return;
    }

    let users = getUsers();

    let exists = users.find(u => u.username === username);

    if (exists) {
        alert("Username already exists");
        return;
    }

    users.push({
        name: name,
        username: username,
        password: password
    });

    saveUsers(users);

    alert("Registration successful!");

    window.location.href = "userlogin1.html";
}

function userLogin() {

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value;

    let users = getUsers();

    let user = users.find(u =>
        u.username === username && u.password === password
    );

    if (user) {

        sessionStorage.setItem("currentUser", username);

        window.location.href = "userdashboard1.html";

    } else {
        alert("Invalid username or password");
    }
}

function logout() {

    sessionStorage.removeItem("currentUser");

    window.location.href = "index1.html";
}
