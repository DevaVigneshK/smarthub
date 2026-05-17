const Post = require("../models/Post");

exports.createPost = async (req, res) => {
    try {
        const post = await Post.create({
            user: req.user.id,
            title: req.body.title,
            description: req.body.description
        });

        res.status(201).json(post);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.getPosts = async (req, res) => {
    try {
        const posts = await Post.find().populate("user", "name");
        res.json(posts);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
