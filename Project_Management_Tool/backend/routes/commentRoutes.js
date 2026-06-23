const express = require("express");
const db = require("../config/db");
const auth = require("../middleware/auth");

const router = express.Router();

/* Add Comment */

router.post("/", auth, (req, res) => {

    const {
        task_id,
        comment
    } = req.body;

    db.query(
        `INSERT INTO comments
        (task_id,user_id,comment)
        VALUES(?,?,?)`,
        [
            task_id,
            req.user.id,
            comment
        ],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Comment Added"
            });
        }
    );
});

/* Get Comments */

router.get("/:taskId", auth, (req, res) => {

    db.query(
        "SELECT * FROM comments WHERE task_id=?",
        [req.params.taskId],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(result);
        }
    );
});

module.exports = router;