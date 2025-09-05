import express from "express";
import cors from "cors";
import todoRoutes from "./routes/todoRoutes.js";
import initializeDatabase from "./db/init.js";

const port = process.env.PORT || 3000;
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize database on startup
const startServer = async () => {
  try {
    await initializeDatabase();
    console.log("Database initialized successfully");
  } catch (error) {
    console.error("Failed to initialize database:", error);
    process.exit(1);
  }
};

// Routes
app.use("/api/todos", todoRoutes);

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "TODO API is running",
    timestamp: new Date().toISOString(),
  });
});

// Root endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to TODO Task API",
    endpoints: {
      health: "/health",
      todos: "/api/todos",
      getAllTodos: "GET /api/todos",
      getTodoById: "GET /api/todos/:id",
      createTodo: "POST /api/todos",
      updateTodo: "PUT /api/todos/:id",
      deleteTodo: "DELETE /api/todos/:id",
      getTodosByCreator: "GET /api/todos/creator/:creator",
    },
  });
});

app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint not found",
  });
});

app.use((error, req, res, next) => {
  console.error("Unhandled error:", error);
  res.status(500).json({
    success: false,
    message: "Internal server error",
    error: process.env.NODE_ENV === "development" ? error.message : undefined,
  });
});

startServer().then(() => {
  app.listen(port, () => {
    console.log(`TODO API Server running on port: ${port}`);
    console.log(`Health check: http://localhost:${port}/health`);
    console.log(`API Documentation: http://localhost:${port}/`);
  });
});
