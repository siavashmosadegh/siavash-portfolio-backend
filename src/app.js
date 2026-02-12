// src/app.js
const express = require("express");
const bodyParser = require("body-parser");

// Import Routes
const postRoutes = require("./routes/post.routes");

// Import Repository & Service
const PostgresPostRepository = require("./repositories/postgresPost.repository");
const PostService = require("./services/post.service");

// Dependency Injection (SOLID-friendly)
const postService = new PostService(PostgresPostRepository);

// Inject service into controller
const PostController = require("./controllers/post.controller")(postService);

const app = express();

// Middleware
app.use(bodyParser.json());

// Mount routes and inject controller
app.use("/posts", postRoutes(PostController));

// Health check (optional)
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

module.exports = app;