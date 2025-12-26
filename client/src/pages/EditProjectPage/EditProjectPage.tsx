import { useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { urls } from "../../common/menu";
import { PRIORITIES } from "../../common/priorities";
import { updateProjectAsync } from "../../store/features/projects";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import type { Priority } from "../../types";
import "./EditProjectPage.scss";

export default function EditProjectPage() {
  const titleRef = useRef<HTMLInputElement | null>(null);
  const descriptionRef = useRef<HTMLTextAreaElement | null>(null);
  const priorityRef = useRef<HTMLSelectElement | null>(null);
  const navigate = useNavigate();
  const { projectId } = useParams<{ projectId?: string }>();
  const dispatch = useAppDispatch();

  const projects = useAppSelector((state) => state.projects.data);
  const project = projects.find((p) => p.id === projectId);

  useEffect(() => {
    if (
      project &&
      titleRef.current &&
      descriptionRef.current &&
      priorityRef.current
    ) {
      titleRef.current.value = project.title;
      descriptionRef.current.value = project.description;
      priorityRef.current.value = project.priority;
    }
  }, [project]);

  const handleSave = () => {
    if (
      !project ||
      !projectId ||
      !titleRef.current ||
      !descriptionRef.current ||
      !priorityRef.current
    )
      return;
    const title = titleRef.current.value.trim();
    const description = descriptionRef.current.value.trim();
    const priority = priorityRef.current.value as Priority;

    dispatch(
      updateProjectAsync({
        id: projectId,
        updates: { title, description, priority },
      })
    ).then(() => {
      navigate(urls.PROJECTS_URL);
    });
  };

  if (!project) {
    return <div>Project not found</div>;
  }

  return (
    <div className="EditProjectPage">
      <h1>Edit Project</h1>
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
          <button className="primary" type="button" onClick={handleSave}>
            Save
          </button>
          <button
            className="secondary"
            type="button"
            onClick={() => navigate(urls.PROJECTS_URL)}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
