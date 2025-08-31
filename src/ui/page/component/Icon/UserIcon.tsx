import * as React from "react";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Typography from "@mui/material/Typography";
import {IconButton, Tooltip} from "@mui/material";
import AccountCircle from "@mui/icons-material/AccountCircle";
import Box from "@mui/material/Box";
import {signOut} from "../../../../authService/FirebaseAuthService.ts";

// const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];

export default function UserIcon() {
    const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(null);

    const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };

    return (
        <Box>
            <Tooltip
                title="Open Settings">
                <IconButton onClick={handleOpenUserMenu} sx={{p: "5px"}}>
                    <AccountCircle/>
                </IconButton>
            </Tooltip>
            <Menu
                sx={{mt: '45px'}}
                id="menu-appbar"
                anchorEl={anchorElUser}
                anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                keepMounted
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                open={Boolean(anchorElUser)}
                onClose={handleCloseUserMenu}
            >

                    <MenuItem onClick={handleCloseUserMenu}>
                        <Typography sx={{textAlign: 'center'}}>Profile</Typography>
                    </MenuItem>
                <MenuItem onClick={signOut}>
                    <Typography sx={{textAlign: 'center'}}>Log Out</Typography>
                </MenuItem>
            </Menu>
        </Box>
    )
}