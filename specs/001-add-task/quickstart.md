# Quickstart: Add Task

**Date**: 2025-12-11
**Context**: This guide explains how a developer can use the `TaskService` to add new tasks.

## Prerequisites

- An initialized `TaskRepository`.
- An instance of the `TaskService`.

## Adding a New Task

To add a new task, you will use the `addTask` method from the `TaskService`.

### Step-by-Step Example

1.  **Import and Instantiate**:
    Import the necessary classes and create instances of the repository and service.

    ```javascript
    // Assuming TaskRepository and TaskService are in these locations
    const TaskRepository = require('../repositories/TaskRepository');
    const TaskService = require =('../services/TaskService');

    // The repository is a singleton, so we get the instance
    const taskRepository = TaskRepository.getInstance();
    const taskService = new TaskService(taskRepository);
    ```

2.  **Add a Task**:
    Use the `addTask` method with the task details.

    ```javascript
    try {
      const newTask = taskService.addTask({ title: 'Write documentation', description: 'Complete the quickstart guide.' });
      console.log(`Successfully added task: "${newTask.title}" with ID: ${newTask.id}`);
      // Expected output: Successfully added task: "Write documentation" with ID: <some-uuid>
    } catch (error) {
      console.error(error.message);
    }
    ```

3.  **Handling Errors**:
    If you provide invalid data (e.g., missing title), the service will throw an `InvalidTaskDataError`.

    ```javascript
    try {
      taskService.addTask({ description: 'This task has no title.' }); // Missing title
    } catch (error) {
      console.error(error.message);
      // Expected output: Title is required for a new task.
    }
    ```
