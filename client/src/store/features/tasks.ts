import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { Task } from "../../types";

interface TasksState {
  data: Task[];
}

const initialState: TasksState = {
  data: [],
};

const TASKS_URL = "http://localhost:3000/tasks";

export const getTasksAsync = createAsyncThunk<Task[], string | undefined>(
  "tasks/getList",
  async (projectId = "") => {
    const suffix = projectId ? `/${projectId}` : "";
    const result = await axios.get<Task[]>(`${TASKS_URL}${suffix}`);
    return result.data;
  }
);

export const saveTaskAsync = createAsyncThunk<Task, Omit<Task, "id">>(
  "tasks/save",
  async (task) => {
    const result = await axios.post<Task>(TASKS_URL, task);
    return result.data;
  }
);

export const updateTaskAsync = createAsyncThunk<
  Task,
  { id: string; updates: Partial<Omit<Task, "id">> }
>("tasks/update", async ({ id, updates }) => {
  const result = await axios.patch<Task>(`${TASKS_URL}/${id}`, updates);
  return result.data;
});

export const deleteTaskAsync = createAsyncThunk<string, string>(
  "tasks/delete",
  async (id) => {
    await axios.delete(`${TASKS_URL}/${id}`);
    return id;
  }
);

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getTasksAsync.fulfilled, (state, action) => {
      state.data = action.payload;
    });

    builder.addCase(saveTaskAsync.fulfilled, (state, action) => {
      state.data.push(action.payload);
    });

    builder.addCase(updateTaskAsync.fulfilled, (state, action) => {
      const updated = action.payload;
      const index = state.data.findIndex((task) => task.id === updated.id);
      if (index !== -1) {
        state.data[index] = updated;
      }
    });

    builder.addCase(deleteTaskAsync.fulfilled, (state, action) => {
      const id = action.payload;
      state.data = state.data.filter((task) => task.id !== id);
    });
  },
});

export default tasksSlice.reducer;
