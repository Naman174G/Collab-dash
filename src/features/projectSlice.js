import { createSlice } from '@reduxjs/toolkit';

// 1. Check karo ki browser mein pehle se data hai ya nahi
const savedProjects = localStorage.getItem('myProjects');
const initialState = {
  items: savedProjects ? JSON.parse(savedProjects) : [
    { id: 1, title: "E-commerce Website", budget: "₹20,000", progress: 65 },
    { id: 2, title: "Mobile App UI", budget: "₹15,000", progress: 100 },
  ],
};

export const projectSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    addProject: (state, action) => {
      state.items.push(action.payload);
      // 2. Naya data aate hi LocalStorage update kar do
      localStorage.setItem('myProjects', JSON.stringify(state.items));
    },
    deleteProject: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      // 3. Delete hote hi LocalStorage update kar do
      localStorage.setItem('myProjects', JSON.stringify(state.items));
    },
  },
});

export const { addProject, deleteProject } = projectSlice.actions;
export default projectSlice.reducer;