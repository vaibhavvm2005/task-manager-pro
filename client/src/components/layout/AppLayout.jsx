import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopNav from './TopNav';
import CommandPalette from '../common/CommandPalette';
import NotificationDrawer from '../common/NotificationDrawer';
import TaskDetailsDrawer from '../common/TaskDetailsDrawer';
import Modal from '../ui/Modal';
import TaskForm from '../task/TaskForm';
import { useTasks } from '../../hooks/useTasks';

const AppLayout = () => {
  const [commandOpen, setCommandOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [createTaskOpen, setCreateTaskOpen] = useState(false);

  const { addTask, isMutating, selectedTask, setSelectedTask, editTask, removeTask } = useTasks();

  const handleCreateSubmit = async (payload) => {
    const success = await addTask(payload);
    if (success) setCreateTaskOpen(false);
    return success;
  };

  return (
    <div className="flex min-h-screen bg-bg-dark text-slate-100 antialiased font-sans">
      {/* Sidebar Navigation */}
      <Sidebar
        onQuickTask={() => setCreateTaskOpen(true)}
        onOpenCommand={() => setCommandOpen(true)}
      />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0">
        <TopNav
          onOpenCommand={() => setCommandOpen(true)}
          onOpenNotifications={() => setNotifOpen(true)}
        />

        <main className="flex-1 overflow-y-auto">
          <Outlet context={{ openCreateTask: () => setCreateTaskOpen(true) }} />
        </main>
      </div>

      {/* Global Overlays & Drawers */}
      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onQuickTask={() => setCreateTaskOpen(true)}
      />

      <NotificationDrawer
        isOpen={notifOpen}
        onClose={() => setNotifOpen(false)}
      />

      <TaskDetailsDrawer
        task={selectedTask}
        isOpen={Boolean(selectedTask)}
        onClose={() => setSelectedTask(null)}
        onUpdateTask={(id, payload) => editTask(id, payload)}
        onDeleteTask={(task) => removeTask(task._id)}
      />

      <Modal
        isOpen={createTaskOpen}
        onClose={() => setCreateTaskOpen(false)}
        title="Create New Task"
      >
        <TaskForm
          onSubmit={handleCreateSubmit}
          onCancel={() => setCreateTaskOpen(false)}
          isSubmitting={isMutating}
        />
      </Modal>
    </div>
  );
};

export default AppLayout;
