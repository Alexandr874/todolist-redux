import { TasksState } from "@/app/App";
import { RootState } from "@/app/store";

export const selectTasks = (sate: RootState): TasksState => sate.tasks