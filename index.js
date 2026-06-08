// index.js - Código vulnerable para Snyk

const express = require("express");
const app = express();
const { exec } = require("child_process");

// 🔴 Credencial hardcodeada
const passwordDB = "admin123";
const apiKey = "SECRET_API_KEY_123456";

// 🔴 Simulación conexión DB vulnerable
function getUser(username) {
    // 🔴 SQL Injection
    const query = "SELECT * FROM users WHERE username = '" + username + "'";
    console.log(query);
    return query;
}

// 🔴 Endpoint vulnerable
app.get("/user", (req, res) => {
    const user = req.query.user;

    // 🔴 SQL Injection
    const data = getUser(user);

    res.send(data);
});

// 🔴 Command Injection
app.get("/ping", (req, res) => {
    const host = req.query.host;

    exec("ping " + host, (err, stdout, stderr) => {
        res.send(stdout);
    });
});

// 🔴 XSS (Cross Site Scripting)
app.get("/welcome", (req, res) => {
    const name = req.query.name;

    res.send("<h1>Bienvenido " + name + "</h1>");
});

// 🔴 Uso inseguro de eval
function ejecutarCodigo(input) {
    eval(input);
}

// 🔴 Weak random
function generarToken() {
    return Math.random().toString(36).substring(2);
}

// 🔴 Información sensible en logs
console.log("Password DB:", passwordDB);

// 🔴 Falta de validación de entrada
function procesarPago(monto) {
    if (monto > 1000) {
        console.log("Pago grande aprobado");
    }
}

// 🔴 Código duplicado
console.log("Inicio sistema");
console.log("Inicio sistema");

app.listen(3000, () => {
    console.log("Servidor corriendo...");
});