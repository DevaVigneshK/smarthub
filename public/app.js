const API = "http://localhost:5000/api";

async function register() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const res = await fetch(`${API}/auth/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();

    localStorage.setItem("token", data.token);

    window.location = "dashboard.html";
}

async function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    localStorage.setItem("token", data.token);

    window.location = "dashboard.html";
}

async function createPost() {
    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;

    const token = localStorage.getItem("token");

    await fetch(`${API}/posts/create`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ title, description })
    });

    alert("Post Created");
}

function logout() {
    localStorage.removeItem("token");
    window.location = "login.html";
}
