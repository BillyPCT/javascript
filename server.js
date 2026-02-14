var express = require('express');
var bodyParser = require('body-parser');
var bcrypt = require('bcrypt');
var db = require('./db');

var app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));


// ================= PAGE ROUTES =================
app.get('/login', (req, res) => {
    res.sendFile(__dirname + '/public/login.html');
});

app.get('/register', (req, res) => {
    res.sendFile(__dirname + '/public/register.html');
});
app.get('/game', (req, res) => {
    res.sendFile(__dirname + '/public/game.html');
});


// ================= REGISTER =================
app.post('/registerproses', async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.send("Data tidak lengkap");
    }

    try {
        const hashPassword = await bcrypt.hash(password, 10);

        const sql = "INSERT INTO user (name, email, password) VALUES ?";
        const values = [[name, email, hashPassword]];

        db.query(sql, [values], function (err, result) {
            if (err) {
                return res.send("Error saat registrasi: " + err.message);
            }

            // 👉 redirect ke login + notifikasi
            res.redirect('/login?success=register');
        });
    } catch (err) {
        res.send("Terjadi kesalahan server");
    }
});


// ================= LOGIN =================
app.post('/loginproses', (req, res) => {
    var { email, password } = req.body;

    var sql = "SELECT * FROM user WHERE email = ?";
    db.query(sql, [email], async (err, result) => {
        if(err) throw err;

        if(result.length === 0){
            return res.send("Email tidak ditemukan");
        }

        var user = result[0];
        var isMatch = await bcrypt.compare(password, user.password);

        if(isMatch){
            res.send(`Login berhasil. Selamat datang ${user.name}`);
        } else {
            res.send("Password salah");
        }
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
