import { NavButton } from "@/common/components/NavButton/NavButton"
import { AppBar, Container, IconButton, Switch, Toolbar } from "@mui/material"
import MenuIcon from "@mui/icons-material/Menu";
import { useAppDispatch } from "@/common/hooks/useAppDispatch"
import { useAppSelector } from "@/common/hooks/useAppSelector"
import { selectThemeMode } from "@/app/theme-selectors"
import { changeThemeModeAC } from "@/app/app-reducer"
import { getTheme } from "@/common/theme/theme"
import { containerSx } from "@/common/styles/container.styles";


export const Header = () => {
    const dispatch = useAppDispatch()
    const themeMode = useAppSelector(selectThemeMode)
    const theme = getTheme(themeMode)

    const changeMode = () => {
      const newMode = themeMode === 'light' ? 'dark' : 'light'
      dispatch(changeThemeModeAC(newMode))
    }


    return(
        <>
        <AppBar position="static" sx={{ mb: "30px" }}>
          <Toolbar>
            <Container maxWidth={"lg"} sx={containerSx}>
              <IconButton color="inherit">
                <MenuIcon />
              </IconButton>
              <div>
                <NavButton>Sign in</NavButton>
                <NavButton>Sign up</NavButton>
                <NavButton background={theme.palette.primary.dark}>
                  Faq
                </NavButton>
                <Switch color={"default"} onChange={changeMode} />
              </div>
            </Container>
          </Toolbar>
        </AppBar>
        </>
    )
}