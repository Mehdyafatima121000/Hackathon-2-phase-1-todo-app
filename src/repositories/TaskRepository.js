class TaskRepository {
  constructor() {
    this.tasks = new Map();
  }

  /**
   * Saves a task to the in-memory store.
   * @param {object} task - The task object to save.
   */
  save(task) {
    if (!task || !task.id) {
      throw new Error('Invalid task object. Task must have an id.');
    }
    this.tasks.set(task.id, task);
  }

  /**
   * Retrieves all tasks from the in-memory store.
   * @returns {Array<object>} An array of all task objects.
   */
  getAll() {
    return Array.from(this.tasks.values());
  }

  /**
   * Retrieves a task by its ID.
   * @param {string} id - The ID of the task to retrieve.
   * @returns {object|undefined} The task object if found, otherwise undefined.
   */
  findById(id) {
    return this.tasks.get(id);
  }

  /**
   * Deletes a task by its ID.
   * @param {string} id - The ID of the task to delete.
   * @returns {boolean} True if the task was successfully deleted, false otherwise.
   */
  delete(id) {
    return this.tasks.delete(id);
  }
}

// Export a singleton instance of the repository
module.exports = new TaskRepository();
