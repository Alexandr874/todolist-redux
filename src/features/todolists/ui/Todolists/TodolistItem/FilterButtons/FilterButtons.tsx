import { Box, Button } from "@mui/material";
import { useAppDispatch } from "@/common/hooks/useAppDispatch";
import { changeTodolistFilterAC } from "@/features/todolists/model/todolists-reducer";
import type { FilterValues } from "@/app/App";
import { containerSx } from "@/common/styles/container.styles";

type Props = {
  id: string;
  filter: FilterValues;
};


const FilterButtons = ({id, filter}: Props) => {
    const dispatch = useAppDispatch();

     const changeFilter = (newFilter: FilterValues) => {
    dispatch(changeTodolistFilterAC({ id, filter: newFilter }));
  };
    return (
        <Box sx={containerSx}>
          <Button variant={filter === 'all' ? 'outlined' : 'text'}
                  color={'inherit'}
                  onClick={() => changeFilter('all')}>
            All
          </Button>
          <Button variant={filter === 'active' ? 'outlined' : 'text'}
                  color={'primary'}
                  onClick={() => changeFilter('active')}>
            Active
          </Button>
          <Button variant={filter === 'completed' ? 'outlined' : 'text'}
                  color={'secondary'}
                  onClick={() => changeFilter('completed')}>
            Completed
          </Button>
        </Box>
    );
};

export default FilterButtons;