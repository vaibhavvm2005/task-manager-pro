import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Plus, Save, AlertCircle, Tag } from 'lucide-react';
import Input from '../ui/Input';
import Button from '../ui/Button';

const PRIORITIES = [
  { key: 'low', label: 'Low', color: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400' },
  { key: 'medium', label: 'Medium', color: 'border-amber-500/30 bg-amber-500/10 text-amber-400' },
  { key: 'high', label: 'High', color: 'border-red-500/30 bg-red-500/10 text-red-400' },
];

const CATEGORIES = ['General', 'Work', 'Personal', 'Urgent', 'Bug', 'Feature'];

/**
 * Enhanced task form with title, priority pill selectors, and category options.
 */
const TaskForm = ({ task = null, onSubmit, onCancel, isSubmitting }) => {
  const isEditMode = Boolean(task);

  const [priority, setPriority] = useState(task?.priority || 'medium');
  const [category, setCategory] = useState(task?.category || 'General');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: { title: task?.title || '' },
  });

  useEffect(() => {
    reset({ title: task?.title || '' });
    setPriority(task?.priority || 'medium');
    setCategory(task?.category || 'General');
  }, [task, reset]);

  const submitHandler = async (values) => {
    const success = await onSubmit({
      title: values.title.trim(),
      priority,
      category,
    });
    if (success && !isEditMode) {
      reset({ title: '' });
      setPriority('medium');
      setCategory('General');
    }
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="space-y-5">
      {/* Title Input */}
      <Input
        id="title"
        label="Task Title"
        placeholder="e.g. Design landing page hero section"
        autoFocus
        error={errors.title?.message}
        {...register('title', {
          required: 'Please enter a task title',
          minLength: { value: 3, message: 'Title must be at least 3 characters' },
          maxLength: { value: 120, message: 'Title must be under 120 characters' },
        })}
      />

      {/* Priority Pills */}
      <div>
        <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-surface-50/50">
          <AlertCircle className="h-3.5 w-3.5 text-surface-50/40" />
          Priority Level
        </label>
        <div className="grid grid-cols-3 gap-2">
          {PRIORITIES.map((p) => (
            <button
              type="button"
              key={p.key}
              onClick={() => setPriority(p.key)}
              className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold transition-all duration-200 ${
                priority === p.key
                  ? `${p.color} ring-2 ring-accent-via/30 shadow-glow`
                  : 'border-border bg-panel2/60 text-surface-50/50 hover:border-surface-50/20 hover:text-surface-50'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category Pills */}
      <div>
        <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-surface-50/50">
          <Tag className="h-3.5 w-3.5 text-surface-50/40" />
          Category Tag
        </label>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-lg border px-3 py-1 text-xs font-semibold transition-all duration-200 ${
                category === cat
                  ? 'border-accent-via/40 bg-accent-via/10 text-accent-via shadow-sm'
                  : 'border-border bg-panel2/60 text-surface-50/50 hover:border-surface-50/20 hover:text-surface-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Submit / Cancel Buttons */}
      <div className="flex justify-end gap-2.5 pt-2 border-t border-border/50">
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </Button>
        )}
        <Button type="submit" icon={isEditMode ? Save : Plus} loading={isSubmitting}>
          {isEditMode ? 'Save Changes' : 'Create Task'}
        </Button>
      </div>
    </form>
  );
};

export default TaskForm;
