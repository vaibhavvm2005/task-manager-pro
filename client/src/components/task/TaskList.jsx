import TaskCard from './TaskCard';
import KanbanBoard from './KanbanBoard';
import EmptyState from '../ui/EmptyState';
import { TaskCardSkeleton, KanbanSkeleton } from '../ui/Skeleton';

/**
 * Renders task list based on view mode (list vs. kanban).
 */
const TaskList = ({
  tasks,
  isLoading,
  isFiltering,
  viewMode = 'list',
  onToggle,
  onEdit,
  onDelete,
  onAddClick,
}) => {
  if (isLoading) {
    return viewMode === 'kanban' ? (
      <KanbanSkeleton />
    ) : (
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <TaskCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return <EmptyState variant={isFiltering ? 'no-results' : 'no-tasks'} onAction={onAddClick} />;
  }

  if (viewMode === 'kanban') {
    return (
      <KanbanBoard
        tasks={tasks}
        onToggle={onToggle}
        onEdit={onEdit}
        onDelete={onDelete}
        onAddClick={onAddClick}
      />
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task, i) => (
        <TaskCard
          key={task._id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
          style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
        />
      ))}
    </div>
  );
};

export default TaskList;
