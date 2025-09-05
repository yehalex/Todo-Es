import TodoModel from '../models/todoModel.js';

// Wait for database connection
const waitForDatabase = async (maxRetries = 30, delay = 1000) => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      await TodoModel.testConnection();
      console.log('Database connection established');
      return;
    } catch (error) {
      console.log(`Database connection attempt ${i + 1}/${maxRetries} failed. Retrying in ${delay}ms...`);
      if (i === maxRetries - 1) {
        throw new Error(`Failed to connect to database after ${maxRetries} attempts: ${error.message}`);
      }
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
};

// Initialize database tables
export const initializeDatabase = async () => {
  try {
    console.log('Waiting for database connection...');
    await waitForDatabase();
    
    console.log('Initializing database...');
    await TodoModel.createTable();
    console.log('Database initialization completed successfully');
  } catch (error) {
    console.error('Database initialization failed:', error);
    throw error;
  }
};

export default initializeDatabase;
