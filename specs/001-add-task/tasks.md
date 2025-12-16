---

description: "Task list for Add Task feature implementation"
---

# Tasks: Add Task

**Input**: Design documents from `/specs/001-add-task/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: This feature implicitly requires testing as per the project constitution (TDD principle).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Install Jest and configure testing environment (add to `package.json`).
- [ ] T002 Create `src/models/Task.js` to define the Task entity based on `data-model.md`.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T003 Ensure `src/repositories/TaskRepository.js` exists, implements a singleton pattern, and provides in-memory storage for tasks. If it doesn't exist, create it.
- [ ] T004 Implement `InvalidTaskDataError` custom error class in `src/errors/InvalidTaskDataError.js`.

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Add a New Task (Priority: P1) 🎯 MVP

**Goal**: As a user, I want to add a new task so I can keep track of things to do.

**Independent Test**: The user can successfully invoke the task addition process and observe a confirmation message.

### Tests for User Story 1 (REQUIRED as per TDD principle) ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T005 [P] [US1] Create `tests/unit/TaskService.test.js` to verify `addTask` method, including successful task addition and `InvalidTaskDataError` handling.

### Implementation for User Story 1

- [ ] T006 [US1] Implement `addTask` method in `src/services/TaskService.js`. This method should validate input, throw `InvalidTaskDataError` if the title is missing, generate a UUID for the task, set `isComplete` to `false`, and use `TaskRepository` to store the new task.
- [ ] T007 [US1] Update `src/cli/index.js` to expose an "add task" command. This command should parse user input, call `TaskService.addTask`, and display a confirmation message or error.

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T008 Update `package.json` to include a `test` script: `"test": "jest"`.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories

### Within Each User Story

- Tests (if included) MUST be written and FAIL before implementation
- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel (T005 is marked [P])
- Different user stories can be worked on in parallel by different team members (N/A for single user story)

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together:
- [ ] T005 [P] [US1] Create `tests/unit/TaskService.test.js` to verify `addTask` method, including successful task addition and `InvalidTaskDataError` handling.

# No parallel implementation tasks within this story for now.
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery (N/A for single user story)

### Parallel Team Strategy (N/A for single user story)

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
