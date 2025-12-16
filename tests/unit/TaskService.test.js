// Mock the uuid module before importing Task
jest.mock('uuid', () => ({
  v4: jest.fn(() => 'mocked-uuid-12345')
}));

const TaskService = require('../../src/services/TaskService');
const TaskRepository = require('../../src/repositories/TaskRepository');

describe('TaskService', () => {
  let taskService;
  let mockRepository;

  beforeEach(() => {
    mockRepository = {
      save: jest.fn(),
      getAll: jest.fn(),
      findById: jest.fn(),
      delete: jest.fn()
    };
    taskService = new TaskService(mockRepository);
  });

  describe('addTask', () => {
    it('should create and save a new task', () => {
      const mockTask = { id: '1', title: 'Test Task', description: 'Test Description', status: 'pending' };
      mockRepository.save.mockReturnValue(mockTask);

      const result = taskService.addTask('Test Task', 'Test Description');

      expect(mockRepository.save).toHaveBeenCalledWith(expect.objectContaining({
        title: 'Test Task',
        description: 'Test Description'
      }));
      expect(result).toEqual(expect.objectContaining({
        title: 'Test Task',
        description: 'Test Description'
      }));
    });

    it('should create a task with default description when not provided', () => {
      const mockTask = { id: '1', title: 'Test Task', description: '', status: 'pending' };
      mockRepository.save.mockReturnValue(mockTask);

      const result = taskService.addTask('Test Task');

      expect(mockRepository.save).toHaveBeenCalledWith(expect.objectContaining({
        title: 'Test Task',
        description: ''
      }));
      expect(result).toEqual(expect.objectContaining({
        title: 'Test Task',
        description: ''
      }));
    });
  });

  describe('deleteTask', () => {
    it('should delete an existing task', () => {
      const taskId = '1';
      const existingTask = { id: taskId, title: 'Test Task', description: 'Test Description' };

      mockRepository.findById.mockReturnValue(existingTask);
      mockRepository.delete.mockReturnValue(true);

      const result = taskService.deleteTask(taskId);

      expect(mockRepository.findById).toHaveBeenCalledWith(taskId);
      expect(mockRepository.delete).toHaveBeenCalledWith(taskId);
      expect(result).toBe(true);
    });

    it('should return false when task does not exist', () => {
      const taskId = 'nonexistent';
      mockRepository.findById.mockReturnValue(null);

      const result = taskService.deleteTask(taskId);

      expect(mockRepository.findById).toHaveBeenCalledWith(taskId);
      expect(mockRepository.delete).not.toHaveBeenCalled();
      expect(result).toBe(false);
    });
  });

  describe('updateTask', () => {
    it('should update an existing task', () => {
      const taskId = '1';
      const existingTask = {
        id: taskId,
        title: 'Old Title',
        description: 'Old Description',
        status: 'pending',
        createdAt: '2025-01-01T00:00:00Z'
      };
      const updates = { title: 'New Title', status: 'completed' };
      const expectedUpdatedTask = {
        id: taskId,
        title: 'New Title',
        description: 'Old Description', // Should preserve original description
        status: 'completed',
        createdAt: '2025-01-01T00:00:00Z' // Should preserve original creation date
      };

      mockRepository.findById.mockReturnValue(existingTask);
      mockRepository.save.mockReturnValue(expectedUpdatedTask);

      const result = taskService.updateTask(taskId, updates);

      expect(mockRepository.findById).toHaveBeenCalledWith(taskId);
      expect(mockRepository.save).toHaveBeenCalledWith(expect.objectContaining({
        id: taskId,
        title: 'New Title',
        status: 'completed'
      }));
      expect(result).toEqual(expect.objectContaining({
        id: taskId,
        title: 'New Title',
        status: 'completed'
      }));
    });

    it('should return false when task does not exist', () => {
      const taskId = 'nonexistent';
      mockRepository.findById.mockReturnValue(null);

      const result = taskService.updateTask(taskId, { title: 'New Title' });

      expect(mockRepository.findById).toHaveBeenCalledWith(taskId);
      expect(mockRepository.save).not.toHaveBeenCalled();
      expect(result).toBe(false);
    });
  });

  describe('viewTasks', () => {
    it('should return all tasks from the repository', () => {
      const tasks = [
        { id: '1', title: 'Task 1', description: 'Description 1' },
        { id: '2', title: 'Task 2', description: 'Description 2' }
      ];
      mockRepository.getAll.mockReturnValue(tasks);

      const result = taskService.viewTasks();

      expect(mockRepository.getAll).toHaveBeenCalled();
      expect(result).toEqual(tasks);
    });

    it('should return an empty array when no tasks exist', () => {
      mockRepository.getAll.mockReturnValue([]);

      const result = taskService.viewTasks();

      expect(mockRepository.getAll).toHaveBeenCalled();
      expect(result).toEqual([]);
    });
  });
});
