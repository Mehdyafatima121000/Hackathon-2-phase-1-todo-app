# Data Model: Task Entity

## Task

Represents a single todo item within the system. This entity will be managed by the `TaskRepository` and manipulated by the `TaskService`.

### Fields

*   `id`: `string` (UUID)
    *   **Description**: A unique identifier for the task.
    *   **Constraints**: Must be a valid UUID string. Automatically generated upon task creation.

*   `title`: `string`
    *   **Description**: A brief, descriptive name for the task.
    *   **Constraints**: Required, non-empty string.

*   `description`: `string` (Optional)
    *   **Description**: An optional, more detailed explanation of the task.
    *   **Constraints**: Can be empty.

*   `isComplete`: `boolean`
    *   **Description**: Indicates the current completion status of the task.
    *   **Constraints**: Defaults to `false` (incomplete) upon creation. Can be toggled between `true` and `false`.

### Relationships

*   **None**: The `Task` entity currently stands alone and does not have explicit relationships with other entities within this single-user console application context.