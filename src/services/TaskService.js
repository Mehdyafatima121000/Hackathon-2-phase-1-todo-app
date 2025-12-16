const Task = require('../models/Task');

class TaskService {
  constructor(taskRepository) {
    this.taskRepository = taskRepository;
  }

  /**
   * Adds a new task to the in-memory store
   * @param {string} title - The title of the task (mandatory)
   * @param {string} description - The description of the task (optional)
   * @returns {object} The newly created task object
   */
  addTask(title, description = '') {
    const newTask = new Task({ title, description });
    this.taskRepository.save(newTask);

    console.log(`Task "${newTask.title}" added successfully with ID: ${newTask.id}`);

    return newTask;
  }

  /**
   * Deletes a task by its unique identifier
   * @param {string} taskId - The unique ID of the task to delete
   * @returns {boolean} True if the task was successfully deleted, false otherwise
   */
  deleteTask(taskId) {
    const taskToDelete = this.taskRepository.findById(taskId);

    if (!taskToDelete) {
      console.log(`Task with ID "${taskId}" not found.`);
      return false;
    }

    // Remove the task from the repository
    const deleted = this.taskRepository.delete(taskId);

    if (deleted) {
      console.log(`Task "${taskToDelete.title}" with ID "${taskId}" deleted successfully.`);
      return true;
    } else {
      console.log(`Failed to delete task with ID "${taskId}".`);
      return false;
    }
  }

  /**
   * Updates a task by its unique identifier
   * @param {string} taskId - The unique ID of the task to update
   * @param {Object} updates - Object containing properties to update (title, description, status)
   * @returns {object|false} The updated task object if successful, false otherwise
   */
  updateTask(taskId, updates) {
    const existingTask = this.taskRepository.findById(taskId);

    if (!existingTask) {
      console.log(`Task with ID "${taskId}" not found.`);
      return false;
    }

    // Create an updated task object with new values
    const updatedTaskData = {
      ...existingTask,
      ...updates,
      id: existingTask.id, // Preserve the original ID
      createdAt: existingTask.createdAt // Preserve the original creation date
    };

    // Create a new Task instance with the updated data
    const updatedTask = new Task(updatedTaskData);

    // Save the updated task back to the repository
    this.taskRepository.save(updatedTask);

    console.log(`Task with ID "${taskId}" updated successfully.`);

    return updatedTask;
  }

  /**
   * Retrieves all tasks from the in-memory store
   * @returns {Array<object>} An array of all task objects
   */
  viewTasks() {
    const allTasks = this.taskRepository.getAll();

    if (allTasks.length === 0) {
      console.log("No tasks found.");
    } else {
      console.log(`Retrieved ${allTasks.length} task(s).`);
    }

    return allTasks;
  }
}

module.exports = TaskService;
