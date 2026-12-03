import { Chip } from "@mui/material";

const GetStatusChip = ({ status }) => {
    const configs = {
        ACTIVE: { label: "Đang hoạt động", color: "success" },
        OVERDUE: { label: "Quá hạn", color: "error" },
        PENDING: { label: "Chưa giải quyết", color: "warning" },
        READY: { label: "Sẵn sàng để nhận", color: "info" },
    };
    const config = configs[status] || {
        label: "Không xác định",
        color: "default",
    };
    return <Chip label={config.label} color={config.color} size="small" />;
};

export default GetStatusChip;
