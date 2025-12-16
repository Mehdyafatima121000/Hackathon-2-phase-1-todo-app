# Data Model for Todo Application

## Task Entity

This entity represents a single ToDo item.

### Attributes:

*   **`id`**: `String`
    *   **Description**: A unique identifier for the task.
    *   **Constraints**: Must be unique, non-null.
    *   **Example**: `1a2b3c4d-5e6f-7890-1234-567890abcdef`

*   **`title`**: `String`
    *   **Description**: The main description or title of the task.
    *   **Constraints**: Non-null, minimum length 1 character, maximum length 255 characters.
    *   **Example**: `"Buy groceries"`

*   **`completed`**: `Boolean`
    *   **Description**: Indicates whether the task has been completed.
    *   **Constraints**: Non-null.
    *   **Default Value**: `false`
    *   **Example**: `true`

*   **`createdAt`**: `DateTime`
    *   **Description**: The timestamp when the task was created.
    *   **Constraints**: Non-null, automatically generated on creation.
    *   **Example**: `2025-12-11T10:00:00Z`

*   **`updatedAt`**: `DateTime`
    *   **Description**: The timestamp when the task was last updated.
    *   **Constraints**: Non-null, automatically updated on modification.
    *   **Example**: `2025-12-11T10:30:00Z`

### Relationships:

*   (None for a simple single-entity Todo application)

### Example Task Object:

```json
{
  "id": "1a2b3c4d-5e6f-7890-1234-567890abcdef",
  "title": "Walk the dog",
  "completed": false,
  "createdAt": "2025-12-11T09:30:00Z",
  "updatedAt": "2025-12-11T09:30:00Z"
}
```
