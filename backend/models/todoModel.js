import { database as pool } from '../config/index.js';

class TodoModel {
  static async createTable() {
    const query = `
      CREATE TABLE IF NOT EXISTS todos (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        content TEXT NOT NULL,
        remarks TEXT,
        time TIME,
        date DATE,
        location VARCHAR(255),
        creator VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    try {
      await pool.query(query);
      console.log('Todos table created successfully');
    } catch (error) {
      console.error('Error creating todos table:', error);
      throw error;
    }
  }

  // Get all todos
  static async getAll() {
    const query = 'SELECT * FROM todos ORDER BY created_at DESC';
    try {
      const result = await pool.query(query);
      return result.rows;
    } catch (error) {
      console.error('Error fetching todos:', error);
      throw error;
    }
  }

  // Get todo by ID
  static async getById(id) {
    const query = 'SELECT * FROM todos WHERE id = $1';
    try {
      const result = await pool.query(query, [id]);
      return result.rows[0];
    } catch (error) {
      console.error('Error fetching todo by ID:', error);
      throw error;
    }
  }

  // Create new todo
  static async create(todoData) {
    const { name, content, remarks, time, date, location, creator } = todoData;
    const query = `
      INSERT INTO todos (name, content, remarks, time, date, location, creator)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `;
    
    try {
      const result = await pool.query(query, [name, content, remarks, time, date, location, creator]);
      return result.rows[0];
    } catch (error) {
      console.error('Error creating todo:', error);
      throw error;
    }
  }

  // Update todo
  static async update(id, todoData) {
    const { name, content, remarks, time, date, location, creator } = todoData;
    const query = `
      UPDATE todos 
      SET name = $1, content = $2, remarks = $3, time = $4, date = $5, location = $6, creator = $7, updated_at = CURRENT_TIMESTAMP
      WHERE id = $8
      RETURNING *
    `;
    
    try {
      const result = await pool.query(query, [name, content, remarks, time, date, location, creator, id]);
      return result.rows[0];
    } catch (error) {
      console.error('Error updating todo:', error);
      throw error;
    }
  }

  // Delete todo
  static async delete(id) {
    const query = 'DELETE FROM todos WHERE id = $1 RETURNING *';
    try {
      const result = await pool.query(query, [id]);
      return result.rows[0];
    } catch (error) {
      console.error('Error deleting todo:', error);
      throw error;
    }
  }

  // Get todos by creator
  static async getByCreator(creator) {
    const query = 'SELECT * FROM todos WHERE creator = $1 ORDER BY created_at DESC';
    try {
      const result = await pool.query(query, [creator]);
      return result.rows;
    } catch (error) {
      console.error('Error fetching todos by creator:', error);
      throw error;
    }
  }

  // Test database connection
  static async testConnection() {
    const query = 'SELECT 1';
    try {
      await pool.query(query);
    } catch (error) {
      throw error;
    }
  }
}

export default TodoModel;
