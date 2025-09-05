import TodoModel from '../models/todoModel.js';

class TodoController {
  // Get all todos
  static async getAllTodos(req, res) {
    try {
      const todos = await TodoModel.getAll();
      res.status(200).json({
        success: true,
        data: todos,
        message: 'Todos retrieved successfully'
      });
    } catch (error) {
      console.error('Error in getAllTodos:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve todos',
        error: error.message
      });
    }
  }

  // Get todo by ID
  static async getTodoById(req, res) {
    try {
      const { id } = req.params;
      const todo = await TodoModel.getById(id);
      
      if (!todo) {
        return res.status(404).json({
          success: false,
          message: 'Todo not found'
        });
      }

      res.status(200).json({
        success: true,
        data: todo,
        message: 'Todo retrieved successfully'
      });
    } catch (error) {
      console.error('Error in getTodoById:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve todo',
        error: error.message
      });
    }
  }

  // Create new todo
  static async createTodo(req, res) {
    try {
      const { name, content, remarks, time, date, location, creator } = req.body;

      // Validate required fields
      if (!name || !content || !creator) {
        return res.status(400).json({
          success: false,
          message: 'Name, content, and creator are required fields'
        });
      }

      const todoData = {
        name,
        content,
        remarks: remarks || null,
        time: time || null,
        date: date || null,
        location: location || null,
        creator
      };

      const newTodo = await TodoModel.create(todoData);
      
      res.status(201).json({
        success: true,
        data: newTodo,
        message: 'Todo created successfully'
      });
    } catch (error) {
      console.error('Error in createTodo:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to create todo',
        error: error.message
      });
    }
  }

  // Update todo
  static async updateTodo(req, res) {
    try {
      const { id } = req.params;
      const { name, content, remarks, time, date, location, creator } = req.body;

      // Check if todo exists
      const existingTodo = await TodoModel.getById(id);
      if (!existingTodo) {
        return res.status(404).json({
          success: false,
          message: 'Todo not found'
        });
      }

      // Validate required fields
      if (!name || !content || !creator) {
        return res.status(400).json({
          success: false,
          message: 'Name, content, and creator are required fields'
        });
      }

      const todoData = {
        name,
        content,
        remarks: remarks || null,
        time: time || null,
        date: date || null,
        location: location || null,
        creator
      };

      const updatedTodo = await TodoModel.update(id, todoData);
      
      res.status(200).json({
        success: true,
        data: updatedTodo,
        message: 'Todo updated successfully'
      });
    } catch (error) {
      console.error('Error in updateTodo:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to update todo',
        error: error.message
      });
    }
  }

  // Delete todo
  static async deleteTodo(req, res) {
    try {
      const { id } = req.params;

      // Check if todo exists
      const existingTodo = await TodoModel.getById(id);
      if (!existingTodo) {
        return res.status(404).json({
          success: false,
          message: 'Todo not found'
        });
      }

      const deletedTodo = await TodoModel.delete(id);
      
      res.status(200).json({
        success: true,
        data: deletedTodo,
        message: 'Todo deleted successfully'
      });
    } catch (error) {
      console.error('Error in deleteTodo:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to delete todo',
        error: error.message
      });
    }
  }

  // Get todos by creator
  static async getTodosByCreator(req, res) {
    try {
      const { creator } = req.params;
      const todos = await TodoModel.getByCreator(creator);
      
      res.status(200).json({
        success: true,
        data: todos,
        message: `Todos for creator '${creator}' retrieved successfully`
      });
    } catch (error) {
      console.error('Error in getTodosByCreator:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve todos by creator',
        error: error.message
      });
    }
  }
}

export default TodoController;
