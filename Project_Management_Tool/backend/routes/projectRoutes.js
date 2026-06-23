const express = require("express");
const db = require("../config/db");
const auth = require("../middleware/auth");

const router = express.Router();

/* Create Project */

router.post("/", auth, (req, res) => {

    const { name, description } = req.body;

    db.query(
        "INSERT INTO projects(name,description,owner_id) VALUES(?,?,?)",
        [
            name,
            description,
            req.user.id
        ],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Project Created"
            });
        }
    );
});

/* Get Projects */

router.get("/", auth, (req, res) => {

    db.query(
        "SELECT * FROM projects",
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(result);
        }
    );
});

module.exports = router;