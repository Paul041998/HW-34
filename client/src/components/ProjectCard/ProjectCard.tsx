import type { MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { urls } from "../../common/menu";
import type { Priority } from "../../types";
import PriorityLabel from "../PriorityLabel/PriorityLabel";
import "./ProjectCard.scss";

interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  onClick?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export default function ProjectCard({
  id,
  title,
  description,
  priority,
  onClick,
  onDelete,
}: ProjectCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick(id);
    }
  };

  const handleDelete = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onDelete?.(id);
  };

  const handleEdit = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    navigate(`${urls.EDIT_PROJECT_URL}/${id}`);
  };

  return (
    <div
      className={`ProjectCard ProjectCard--${priority}`}
      onClick={handleClick}
    >
      <div className="ProjectCard__header">
        <h3>{title}</h3>
        <div className="ProjectCard__meta">
          <PriorityLabel priority={priority} />
        </div>
      </div>
      <p>{description}</p>
      <div className="ProjectCard__actions">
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
