const { v4: uuidv4 } = require('uuid');

class Task {
  /**
   * Creates a new Task instance.
   * @param {Object} options - Options for creating a task
   * @param {string} options.title - The title of the task (mandatory)
   * @param {string} [options.description=''] - The description of the task (optional)
   * @param {string} [options.status='pending'] - The status of the task (defaults to 'pending')
   * @param {string} [options.id] - The unique ID of the task (auto-generated if not provided)
   */
  constructor({ title, description = '', status = 'pending', id } = {}) {
    if (!title) {
      throw new Error('Task title is mandatory');
    }

    this.id = id || uuidv4(); // Generate UUID if not provided
    this.title = title;
    this.description = description;
    this.status = status;
    this.createdAt = new Date().toISOString();
  }
}

module.exports = Task;