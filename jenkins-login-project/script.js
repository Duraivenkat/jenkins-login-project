function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "admin" && password === "admin123") {

        document.getElementById("message").innerText =
            "Login Successful";

    } else {

        document.getElementById("message").innerText =
            "Invalid Username or Password";
    }
}