/**
 * Builds a Mongoose query object from parsed request query params.
 * Centralizes filtering, searching, and sorting logic so controllers
 * stay thin and declarative.
 */

export const buildTaskFilter = ({ status, search }) => {
  const filter = {};

  if (status === 'completed') filter.completed = true;
  if (status === 'pending') filter.completed = false;

  if (search && search.trim()) {
    filter.title = { $regex: search.trim(), $options: 'i' };
  }

  return filter;
};

const SORT_MAP = {
  latest: { createdAt: -1 },
  oldest: { createdAt: 1 },
  'title-asc': { title: 1 },
  'title-desc': { title: -1 },
};

export const buildTaskSort = (sortKey) => {
  return SORT_MAP[sortKey] || SORT_MAP.latest;
};
