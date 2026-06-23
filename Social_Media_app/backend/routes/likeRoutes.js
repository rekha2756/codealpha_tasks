const express = require("express");
const db = require("../config/db");
const auth = require("../middleware/auth");

const router = express.Router();

/*
Like Post
*/

router.post("/:postId", auth, (req, res) => {

    const userId = req.user.id;
    const postId = req.params.postId;

    const checkQuery =
        "SELECT * FROM likes WHERE user_id=? AND post_id=?";

    db.query(
        checkQuery,
        [userId, postId],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            if (result.length > 0) {
                return res.status(400).json({
                    message: "Already liked"
                });
            }

            db.query(
                "INSERT INTO likes(user_id,post_id) VALUES(?,?)",
                [userId, postId],
                (err) => {

                    if (err) {
                        return res.status(500).json(err);
                    }

                    res.json({
                        message: "Post Liked"
                    });
                }
            );
        }
    );
});

/*
Unlike Post
*/

router.delete("/:postId", auth, (req, res) => {

    db.query(
        "DELETE FROM likes WHERE user_id=? AND post_id=?",
        [req.user.id, req.params.postId],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Post Unliked"
            });
        }
    );
});

/*
Like Count
*/

router.get("/:postId", (req, res) => {

    db.query(
        "SELECT COUNT(*) AS likes FROM likes WHERE post_id=?",
        [req.params.postId],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(result[0]);
        }
    );
});

module.exports = router;