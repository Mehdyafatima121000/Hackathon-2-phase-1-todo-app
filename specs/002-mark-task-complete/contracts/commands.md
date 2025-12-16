# API Contracts: Task Service Commands

This document outlines the command-line interface (CLI) and programmatic contracts for interacting with the `TaskService` to manage task completion status. These contracts ensure clear communication and predictable behavior within the console application.

## `TaskService` Interface

### `toggleTaskCompletion(taskId: string): Promise<Task | null>`

**Description**: Toggles the `isComplete` status of a task identified by `taskId`. If the task is currently complete, it will be marked incomplete, and vice-versa. If the task does not exist, it will return `null`.

**Parameters**:

*   `taskId`: `string`
    *   The unique identifier of the task whose completion status is to be toggled.

**Returns**:

*   `Promise<Task | null>`
    *   A promise that resolves to the updated `Task` object if the task was found and its status toggled successfully.
    *   Resolves to `null` if no task with the given `taskId` was found.

**Errors**:

*   No specific exceptions are expected to be thrown for non-existent tasks; the method returns `null` instead. Other underlying system errors (e.g., file system write errors if persistence fails) may propagate.

### `markTaskComplete(taskId: string): Promise<Task | null>`

**Description**: Explicitly marks a task as complete. If the task is already complete, no action is taken, and the existing task is returned. If the task does not exist, it returns `null`.

**Parameters**:

*   `taskId`: `string`
    *   The unique identifier of the task to mark as complete.

**Returns**:

*   `Promise<Task | null>`
    *   A promise that resolves to the updated `Task` object if the task was found and marked complete successfully.
    *   Resolves to `null` if no task with the given `taskId` was found.

**Errors**:

*   Similar to `toggleTaskCompletion`, `null` is returned for non-existent tasks. Other system errors may propagate.

### `markTaskIncomplete(taskId: string): Promise<Task | null>`

**Description**: Explicitly marks a task as incomplete. If the task is already incomplete, no action is taken, and the existing task is returned. If the task does not exist, it returns `null`.

**Parameters**:

*   `taskId`: `string`
    *   The unique identifier of the task to mark as incomplete.

**Returns**:

*   `Promise<Task | null>`
    *   A promise that resolves to the updated `Task` object if the task was found and marked incomplete successfully.
    *   Resolves to `null` if no task with the given `taskId` was found.

**Errors**:

*   Similar to `toggleTaskCompletion`, `null` is returned for non-existent tasks. Other system errors may propagate.