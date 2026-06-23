const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

const router = express.Router();

/* Register */

router.post("/register", async (req, res) => {

    const { username, email, password } = req.body;

    const hashedPassword =
        await bcrypt.hash(password, 10);

    db.query(
        "INSERT INTO users(username,email,password) VALUES(?,?,?)",
        [username, email, hashedPassword],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "User Registered"
            });
        }
    );
});

/* Login */

router.post("/login", (req, res) => {

    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email=?",
        [email],
        async (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            if (result.length === 0) {
                return res.status(400).json({
                    message: "User Not Found"
                });
            }

            const user = result[0];

            const valid =
                await bcrypt.compare(
                    password,
                    user.password
                );

            if (!valid) {
                return res.status(400).json({
                    message: "Wrong Password"
                });
            }

            const token = jwt.sign(
                { id: user.id },
                process.env.JWT_SECRET
            );

            res.json({
                token
            });
        }
    );
});

module.exports = router;