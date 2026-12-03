import {
    Menu as MenuIcon,
    Dashboard as DashboardIcon,
    MenuBook as MenuBookIcon,
    EventNote as EvenNoteIcon,
    CardMembership as CardMembershipIcon,
    Favorite as FavoriteIcon,
    Person as PersonIcon,
    Settings as SettingsIcon,
    Logout as LogoutIcon,
    Notifications as NotificationsIcon,
    Search as SearchIcon,
    ChevronLeft as ChevronLeftIcon,
    Receipt as ResceiptIcon,
} from "@mui/icons-material";

export const secondaryItems = [
    {
        title: "Trang cá nhân",
        path: "/trang-ca-nhan",
        icon: <PersonIcon />,
    },
    {
        title: "Cài đặt",
        path: "/cai-dat",
        icon: <SettingsIcon />,
    },
];

export const navigationItems = [
    {
        title: "Thống kê",
        path: "/",
        icon: <DashboardIcon />,
        description: "Tổng quan & Thống kê",
    },
    {
        title: "Tìm kiếm sách",
        path: "/tim-kiem-sach",
        icon: <MenuBookIcon />,
        description: "Khám phá thư viện",
    },
    {
        title: "Lịch sử mượn",
        path: "/lich-su-muon",
        icon: <EvenNoteIcon />,
        description: "Hoạt động & lịch sử",
        badge: "loans",
    },
    {
        title: "Đặt trước",
        path: "/dat-truoc",
        icon: <EvenNoteIcon />,
        description: "Đặt giữ sách",
        badge: "reservations",
    },
    {
        title: "Tiền phạt",
        path: "/tien-phat",
        icon: <ResceiptIcon />,
        description: "Khoản tiền phạt",
        badge: "fines",
    },
    {
        title: "Đăng ký",
        path: "/dang-ky",
        icon: <CardMembershipIcon />,
        description: "Quản lý kế hoạch",
        badge: "subscription",
    },
    {
        title: "Sách yêu thích",
        path: "/sach-yeu-thich",
        icon: <FavoriteIcon />,
        description: "Danh sách yêu thích",
    },
];
