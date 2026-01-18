import type { Todolist } from '@/app/App'
import { useAppDispatch } from '@/common/hooks/useAppDispatch'
import { CreateItemForm } from '@/common/components/CreateItemForm/CreateItemForm'
import FilterButtons from '../TodolistItem/FilterButtons/FilterButtons'
import {
  createTaskAC
} from '@/features/todolists/model/tasks-reducer'
import Tasks from './Tasks/Tasks'
import TodolistTitle from './TodolistTitle/TodolistTitle'


type Props = {
  todolist: Todolist
}

export const TodolistItem = (props: Props) => {
  const {
    todolist: {id, title, filter},
  } = props

   const dispatch = useAppDispatch();
  


  const createTask = (taskTitle: string) => {
    dispatch(createTaskAC({ todolistId: id, title: taskTitle }));
  };


  return (
      <div>
       <TodolistTitle title={title} id={id}/>
        <CreateItemForm onCreateItem={createTask }/>
       <Tasks todolistId={id} filter={filter} />
        <FilterButtons id={id} filter={filter}/>
      </div>
  )
}
