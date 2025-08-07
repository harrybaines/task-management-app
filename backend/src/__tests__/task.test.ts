import request from 'supertest';
import app from '../app';
import { TaskModel } from '@/models/task.model';

describe('Task API', () => {
  describe('POST /api/tasks', () => {
    it('should create a new task with valid data', async () => {
      const taskData = {
        title: 'Test Task',
        description: 'Test Description',
        status: 'PENDING',
        dueDate: new Date().toISOString(),
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe(taskData.title);
      expect(response.body.data.description).toBe(taskData.description);
      expect(response.body.data.status).toBe(taskData.status);
    });

    it('should reject task creation without title', async () => {
      const taskData = {
        description: 'Test Description',
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Validation failed');
    });

    it('should create task with minimal data', async () => {
      const taskData = {
        title: 'Minimal Task',
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe(taskData.title);
      expect(response.body.data.status).toBe('PENDING');
    });
  });

  describe('GET /api/tasks', () => {
    beforeEach(async () => {
      // Create test tasks
      await TaskModel.create({
        title: 'Task 1',
        description: 'Description 1',
        status: 'PENDING',
      });
      await TaskModel.create({
        title: 'Task 2',
        description: 'Description 2',
        status: 'COMPLETED',
      });
    });

    it('should get all tasks', async () => {
      const response = await request(app)
        .get('/api/tasks')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(2);
      expect(response.body.pagination.totalItems).toBe(2);
    });

    it('should filter tasks by status', async () => {
      const response = await request(app)
        .get('/api/tasks?status=PENDING')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(1);
      expect(response.body.data[0].status).toBe('PENDING');
    });

    it('should sort tasks by title', async () => {
      const response = await request(app)
        .get('/api/tasks?sortBy=title&sortOrder=asc')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data[0].title).toBe('Task 1');
      expect(response.body.data[1].title).toBe('Task 2');
    });
  });

  describe('GET /api/tasks/:id', () => {
    let taskId: string;

    beforeEach(async () => {
      const task = await TaskModel.create({
        title: 'Test Task',
        description: 'Test Description',
        status: 'PENDING',
      });
      taskId = task.id;
    });

    it('should get task by id', async () => {
      const response = await request(app)
        .get(`/api/tasks/${taskId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(taskId);
      expect(response.body.data.title).toBe('Test Task');
    });

    it('should return 404 for non-existent task', async () => {
      const response = await request(app)
        .get('/api/tasks/non-existent-id')
        .expect(400); // Validation error for invalid CUID

      expect(response.body.success).toBe(false);
    });
  });

  describe('PUT /api/tasks/:id', () => {
    let taskId: string;

    beforeEach(async () => {
      const task = await TaskModel.create({
        title: 'Original Task',
        description: 'Original Description',
        status: 'PENDING',
      });
      taskId = task.id;
    });

    it('should update task', async () => {
      const updateData = {
        title: 'Updated Task',
        status: 'COMPLETED',
      };

      const response = await request(app)
        .put(`/api/tasks/${taskId}`)
        .send(updateData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe('Updated Task');
      expect(response.body.data.status).toBe('COMPLETED');
      expect(response.body.data.description).toBe('Original Description');
    });

    it('should return 404 for non-existent task', async () => {
      const validCuid = 'cly0x1234567890abcdefgh';
      const response = await request(app)
        .put(`/api/tasks/${validCuid}`)
        .send({ title: 'Updated' })
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Task not found');
    });
  });

  describe('DELETE /api/tasks/:id', () => {
    let taskId: string;

    beforeEach(async () => {
      const task = await TaskModel.create({
        title: 'Task to Delete',
        description: 'This will be deleted',
        status: 'PENDING',
      });
      taskId = task.id;
    });

    it('should delete task', async () => {
      const response = await request(app)
        .delete(`/api/tasks/${taskId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(taskId);

      // Verify task is deleted
      const deletedTask = await TaskModel.findById(taskId);
      expect(deletedTask).toBeNull();
    });

    it('should return 404 for non-existent task', async () => {
      const validCuid = 'cly0x1234567890abcdefgh';
      const response = await request(app)
        .delete(`/api/tasks/${validCuid}`)
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Task not found');
    });
  });

  describe('GET /api/tasks/stats', () => {
    beforeEach(async () => {
      await TaskModel.create({ title: 'Pending Task', status: 'PENDING' });
      await TaskModel.create({ title: 'In Progress Task', status: 'IN_PROGRESS' });
      await TaskModel.create({ title: 'Completed Task', status: 'COMPLETED' });
    });

    it('should get task statistics', async () => {
      const response = await request(app)
        .get('/api/tasks/stats')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.total).toBe(3);
      expect(response.body.data.pending).toBe(1);
      expect(response.body.data.inProgress).toBe(1);
      expect(response.body.data.completed).toBe(1);
    });
  });
});