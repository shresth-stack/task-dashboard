import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// PART B: Redux Thunk
// Simulating an API call with a 1.5s delay
export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: '1', title: 'Learn Redux', description: 'Reducers and Actions', status: 'Completed' },
        { id: '2', title: 'Master Chakra UI', description: 'Layouts and styling', status: 'Pending' },
      ]);
    }, 1500); 
  });
});

// PART A: Redux Setup
const taskSlice = createSlice({
  name: 'tasks',
  initialState: {
    tasks: [],
    loading: false,
    error: null,
    filter: 'All Tasks'
  },
  reducers: {
    addTask: (state, action) => {
      state.tasks.push(action.payload);
    },
    updateTaskStatus: (state, action) => {
      const task = state.tasks.find(t => t.id === action.payload.id);
      if (task) task.status = action.payload.status;
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    }
  },
  // ExtraReducers handle the lifecycle of our Thunk
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = "Failed to load tasks.";
      });
  }
});

export const { addTask, updateTaskStatus, deleteTask, setFilter } = taskSlice.actions;
export default taskSlice.reducer;
