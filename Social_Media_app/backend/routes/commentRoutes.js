const express = require("express");
const db = require("../config/db");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/:postId", auth, (req, res) => {

    const { comment } = req.body;

    db.query(
        "INSERT INTO comments(post_id,user_id,comment) VALUES(?,?,?)",
        [
            req.params.postId,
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

module.exports = router;