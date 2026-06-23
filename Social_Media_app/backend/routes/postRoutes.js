const express = require("express");
const db = require("../config/db");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth, (req, res) => {

    const { content } = req.body;

    db.query(
        "INSERT INTO posts(user_id,content) VALUES(?,?)",
        [req.user.id, content],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Post Created"
            });
        }
    );
});

router.get("/", (req, res) => {

    const sql = `
    SELECT posts.id,
           posts.content,
           posts.created_at,
           users.username
    FROM posts
    JOIN users
    ON posts.user_id = users.id
    ORDER BY posts.id DESC
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    });
});

module.exports = router;