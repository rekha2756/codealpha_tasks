const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

const router = express.Router();

router.post("/register", (req, res) => {

    const { username, email, password } = req.body;

    const hashedPassword =
        bcrypt.hashSync(password, 10);

    const sql =
        "INSERT INTO users(username,email,password) VALUES(?,?,?)";

    db.query(
        sql,
        [username, email, hashedPassword],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "User Registered Successfully"
            });
        }
    );
});

router.post("/login", (req, res) => {

    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email=?",
        [email],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            if (result.length === 0) {
                return res.status(404).json({
                    message: "User Not Found"
                });
            }

            const user = result[0];

            const validPassword =
                bcrypt.compareSync(
                    password,
                    user.password
                );

            if (!validPassword) {
                return res.status(401).json({
                    message: "Wrong Password"
                });
            }

            const token = jwt.sign(
                { id: user.id },
                process.env.JWT_SECRET,
                { expiresIn: "1d" }
            );

            res.json({
                token,
                username: user.username
            });
        }
    );
});

module.exports = router;