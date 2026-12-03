import { Box, Toolbar } from "@mui/material";
import { Outlet } from "react-router";
import UserSidebar from "./UserSidebar";
import Navbar from "./Navbar";

const drawerWidth = "240px";
const UserLayout = () => {
    return (
        <Box sx={{ display: "flex", minHeight: "100vh", bgColor: "white" }}>
            {/* app bar */}
            <Navbar />

            {/* profile menu */}

            {/* user sidebar */}
            <UserSidebar />

            {/* main content */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    width: { md: `calc(100% - ${drawerWidth}px)` },
                    minHeight: "100vh",
                }}
            >
                <Toolbar />
                <Box>
                    <Outlet />
                </Box>
            </Box>
        </Box>
    );
};

export default UserLayout;
