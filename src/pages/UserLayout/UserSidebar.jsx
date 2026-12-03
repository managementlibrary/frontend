import { Box, Drawer } from "@mui/material";
import SidebarDrawer from "./SidebarDrawer";

const drawerWidth = "300px";
const UserSidebar = () => {
    return (
        <Box
            component={"nav"}
            sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
        >
            {/* desktop drawer */}

            <Drawer
                variant="permanent"
                sx={{
                    display: { xs: "none", md: "block" },
                    "& .MuiDrawer-paper": {
                        boxSizing: "border-box",
                        width: drawerWidth,
                        border: "none",
                    },
                }}
                open
            >
                <SidebarDrawer />
            </Drawer>
        </Box >
    );
};

export default UserSidebar;
