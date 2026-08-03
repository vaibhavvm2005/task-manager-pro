import { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { taskApi } from '../api/taskApi';
import { useDebounce } from './useDebounce';

const initialStats = { total: 0, completed: 0, pending: 0 };
const PAGE_SIZE = 6;

/**
 * Owns all task state and server communication for the dashboard:
 * fetching, filtering, searching, sorting, and CRUD mutations, with
 * optimistic-feeling loading states for each action.
 */
export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(initialStats);
  const [isLoading, setIsLoading] = useState(true);
  const [isMutating, setIsMutating] = useState(false);
  const [error, setError] = useState(null);

  const [status, setStatus] = useState('all'); // all | completed | pending
  const [searchTerm, setSearchTerm] = useState('');
  const [sortKey, setSortKey] = useState('latest');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const debouncedSearch = useDebounce(searchTerm, 400);

  const fetchTasks = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await taskApi.getAll({
        status: status === 'all' ? undefined : status,
        search: debouncedSearch || undefined,
        sort: sortKey,
        page,
        limit: PAGE_SIZE,
      });
      setTasks(res.data);
      setStats(res.stats);
      setTotalPages(res.totalPages || 1);
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [status, debouncedSearch, sortKey, page]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Any change to filter/search/sort invalidates the current page number
  useEffect(() => {
    setPage(1);
  }, [status, debouncedSearch, sortKey]);

  const addTask = useCallback(
    async (taskInput) => {
      setIsMutating(true);
      try {
        const payload = typeof taskInput === 'string' ? { title: taskInput } : taskInput;
        await taskApi.create(payload);
        toast.success('Task created');
        await fetchTasks();
        return true;
      } catch (err) {
        toast.error(err.message);
        return false;
      } finally {
        setIsMutating(false);
      }
    },
    [fetchTasks]
  );

  const editTask = useCallback(
    async (id, payload) => {
      setIsMutating(true);
      try {
        await taskApi.update(id, payload);
        toast.success('Task updated');
        await fetchTasks();
        return true;
      } catch (err) {
        toast.error(err.message);
        return false;
      } finally {
        setIsMutating(false);
      }
    },
    [fetchTasks]
  );

  const toggleComplete = useCallback(
    async (task) => {
      // Optimistic UI update for a snappier feel on the most common action
      setTasks((prev) =>
        prev.map((t) => (t._id === task._id ? { ...t, completed: !t.completed } : t))
      );
      try {
        await taskApi.update(task._id, { completed: !task.completed });
        await fetchTasks();
      } catch (err) {
        toast.error(err.message);
        // Revert on failure
        setTasks((prev) =>
          prev.map((t) => (t._id === task._id ? { ...t, completed: task.completed } : t))
        );
      }
    },
    [fetchTasks]
  );

  const removeTask = useCallback(
    async (id) => {
      setIsMutating(true);
      try {
        await taskApi.remove(id);
        toast.success('Task deleted');
        // If that was the last task on this page, step back a page so the
        // user doesn't land on a page with nothing on it.
        if (tasks.length === 1 && page > 1) {
          setPage((p) => p - 1);
        } else {
          await fetchTasks();
        }
        return true;
      } catch (err) {
        toast.error(err.message);
        return false;
      } finally {
        setIsMutating(false);
      }
    },
    [fetchTasks, tasks.length, page]
  );

  const isFiltering = useMemo(
    () => status !== 'all' || debouncedSearch.trim().length > 0,
    [status, debouncedSearch]
  );

  return {
    tasks,
    stats,
    isLoading,
    isMutating,
    error,
    status,
    setStatus,
    searchTerm,
    setSearchTerm,
    sortKey,
    setSortKey,
    page,
    setPage,
    totalPages,
    isFiltering,
    addTask,
    editTask,
    toggleComplete,
    removeTask,
    refetch: fetchTasks,
  };
};
