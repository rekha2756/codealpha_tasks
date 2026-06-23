const express = require("express");
const db = require("../config/db");
const auth = require("../middleware/auth");

const router = express.Router();

/* Create Task */

router.post("/", auth, (req, res) => {

    const {
        project_id,
        title,
        description
    } = req.body;

    db.query(
        `INSERT INTO tasks
        (project_id,title,description)
        VALUES(?,?,?)`,
        [
            project_id,
            title,
            description
        ],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Task Created"
            });
        }
    );
});

/* Get Tasks By Project */

router.get("/:projectId", auth, (req, res) => {

    db.query(
        "SELECT * FROM tasks WHERE project_id=?",
        [req.params.projectId],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(result);
        }
    );
});

/* Update Task Status */

router.put("/:id", auth, (req, res) => {

    const { status } = req.body;

    db.query(
        "UPDATE tasks SET status=? WHERE id=?",
        [status, req.params.id],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Task Updated"
            });
        }
    );
});

module.exports = router;