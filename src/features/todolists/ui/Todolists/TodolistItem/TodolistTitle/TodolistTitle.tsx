import { IconButton } from "@mui/material";
import { useAppDispatch } from "@/common/hooks/useAppDispatch";
import { EditableSpan } from "@/common/components/EditableSpan/EditableSpan";
import { changeTodolistTitleAC, deleteTodolistAC } from "@/features/todolists/model/todolists-reducer";
import DeleteIcon from '@mui/icons-material/Delete'
import styles from './TodolistTitle.module.css'

type Props = {
  title: string;
    id: string;
}


const TodolistTitle = ({title, id}: Props) => {

    const dispatch = useAppDispatch();

    const deleteTodolist = () => {
    dispatch(deleteTodolistAC({ id }));
  };

  const changeTodolistTitle = (newTitle: string) => {
    dispatch(changeTodolistTitleAC({ id, title: newTitle }));
  };
    return (
       <div className={styles.container}>
          <h3>
            <EditableSpan value={title} onChange={changeTodolistTitle } />
          </h3>
          <IconButton onClick={deleteTodolist}>
            <DeleteIcon />
          </IconButton>
        </div>
    );
};

export default TodolistTitle;