import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import DrawerAppBar from "./DrawerAppBar.tsx";
import Box from "@mui/material/Box";
import {Link} from '@tanstack/react-router';
import HeartIcon from "../Icon/HeartIcon.tsx";
// import ShoppingBagIcon from "../Icon/ShoppingBagIcon.tsx";
// import UserIcon from "../Icon/UserIcon.tsx";
import ShoppingCartIcon from "../Icon/ShoppingCartIcon.tsx";
import LoginIcon from "../Icon/LoginIcon.tsx";
import {useContext} from "react";
import {LoginUserContext} from "../../../../context/LoginUserContext.tsx";
import UserIcon from "../Icon/UserIcon.tsx";

export default function NavBar() {
    const loginUser = useContext(LoginUserContext);

    const renderLoginContainer = () => {
        if (loginUser) {
            return (<UserIcon/>
            )
        } else if (loginUser === null) {
            return (
                <LoginIcon/>
            )
        } else {
            return (<></>
            )
        }
    }

    return (
        <Box sx={{mb: "96px"}}>
            <AppBar position="fixed" color="inherit" elevation={1}>
                <Toolbar sx={{justifyContent: "space-between"}}>
                    <DrawerAppBar/>
                    <Link to={"/"}
                          style={{

                              textAlign: "center",
                              fontFamily: '"Segoe UI Symbol"',
                              fontWeight: "bold",
                              fontSize: "30px",
                              letterSpacing: '.001rem',
                              color: 'inherit',
                              textDecoration: "none",
                          }}>
                        LEGEND
                    </Link>
                    <Box sx={{display: "flex", width: "200px", justifyContent: "end"}}>
                        <HeartIcon/>
                        <ShoppingCartIcon/>
                        {renderLoginContainer()}


                    </Box>
                </Toolbar>
            </AppBar>
        </Box>
    );
}