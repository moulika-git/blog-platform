const express = require("express");
const router = express.Router();

const Comment = require("../models/Comment");

// Add Comment
router.post("/", async (req, res) => {

    try {

        const comment = new Comment(req.body);

        await comment.save();

        res.status(201).json({
            message: "Comment Added Successfully",
            comment
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

// Get Comments by Post Id
router.get("/:postId", async (req, res) => {

    try {

        const comments = await Comment.find({
            postId: req.params.postId
        }).sort({
            createdAt: -1
        });

        res.status(200).json(comments);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

module.exports = router;