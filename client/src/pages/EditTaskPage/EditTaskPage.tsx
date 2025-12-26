import { useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { PRIORITIES } from "../../common/priorities";
import { updateTaskAsync } from "../../store/features/tasks";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import type { Priority, TaskStatus } from "../../types";
import "./EditTaskPage.scss";

export default function EditTaskPage() {
  const titleRef = useRef<HTMLInputElement | null>(null);
  const descriptionRef = useRef<HTMLTextAreaElement | null>(null);
  const priorityRef = useRef<HTMLSelectElement | null>(null);
  const statusRef = useRef<HTMLSelectElement | null>(null);
  const navigate = useNavigate();
  const { taskId, projectId } = useParams<{
    taskId?: string;
    projectId?: string;
  }>();
  const dispatch = useAppDispatch();

  const tasks = useAppSelector((state) => state.tasks.data);
  const task = tasks.find((t) => t.id === taskId);

  useEffect(() => {
    if (
      task &&
      titleRef.current &&
      descriptionRef.current &&
      priorityRef.current &&
      statusRef.current
    ) {
      titleRef.current.value = task.title;
      descriptionRef.current.value = task.description;
      priorityRef.current.value = task.priority;
      statusRef.current.value = task.status;
    }
  }, [task]);

  const handleSave = () => {
    if (
      !task ||
      !taskId ||
      !titleRef.current ||
      !descriptionRef.current ||
      !priorityRef.current ||
      !statusRef.current
    ) {
      return;
    }
    const title = titleRef.current.value.trim();
    const description = descriptionRef.current.value.trim();
    const priority = priorityRef.current.value as Priority;
    const status = statusRef.current.value as TaskStatus;

    dispatch(
      updateTaskAsync({
        id: taskId,
        updates: { title, description, priority, status },
      })
    ).then(() => {
      navigate(projectId ? `/tasks/${projectId}` : "/tasks");
    });
  };

  if (!task) {
    return <div>Task not found</div>;
  }

  return (
    <div className="EditTaskPage">
      <h1>Edit Task</h1>
      <form>
        <div>
          <input
            type="text"
            name="title"
            placeholder="Enter title"
            ref={titleRef}
          />
        </div>
        <div>
          <textarea
            name="description"
            placeholder="Enter description"
            ref={descriptionRef}
          ></textarea>
        </div>
        <div>
          <select name="priority" ref={priorityRef}>
            {Object.entries(PRIORITIES).map(([key, value]) => (
              <option key={key} value={key}>
                {value}
              </option>
            ))}
          </select>
        </div>
        <div>
          <select name="status" ref={statusRef}>
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
            <option value="blocked">Blocked</option>
          </select>
        </div>
        <div>
          <button className="primary" type="button" onClick={handleSave}>
            Save
          </button>
          <button
            className="secondary"
            type="button"
            onClick={() =>
              navigate(projectId ? `/tasks/${projectId}` : "/tasks")
            }
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
