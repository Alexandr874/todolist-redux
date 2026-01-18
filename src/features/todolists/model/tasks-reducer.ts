import { v1 } from "uuid";
import type {TasksState, Task } from "@/app/App";
import { createAction, createReducer } from "@reduxjs/toolkit";
import { createTodolistAC, deleteTodolistAC } from "./todolists-reducer";

const initialState: TasksState = {};

export const deleteTaskAC = createAction<{ todolistId: string; taskId: string }>(
  "delete_task"
);
export const createTaskAC = createAction<{ todolistId: string; title: string }>(
  "create_task"
);
export const changeTaskStatusAC = createAction<{
  todolistId: string;
  taskId: string;
  isDone: boolean;
}>("change_task_status");
export const changeTaskTitleAC = createAction<{
   todolistId: string;
   taskId: string;
   title: string;
}>("change_task_title");



export const tasksReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(createTodolistAC, ((state, action) => {
      state[action.payload.id] = []
    }))
    .addCase(deleteTodolistAC, ((state, action) => {
      delete state[action.payload.id]
    }))
    .addCase(deleteTaskAC, ((state, action) => {
      const tasks = state[action.payload.todolistId];
      const index = tasks.findIndex((t: Task) => t.id === action.payload.taskId);
      if (index !== -1) {
        tasks.splice(index, 1);
      }
    }))
    .addCase(createTaskAC, ((state, action) => {
      const id = v1();
      const newTask = { title: action.payload.title, isDone: false, id };
      state[action.payload.todolistId].push(newTask);
    }))
    .addCase(changeTaskStatusAC, (state, action) => {
      const tasks = state[action.payload.todolistId];
      if (!tasks) return; 

      const task = tasks.find((t: Task) => t.id === action.payload.taskId);
      if (task) {
        task.isDone = action.payload.isDone;
      }
    })
    .addCase(changeTaskTitleAC, ((state, action) => {
      const tasks = state[action.payload.todolistId];
      if (!tasks) return; 

      const task = tasks.find((t: Task) => t.id === action.payload.taskId);
      if (task) {
        task.title = action.payload.title;
      }
    }))
});

