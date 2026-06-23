const express = require("express");
const db = require("../config/db");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/:id", auth, (req, res) => {

    db.query(
        "INSERT INTO followers(follower_id,following_id) VALUES(?,?)",
        [
            req.user.id,
            req.params.id
        ],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "User Followed"
            });
        }
    );
});

module.exports = router;