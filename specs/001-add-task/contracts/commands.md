# Command Contracts

**Date**: 2025-12-11
**Context**: This document defines the programmatic contracts for the service layer, which will be consumed by the CLI. These functions represent the "API" for the application's business logic.

## TaskService

### `addTask(taskData: { title: String, description?: String }): Task`

Adds a new task to the system.

- **Parameters**:
  - `taskData` (`Object`): An object containing the task details.
    - `title` (`String`): The title of the task. (Required)
    - `description` (`String`): An optional description for the task.
- **Returns**:
  - `Task`: The newly created task object, including its generated `id` and `isComplete: false`.
- **Throws**:
  - `InvalidTaskDataError`: If `taskData` is missing required fields (e.g., `title` is empty).

### Example Usage

```javascript
const taskService = new TaskService();

try {
  const newTask = taskService.addTask({ title: 'Buy groceries', description: 'Milk, bread, eggs.' });
  console.log(`Added task with ID: ${newTask.id} and title: "${newTask.title}".`);
} catch (error) {
  if (error instanceof InvalidTaskDataError) {
    console.error(error.message);
  }
}
```
