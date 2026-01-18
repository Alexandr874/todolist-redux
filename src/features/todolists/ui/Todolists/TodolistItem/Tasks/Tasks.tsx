
import List from '@mui/material/List'
import type { FilterValues, Task } from '@/app/App'
import { useAppSelector } from '@/common/hooks/useAppSelector'
import { selectTasks } from '@/features/todolists/model/tasks-selectors'
import TaskItem from './TaskItem/TaskItem'

type Props = {
  todolistId: string
  filter: FilterValues
}

const Tasks= ({ todolistId, filter }: Props) => {
  const allTasks = useAppSelector(selectTasks)
  const tasksForTodolist: Task[] = allTasks[todolistId] || []

  let filteredTasks = tasksForTodolist
  if (filter === 'active') filteredTasks = tasksForTodolist.filter(t => !t.isDone)
  if (filter === 'completed') filteredTasks = tasksForTodolist.filter(t => t.isDone)

  return (
    <>
      {filteredTasks.length === 0 ? (
        <p>Тасок нет</p>
      ) : (
        <List>
          {filteredTasks.map((task) => (
            <TaskItem key={task.id} task={task} todolistId={todolistId} />
          ))}
        </List>
      )}
    </>
  )
}

export default Tasks;