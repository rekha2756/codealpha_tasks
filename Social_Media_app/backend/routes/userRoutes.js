const express = require("express");
const db = require("../config/db");
const auth = require("../middleware/auth");

const router = express.Router();

/*
Get Logged In User Profile
*/

router.get("/profile", auth, (req, res) => {

    const sql = `
    SELECT id,
           username,
           email,
           bio,
           created_at
    FROM users
    WHERE id = ?
    `;

    db.query(
        sql,
        [req.user.id],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(result[0]);
        }
    );
});

/*
Update Profile
*/

router.put("/profile", auth, (req, res) => {

    const { bio } = req.body;

    db.query(
        "UPDATE users SET bio=? WHERE id=?",
        [bio, req.user.id],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Profile Updated"
            });
        }
    );
});

module.exports = router;