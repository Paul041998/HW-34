import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import TaskCard from "../../components/TaskCard/TaskCard";
import TaskFilters from "../../components/TaskFilter/TaskFilter";
import { deleteTaskAsync, getTasksAsync } from "../../store/features/tasks";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import type { Task } from "../../types";
import "./TasksPage.scss";

export default function TasksPage() {
  const { data: tasks } = useAppSelector((state) => state.tasks);
  const { projectId } = useParams<{ projectId?: string }>();
  const dispatch = useAppDispatch();
  const isLoggedIn = useAppSelector((state) => state.auth.isLoggedIn);

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    if (!isLoggedIn) return;
    dispatch(getTasksAsync(projectId));
  }, [dispatch, projectId, isLoggedIn]);

  const handleDeleteTask = (taskId: string) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      dispatch(deleteTaskAsync(taskId));
    }
  };

  const filteredTasks = useMemo(() => {
    const result = tasks ? tasks.slice() : [];
    if (search.trim()) {
      const query = search.toLowerCase();
      return result
        .filter((task) => {
          const titleMatch = task.title?.toLowerCase().includes(query);
          const descriptionMatch = task.description
            ?.toLowerCase()
            .includes(query);
          return titleMatch || descriptionMatch;
        })
        .sort(createSorter(sortBy));
    }

    return result.sort(createSorter(sortBy));
  }, [tasks, search, sortBy]);

  return (
    <div className="TasksPage">
      <div className="TasksPage__controls">
        <TaskFilters
          search={search}
          setSearch={setSearch}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />
      </div>

      <div className="TasksPage__grid">
        {filteredTasks.length === 0 && <span>No tasks available</span>}
        {filteredTasks.map((task) => (
          <TaskCard key={task.id} {...task} onDelete={handleDeleteTask} />
        ))}
      </div>
    </div>
  );
}

function createSorter(sortBy: string) {
  return (a: Task, b: Task) => {
    if (!sortBy) return 0;

    const [key, dir] = sortBy.split("-") as [
      keyof Task | string,
      string | undefined
    ];
    const direction = dir === "desc" ? -1 : 1;

    if (key === "priority") {
      const order: Record<string, number> = { LOW: 1, MEDIUM: 2, HIGH: 3 };
      const aPriority = order[a.priority?.toUpperCase()] ?? 0;
      const bPriority = order[b.priority?.toUpperCase()] ?? 0;
      if (aPriority < bPriority) return -1 * direction;
      if (aPriority > bPriority) return 1 * direction;
      return 0;
    }

    if (key === "title" || key === "status") {
      const aValue = (a[key] || "").toString().toLowerCase();
      const bValue = (b[key] || "").toString().toLowerCase();
      if (aValue < bValue) return -1 * direction;
      if (aValue > bValue) return 1 * direction;
      return 0;
    }

    return 0;
  };
}
