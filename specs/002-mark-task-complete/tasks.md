# Tasks: Mark Task as Complete

**Input**: Design documents from `specs/002-mark-task-complete/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: Test tasks are included as per the TDD requirement in the project constitution.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Configure the Jest testing framework as decided in `research.md`.

- [x] T001 Install Jest as a dev dependency using `npm install --save-dev jest`.
- [x] T002 Update the `test` script in `package.json` to `"test": "jest"`.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Create the core service layer and initial test file.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [x] T003 Create the initial test file `tests/unit/TaskService.test.js` with a placeholder test suite for the `TaskService`.
- [x] T004 Create the `TaskService.js` file in `src/services/` with a basic class structure that can be instantiated.

**Checkpoint**: Foundation ready - user story implementation can now begin.

---

## Phase 3: User Story 1 - Mark a task as complete (Priority: P1) 🎯 MVP

**Goal**: A user can mark an incomplete task as complete and see the status reflected.

**Independent Test**: Create an incomplete task, toggle its status, and verify it becomes complete.

### Tests for User Story 1 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T005 [P] [US1] In `tests/unit/TaskService.test.js`, write a failing test for `toggleTaskCompletion` that verifies an incomplete task is marked as complete.

### Implementation for User Story 1

- [ ] T006 [US1] In `src/services/TaskService.js`, implement the `toggleTaskCompletion` method to handle marking an incomplete task as complete, making test T005 pass.
- [ ] T007 [US1] In `src/cli/index.js` (or the main CLI entrypoint), add a command (e.g., `mark-complete <taskId>`) that calls `taskService.toggleTaskCompletion`.

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently.

---

## Phase 4: User Story 2 - Mark a task as incomplete (Priority: P1)

**Goal**: A user can re-open a task that was previously marked complete.

**Independent Test**: Create a complete task, toggle its status, and verify it becomes incomplete.

### Tests for User Story 2 ⚠️

- [ ] T008 [P] [US2] In `tests/unit/TaskService.test.js`, write a failing test for `toggleTaskCompletion` that verifies a complete task is marked as incomplete.

### Implementation for User Story 2

- [ ] T009 [US2] In `src/services/TaskService.js`, ensure the `toggleTaskCompletion` method also handles marking a complete task as incomplete, making test T008 pass.
- [ ] T010 [US2] In `src/cli/index.js`, ensure the CLI command accepts the same command for toggling from complete to incomplete.

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently using the same toggle command.

---

## Phase 5: User Story 3 - Handle non-existent task (Priority: P2)

**Goal**: The system provides clear feedback when a user tries to toggle a task that does not exist.

**Independent Test**: Attempt to toggle a task with an invalid ID and verify a "not found" error is handled.

### Tests for User Story 3 ⚠️

- [ ] T011 [P] [US3] In `tests/unit/TaskService.test.js`, write a failing test to ensure `toggleTaskCompletion` throws a specific error (e.g., `TaskNotFoundError`) when the task ID does not exist.

### Implementation for User Story 3

- [ ] T012 [US3] In `src/services/TaskService.js`, add logic to `toggleTaskCompletion` to find the task and throw an error if it's not found, making test T011 pass.
- [ ] T013 [US3] In `src/cli/index.js`, add a `try...catch` block around the service call to handle the `TaskNotFoundError` and display a user-friendly message to the console.

**Checkpoint**: All user stories should now be independently functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final improvements that affect the overall feature.

- [ ] T014 [P] Create or update documentation explaining the new `mark-complete` (or equivalent) CLI command.
- [ ] T015 Review all console output messages for clarity, consistency, and spelling.
- [ ] T016 Run the scenarios in `quickstart.md` to validate the developer experience.

---

## Dependencies & Execution Order

- **Setup (Phase 1)** must complete before all other phases.
- **Foundational (Phase 2)** depends on Setup and blocks all user stories.
- **User Stories (Phases 3-5)** can be implemented sequentially (P1 -> P2 -> P3) after the Foundational phase is complete.
- **Polish (Phase 6)** should be done after all user stories are implemented.

### Parallel Opportunities

- Within each user story, the test task can be written at the same time as the initial placeholder implementation file is created.
- The documentation task T014 can be started in parallel once the CLI command structure is decided.

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1.  Complete Phase 1: Setup
2.  Complete Phase 2: Foundational
3.  Complete Phase 3: User Story 1
4.  **STOP and VALIDATE**: The core feature of marking a task as complete should be working.

### Incremental Delivery

1.  Complete MVP (US1).
2.  Add User Story 2 (toggling back to incomplete).
3.  Add User Story 3 (error handling).
4.  Complete the Polish phase.
