document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    var username = document.getElementById("user").value;
    var password = document.getElementById("pass").value;
    var mensaje = document.getElementById("Mensaje");

    if (username === "mari" && password === "123") {
        window.location.href = "admin.html?nombre=" + username;
    } else {
        alert("Usuario incorrecto");
    }
});

const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav-menu");

toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
});





