import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  CheckCircle2,
  AlertCircle,
  Calendar,
  User,
  Plus,
  Trash2,
  Send,
  Paperclip,
  CheckSquare,
  MessageSquare,
  History,
  Tag,
} from 'lucide-react';
import toast from 'react-hot-toast';

const STATUS_OPTIONS = [
  { key: 'backlog', label: 'Backlog', color: 'bg-slate-800 text-slate-400' },
  { key: 'todo', label: 'To Do', color: 'bg-indigo-500/10 text-indigo-400' },
  { key: 'in_progress', label: 'In Progress', color: 'bg-amber-500/10 text-amber-400' },
  { key: 'in_review', label: 'In Review', color: 'bg-purple-500/10 text-purple-400' },
  { key: 'completed', label: 'Completed', color: 'bg-emerald-500/10 text-emerald-400' },
];

const PRIORITY_OPTIONS = [
  { key: 'urgent', label: 'Urgent 🔥', color: 'border-red-500/30 bg-red-500/10 text-red-400' },
  { key: 'high', label: 'High', color: 'border-amber-500/30 bg-amber-500/10 text-amber-400' },
  { key: 'medium', label: 'Medium', color: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-400' },
  { key: 'low', label: 'Low', color: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400' },
];

const TaskDetailsDrawer = ({ task, isOpen, onClose, onUpdateTask, onDeleteTask }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('todo');
  const [priority, setPriority] = useState('medium');
  const [subtasks, setSubtasks] = useState([]);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');
  const [comments, setComments] = useState([]);
  const [newCommentText, setNewCommentText] = useState('');
  const [activeTab, setActiveTab] = useState('subtasks'); // subtasks | comments | activity

  useEffect(() => {
    if (task) {
      setTitle(task.title || '');
      setDescription(task.description || '');
      setStatus(task.status || (task.completed ? 'completed' : 'todo'));
      setPriority(task.priority || 'medium');
      setSubtasks(task.subtasks || [
        { _id: '1', title: 'Write documentation & API spec', completed: true },
        { _id: '2', title: 'Verify responsive breakpoint styles', completed: false },
      ]);
      setComments(task.comments || [
        { _id: 'c1', userName: 'Sarah Connor', text: 'Reviewed implementation. Looks crisp!', createdAt: new Date() },
      ]);
    }
  }, [task]);

  if (!isOpen || !task) return null;

  const handleAddSubtask = (e) => {
    e.preventDefault();
    if (!newSubtaskTitle.trim()) return;
    const updated = [...subtasks, { _id: Date.now().toString(), title: newSubtaskTitle.trim(), completed: false }];
    setSubtasks(updated);
    setNewSubtaskTitle('');
  };

  const toggleSubtask = (id) => {
    setSubtasks((prev) =>
      prev.map((s) => (s._id === id ? { ...s, completed: !s.completed } : s))
    );
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;
    const newComm = {
      _id: Date.now().toString(),
      userName: 'You',
      text: newCommentText.trim(),
      createdAt: new Date(),
    };
    setComments([newComm, ...comments]);
    setNewCommentText('');
    toast.success('Comment added');
  };

  const handleSave = () => {
    onUpdateTask(task._id, {
      title,
      description,
      status,
      completed: status === 'completed',
      priority,
      subtasks,
      comments,
    });
    onClose();
  };

  const completedSubtasks = subtasks.filter((s) => s.completed).length;
  const subtaskPct = subtasks.length > 0 ? Math.round((completedSubtasks / subtasks.length) * 100) : 0;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          onClick={onClose}
        />

        <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-xl border-l border-slate-800 bg-slate-900/95 text-slate-100 shadow-2xl backdrop-blur-2xl"
          >
            <div className="flex h-full flex-col">
              {/* Header Toolbar */}
              <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
                <div className="flex items-center gap-2">
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 focus:outline-none"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s.key} value={s.key}>
                        {s.label}
                      </option>
                    ))}
                  </select>

                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 focus:outline-none"
                  >
                    {PRIORITY_OPTIONS.map((p) => (
                      <option key={p.key} value={p.key}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      onDeleteTask(task);
                      onClose();
                    }}
                    aria-label="Delete task"
                    className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={onClose}
                    aria-label="Close sheet"
                    className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
                {/* Title */}
                <div>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-transparent font-display text-2xl font-bold tracking-tight text-white focus:outline-none border-b border-transparent focus:border-indigo-500/50 pb-1"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Description & Notes
                  </label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Add detailed task notes, technical specs, or criteria..."
                    className="w-full rounded-2xl border border-slate-800 bg-slate-950/60 p-3.5 text-xs text-slate-200 placeholder:text-slate-600 focus:border-indigo-500/60 focus:outline-none backdrop-blur-md"
                  />
                </div>

                {/* Subtask Progress Bar */}
                {subtasks.length > 0 && (
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4">
                    <div className="flex items-center justify-between text-xs font-semibold mb-2">
                      <span className="text-slate-400">Subtask Progress</span>
                      <span className="text-indigo-400">{subtaskPct}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300"
                        style={{ width: `${subtaskPct}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Tabs Switcher: Subtasks / Comments / History */}
                <div>
                  <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                    <button
                      onClick={() => setActiveTab('subtasks')}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                        activeTab === 'subtasks'
                          ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <CheckSquare className="h-3.5 w-3.5" /> Subtasks ({subtasks.length})
                    </button>
                    <button
                      onClick={() => setActiveTab('comments')}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                        activeTab === 'comments'
                          ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <MessageSquare className="h-3.5 w-3.5" /> Comments ({comments.length})
                    </button>
                  </div>

                  {/* Subtasks Tab */}
                  {activeTab === 'subtasks' && (
                    <div className="mt-4 space-y-3">
                      <form onSubmit={handleAddSubtask} className="flex gap-2">
                        <input
                          type="text"
                          value={newSubtaskTitle}
                          onChange={(e) => setNewSubtaskTitle(e.target.value)}
                          placeholder="Add subtask..."
                          className="flex-1 rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2 text-xs text-white placeholder:text-slate-600 focus:border-indigo-500/50 focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="flex items-center gap-1 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white shadow-glow hover:bg-indigo-500"
                        >
                          <Plus className="h-3.5 w-3.5" /> Add
                        </button>
                      </form>

                      <div className="space-y-2">
                        {subtasks.map((s) => (
                          <div
                            key={s._id}
                            onClick={() => toggleSubtask(s._id)}
                            className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/40 px-3.5 py-2.5 hover:border-slate-700 transition-colors"
                          >
                            <input
                              type="checkbox"
                              checked={s.completed}
                              onChange={() => {}}
                              className="h-4 w-4 rounded border-slate-700 text-indigo-600 focus:ring-indigo-500"
                            />
                            <span
                              className={`text-xs font-medium ${
                                s.completed ? 'text-slate-500 line-through' : 'text-slate-200'
                              }`}
                            >
                              {s.title}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Comments Tab */}
                  {activeTab === 'comments' && (
                    <div className="mt-4 space-y-4">
                      <form onSubmit={handleAddComment} className="flex gap-2">
                        <input
                          type="text"
                          value={newCommentText}
                          onChange={(e) => setNewCommentText(e.target.value)}
                          placeholder="Write a comment..."
                          className="flex-1 rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2 text-xs text-white placeholder:text-slate-600 focus:border-indigo-500/50 focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="flex items-center gap-1 rounded-xl bg-purple-600 px-3 py-2 text-xs font-semibold text-white shadow-glow hover:bg-purple-500"
                        >
                          <Send className="h-3.5 w-3.5" /> Comment
                        </button>
                      </form>

                      <div className="space-y-3">
                        {comments.map((c) => (
                          <div
                            key={c._id}
                            className="rounded-2xl border border-slate-800 bg-slate-950/40 p-3.5 space-y-1"
                          >
                            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400">
                              <span className="text-indigo-400">{c.userName}</span>
                              <span>Just now</span>
                            </div>
                            <p className="text-xs text-slate-200">{c.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Drawer Footer Actions */}
              <div className="flex items-center justify-end gap-3 border-t border-slate-800 px-6 py-4 bg-slate-950/50">
                <button
                  onClick={onClose}
                  className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 px-5 py-2.5 text-xs font-semibold text-white shadow-glow hover:brightness-110 transition-all"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};

export default TaskDetailsDrawer;
