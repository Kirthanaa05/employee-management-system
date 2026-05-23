import {
    AppBar,
    Box,
    Button,
    Drawer,
    List,
    ListItemButton,
    ListItemText,
    Toolbar,
    Typography
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import TaskIcon from "@mui/icons-material/Task";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import EventNoteIcon from "@mui/icons-material/EventNote";

import { Link } from "react-router-dom";

const drawerWidth = 240;

function DashboardLayout({ children }) {

    const role = localStorage.getItem("role");

    return (

        <Box sx={{ display: "flex" }}>

            <AppBar
                position="fixed"
                sx={{
                    zIndex: 1201,
                    background:
                        "linear-gradient(90deg, #1976d2, #42a5f5)",
                }}
            >

                <Toolbar
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                    }}
                >

                    <Typography
                        variant="h6"
                        fontWeight="bold"
                    >
                        Employee Management System
                    </Typography>

                    <Button
                        color="inherit"
                        onClick={() => {

                            localStorage.removeItem("token");
                            localStorage.removeItem("role");

                            window.location.href = "/";
                        }}
                    >
                        Logout
                    </Button>

                </Toolbar>

            </AppBar>

            <Drawer
                variant="permanent"
                sx={{
                    width: drawerWidth,
                    flexShrink: 0,

                    "& .MuiDrawer-paper": {
                        width: drawerWidth,
                        boxSizing: "border-box",
                        marginTop: "64px",
                    },
                }}
            >

                <List>

                    {/* Dashboard - ADMIN ONLY */}

                    {role === "ADMIN" && (

                        <ListItemButton
                            component={Link}
                            to="/dashboard"
                        >

                            <DashboardIcon
                                sx={{ marginRight: 1 }}
                            />

                            <ListItemText
                                primary="Dashboard"
                            />

                        </ListItemButton>

                    )}

                    {/* Employees - ADMIN ONLY */}

                    {role === "ADMIN" && (

                        <ListItemButton
                            component={Link}
                            to="/employees"
                        >

                            <PeopleIcon
                                sx={{ marginRight: 1 }}
                            />

                            <ListItemText
                                primary="Employees"
                            />

                        </ListItemButton>

                    )}

                    {/* Tasks */}

                    <ListItemButton
                        component={Link}
                        to="/tasks"
                    >

                        <TaskIcon
                            sx={{ marginRight: 1 }}
                        />

                        <ListItemText
                            primary={
                                role === "ADMIN"
                                    ? "Tasks"
                                    : "My Tasks"
                            }
                        />

                    </ListItemButton>

                    {/* Attendance */}

                    <ListItemButton
                        component={Link}
                        to="/attendance"
                    >

                        <AccessTimeIcon
                            sx={{ marginRight: 1 }}
                        />

                        <ListItemText
                            primary="Attendance"
                        />

                    </ListItemButton>

                    {/* Leaves */}

                    <ListItemButton
                        component={Link}
                        to="/leaves"
                    >

                        <EventNoteIcon
                            sx={{ marginRight: 1 }}
                        />

                        <ListItemText
                            primary="Leaves"
                        />

                    </ListItemButton>

                </List>

            </Drawer>

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    marginTop: "64px",
                }}
            >

                {children}

            </Box>

        </Box>
    );
}

export default DashboardLayout;