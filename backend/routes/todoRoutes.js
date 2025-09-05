import express from 'express';
import TodoController from '../controllers/todoController.js';
import { validateTodoData, validateIdParam, validateCreatorParam } from '../middleware/validation.js';

const router = express.Router();

// Get all todos
router.get('/', TodoController.getAllTodos);

// Get todos by creator
router.get('/creator/:creator', validateCreatorParam, TodoController.getTodosByCreator);

// Get todo by ID
router.get('/:id', validateIdParam, TodoController.getTodoById);

// Create new todo
router.post('/', validateTodoData, TodoController.createTodo);

// Update todo
router.put('/:id', validateIdParam, validateTodoData, TodoController.updateTodo);

// Delete todo
router.delete('/:id', validateIdParam, TodoController.deleteTodo);

export default router;
