import Box from "@mui/material/Box";
import { Button, Container, Drawer, List, ListItem, ListItemButton } from "@mui/material";
import * as React from "react";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Typography from "@mui/material/Typography";
import { useNavigate } from "@tanstack/react-router";

const drawerWidth = "40%";
const navItems = ['ProductList', 'error',"Login"];

export default function DrawerAppBar() {
    const [mobileOpen, setMobileOpen] = React.useState<null | HTMLElement>(null);
    const navigate = useNavigate({from:"/"});

    const handleDrawerToggle = (event: React.MouseEvent<HTMLElement>) => {
        setMobileOpen(event.currentTarget);
    };

    const handleCloseUserMenu = () => {
        setMobileOpen(null);
    };

    const handleNavItemClick = (navItems: string) => {
        navigate({to: `${navItems}`});
        handleCloseUserMenu();
    };

    const drawer = (
        <Box sx={{ textAlign: 'center'}}>
            <Container sx={{ display: "flex", justifyContent: "end" }}>
                <Button sx={{
                    mt: "25px",
                    fontSize: "16px",
                    fontFamily: 'samim',
                    fontWeight: 400,
                    textDecoration: 'underline',
                    p: 0,
                    mr: "-6px",
                    mb: 2,
                    textTransform: 'capitalize'
                }} onClick={handleCloseUserMenu}>
                    Close
                </Button>
            </Container>
            <List>
                {navItems.map((item) => (
                    <ListItem key={item} disablePadding sx={{ ml: 1 }}>
                        <ListItemButton sx={{ display: "flex", justifyContent: "start" }} onClick={() => handleNavItemClick(item)}>
                            <Typography sx={{textAlign: 'center', fontSize: "22px", fontWeight: "medium", fontFamily: 'samim'}}>
                                {item}
                            </Typography>
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </Box>
    );

    return (
        <Box sx={{width:"200px"}}>
            <IconButton
                size="large"
                edge="start"
                color="inherit"
                aria-label="open drawer"
                onClick={handleDrawerToggle}
                sx={{ mr: 2 }}
            >
                <MenuIcon />
            </IconButton>

            <Drawer
                variant="temporary"
                open={Boolean(mobileOpen)}
                onClose={handleCloseUserMenu}
                ModalProps={{
                    keepMounted: true, // Better open performance on mobile.
                }}
                sx={{
                    '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                }}
            >
                {drawer}
            </Drawer>
        </Box>
    )
}