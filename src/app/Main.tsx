import Todolists from "@/features/todolists/ui/Todolists/Todolists";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid2";
import { v1 } from "uuid";
import { CreateItemForm } from "../common/components/CreateItemForm/CreateItemForm";
import { createTodolistAC } from "@/features/todolists/model/todolists-reducer";
import { useAppDispatch } from "@/common/hooks/useAppDispatch";

export const Main = () => {
  const dispatch = useAppDispatch();

  const createTodolist = (title: string) => {
    const id = v1();
    dispatch(createTodolistAC({ title, id }));
  };

  return (
    <>
      <Container maxWidth={"lg"}>
        <Grid container sx={{ mb: "30px" }}>
          <CreateItemForm onCreateItem={createTodolist} />
        </Grid>
        <Grid container spacing={4}>
          <Todolists />
        </Grid>
      </Container>
    </>
  );
};

export default Main;
