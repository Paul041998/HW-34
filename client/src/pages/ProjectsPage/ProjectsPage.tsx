import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { urls } from "../../common/menu";
import ProjectCard from "../../components/ProjectCard/ProjectCard";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  deleteProjectAsync,
  getProjectsAsync,
} from "../../store/features/projects";
import "./ProjectsPage.clean.scss";

export default function ProjectsPage() {
  const { data: projects } = useAppSelector((state) => state.projects);
  const isLoggedIn = useAppSelector((state) => state.auth.isLoggedIn);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!isLoggedIn) return;
    dispatch(getProjectsAsync());
  }, [dispatch, isLoggedIn]);

  const handleClick = (projectId: string) => {
    navigate(`/tasks/${projectId}`);
  };

  const handleDelete = (projectId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );
    if (!confirmed) return;
    dispatch(deleteProjectAsync(projectId));
  };

  return (
    <div className="ProjectsPage">
      <div className="ProjectsPage__actions">
        <button
          className="primary"
          type="button"
          onClick={() => navigate(urls.NEW_PROJECT_URL)}
        >
          Add Project
        </button>
      </div>
      <div className="Projects">
        {projects.length === 0 && <span>No projects available</span>}
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            {...project}
            onClick={handleClick}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}
