# Quickstart: Mark Task as Complete Feature

This quickstart guide provides a brief overview of how to interact with the "Mark Task as Complete" feature within the console application.

## Prerequisites

*   Node.js (LTS version recommended)
*   Project dependencies installed (`npm install`)

## How to Use

The "Mark Task as Complete" functionality will be exposed via a command-line interface (CLI) or through direct programmatic calls to the `TaskService`.

### CLI Usage (Conceptual - actual command may vary)

Assuming a CLI entry point (e.g., `cli.js` or an `index.js` that parses arguments), the commands might look like this:

*   **Toggle task completion status**:
    ```bash
    node cli.js task toggle <taskId>
    ```
    *Example*: `node cli.js task toggle 123e4567-e89b-12d3-a456-426614174000`

*   **Mark task as complete**:
    ```bash
    node cli.js task complete <taskId>
    ```
    *Example*: `node cli.js task complete 123e4567-e89b-12d3-a456-426614174000`

*   **Mark task as incomplete**:
    ```bash
    node cli.js task incomplete <taskId>
    ```
    *Example*: `node cli.js task incomplete 123e4567-e89b-12d3-a456-426614174000`

### Programmatic Usage (JavaScript)

You can also interact with the `TaskService` directly within your Node.js application:

```javascript
// Assuming TaskService is properly imported and instantiated
import { TaskService } from './src/services/TaskService'; // Adjust path as necessary

const taskService = new TaskService(); // Or inject a repository

// To toggle a task's completion status
async function exampleToggleTask() {
    const taskId = 'your-task-id-here';
    const updatedTask = await taskService.toggleTaskCompletion(taskId);
    if (updatedTask) {
        console.log(`Task ${updatedTask.id} status toggled to: ${updatedTask.isComplete}`);
    } else {
        console.log(`Task with ID ${taskId} not found.`);
    }
}

// To mark a task as complete
async function exampleMarkComplete() {
    const taskId = 'another-task-id';
    const completedTask = await taskService.markTaskComplete(taskId);
    if (completedTask) {
        console.log(`Task ${completedTask.id} marked complete.`);
    } else {
        console.log(`Task with ID ${taskId} not found.`);
    }
}

// To mark a task as incomplete
async function exampleMarkIncomplete() {
    const taskId = 'yet-another-task-id';
    const incompleteTask = await taskService.markTaskIncomplete(taskId);
    if (incompleteTask) {
        console.log(`Task ${incompleteTask.id} marked incomplete.`);
    } else {
        console.log(`Task with ID ${taskId} not found.`);
    }
}

// Call the examples
// exampleToggleTask();
// exampleMarkComplete();
// exampleMarkIncomplete();

```

## Next Steps

*   Refer to `plan.md` for detailed architectural decisions.
*   Refer to `data-model.md` for the Task entity structure.
*   Refer to `contracts/commands.md` for the `TaskService` interface definitions.