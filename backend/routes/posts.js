const express = require("express");
const router = express.Router();

const Post = require("../models/Post");

// Create Post
router.post("/", async (req, res) => {
    try {
        const post = new Post(req.body);

        await post.save();

        res.status(201).json({
            message: "Post Created Successfully",
            post
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get All Posts
router.get("/", async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 });

        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get Single Post
router.get("/:id", async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post Not Found"
            });
        }

        res.status(200).json(post);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Update Post
router.put("/:id", async (req, res) => {
    try {
        const updatedPost = await Post.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                returnDocument: "after"
            }
        );

        res.status(200).json({
            message: "Post Updated Successfully",
            updatedPost
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Delete Post
router.delete("/:id", async (req, res) => {
    try {
        await Post.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Post Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;