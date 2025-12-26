import type { ChangeEvent } from "react";
import "./TaskFilter.scss";

interface TaskFiltersProps {
  search: string;
  setSearch: (value: string) => void;
  sortBy: string;
  setSortBy: (value: string) => void;
}

export default function TaskFilters({
  search,
  setSearch,
  sortBy,
  setSortBy,
}: TaskFiltersProps) {
  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
  };

  const handleSortChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setSortBy(event.target.value);
  };

  return (
    <div className="TaskFilters">
      <input
        type="search"
        value={search}
        onChange={handleSearchChange}
        placeholder="Search tasks"
      />

      <select value={sortBy} onChange={handleSortChange}>
        <option value="">No sorting</option>
        <option value="title-asc">Name asc</option>
        <option value="title-desc">Name desc</option>
        <option value="priority-asc">Priority asc</option>
        <option value="priority-desc">Priority desc</option>
        <option value="status">Status</option>
      </select>
    </div>
  );
}
