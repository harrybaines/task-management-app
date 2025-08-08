import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TaskTable } from './task-table';

vi.mock('@/lib/hooks/use-tasks', () => ({
  useUpdateTask: () => ({ isPending: false, mutateAsync: vi.fn() }),
  useDeleteTask: () => ({ isPending: false, mutateAsync: vi.fn() }),
}));

const tasks = [
  {
    id: '1',
    title: 'First',
    description: 'Desc',
    status: 'PENDING',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

describe('TaskTable', () => {
  it('renders rows and headers', () => {
    render(<TaskTable tasks={tasks as any} onEditTask={vi.fn()} />);
    expect(screen.getByText('Title')).toBeInTheDocument();
    expect(screen.getByText('First')).toBeInTheDocument();
  });
});

