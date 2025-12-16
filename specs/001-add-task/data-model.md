# Data Model: Task

**Date**: 2025-12-11
**Context**: This document defines the structure for the core `Task` entity as referenced in the feature specification.

## Entity: Task

Represents a single todo item within the system.

### Attributes

| Attribute | Type | Description | Constraints |
|---|---|---|---|
| `id` | `UUID` | A unique identifier for the task. | Required, System-generated, Immutable |
| `title` | `String` | A brief, descriptive name for the task. | Required, Non-empty |
| `description` | `String` | An optional, more detailed explanation of the task. | Optional |
| `isComplete` | `Boolean` | The current completion status of the task. | Required, Defaults to `false` |

### Relationships

- A `Task` is a root-level entity and has no direct relationships with other entities in this phase.

### State Transitions

The `isComplete` attribute is the only state that can be modified after creation.

1.  **Creation**: A task is created with `isComplete: false`.
