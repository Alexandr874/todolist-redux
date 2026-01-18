
import type { Todolist } from "@/app/App";
import type { RootState } from "@/app/store";

export const selectTodolists = (sate: RootState): Todolist[] => sate.todolists
