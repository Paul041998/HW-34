import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { urls } from "../../common/menu";
import { PRIORITIES } from "../../common/priorities";
import { clearSaved, saveProjectAsync } from "../../store/features/projects";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import type { Priority } from "../../types";
import "./NewProjectPage.scss";

export default function NewProjectPage() {
  const titleRef = useRef<HTMLInputElement | null>(null);
  const descriptionRef = useRef<HTMLTextAreaElement | null>(null);
  const priorityRef = useRef<HTMLSelectElement | null>(null);
  const navigate = useNavigate();

  const { loaded: isProjectSaved } = useAppSelector((state) => state.projects);

  const dispatch = useAppDispatch();

  const handleSave = () => {
    if (!titleRef.current || !descriptionRef.current || !priorityRef.current)
      return;
    const title = titleRef.current.value.trim();
    const description = descriptionRef.current.value.trim();
    const priority = priorityRef.current.value as Priority;

    dispatch(saveProjectAsync({ title, description, priority }));
  };

  useEffect(() => {
    if (isProjectSaved) {
      navigate(urls.PROJECTS_URL);
      dispatch(clearSaved());
    }
  }, [navigate, isProjectSaved, dispatch]);

  return (
    <div className="NewProjectPage">
      <h1>Add new Project</h1>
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
        </div>
      </form>
    </div>
  );
}
