import type { MouseEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { urls } from "../../common/menu";
import type { Priority, TaskStatus } from "../../types";
import PriorityLabel from "../PriorityLabel/PriorityLabel";
import "./TaskCard.clean.scss";

interface TaskCardProps {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  status: TaskStatus;
  onDelete?: (id: string) => void;
}

export default function TaskCard({
  id,
  title,
  description,
  priority,
  status,
  onDelete,
}: TaskCardProps) {
  const navigate = useNavigate();
  const { projectId } = useParams<{ projectId?: string }>();
  const targetProjectId = projectId ?? "";

  const handleEdit = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    navigate(`${urls.EDIT_TASK_URL}/${id}/${targetProjectId}`);
  };

  const handleDelete = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onDelete?.(id);
  };

  return (
    <div className="TaskCard">
      <div className="TaskCard__header">
        <h3>{title}</h3>
        <div className="TaskCard__meta">
          <PriorityLabel priority={priority} />
          <span className={`TaskCard__status TaskCard__status--${status}`}>
            {status}
          </span>
        </div>
      </div>
      <p>{description.slice(0, 100)}</p>
      <div className="TaskCard__actions">
        <button type="button" onClick={handleEdit}>
          Edit
        </button>
        <button type="button" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}
