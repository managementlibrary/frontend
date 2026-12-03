import { AutoAwesome, LibraryBooks } from "@mui/icons-material";
import StatesCard from "./StatesCard";
import { statesConfig } from "./StatesConfig";
import { Box, LinearProgress, Tab, Tabs } from "@mui/material";
import React from "react";
import CurrentLoans from "./CurrentLoans";
import Reservation from "./Reservation";
import ReadingHistory from "./ReadingHistory";
import Recommandation from "./Recommandation";

const Dashboard = () => {
    const [activeTab, setActiveTab] = React.useState(0);
    const handleTabChange = (event, newValue) => {
        setActiveTab(newValue);
    };

    const stateData = statesConfig({
        myLoans: [1, 2, 3],
        reservations: [1, 2],
        stats: { readingStreak: 5 },
    });

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to bg-purple-500 py-8">
            <div className="max-w-8xl px-4 sm:px-6 lg:px-8">
                <div className="mb-8 animate-fade-in-up">
                    <h1 className="text-4xl font-bold text-indigo-500 mb-2">
                        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            Bảng Điều Khiển
                        </span>
                    </h1>
                    <p className="text-lg text-gray-600">
                        Chào mừng bạn đến với bảng điều khiển!
                    </p>
                </div>

                {/* state card */}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stateData.map((item) => (
                        <StatesCard
                            bgColor={item.bgColor}
                            textColor={item.textColor}
                            icon={item.icon}
                            value={item.value}
                            title={item.title}
                            subtitle={item.subtitle}
                            key={item.id}
                        />
                    ))}
                </div>

                {/* Reading Progress */}
                <div className="bg-white rounded-2xl shadow-2xl p-6 mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-1">
                                Tiến Trình Đọc Sách
                            </h3>
                            <p className="text-gray-600">{250} / 1000 sách</p>
                        </div>
                        <div className="p-3 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full rounded-full">
                            <AutoAwesome sx={{ fontSize: 32, color: "#4F46E5" }} />
                        </div>
                    </div>

                    <LinearProgress
                        variant="determinate"
                        value={25}
                        sx={{
                            height: 12,
                            borderRadius: 6,
                            backgroundColor: "#E0E7FF",
                            "& .MuiLinearProgress-bar": {
                                background: "linear-gradient(90deg,#4F46E5 0%, #9333EA 100%)",
                                borderRadius: 6,
                            },
                        }}
                    />
                    <p className="text-sm text-gray-700 mt-2">25% hoàn thành</p>
                </div>
                {/* tab section */}
                <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                    <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                        <Tabs
                            sx={{
                                "& .MuiTab-root": {
                                    textTransform: "none",
                                    fontWeight: 600,
                                    fontSize: "1rem",
                                },
                                "& .Mui-selected": {
                                    color: "#4F46E5",
                                },
                                "& .MuiTabs-indicator": {
                                    backgroundColor: "#4F46E5",
                                },
                            }}
                            value={activeTab}
                            onChange={handleTabChange}
                            aria-label="basic tabs example"
                        >
                            <Tab label="Sách đang đọc" />
                            <Tab label="Thống kê" />
                            <Tab label="Lịch sử" />
                            <Tab label="Khuyến nghị" />
                        </Tabs>
                    </Box>

                    {/* Current loans tab */}
                    {activeTab === 0 && <CurrentLoans />}

                    {/* Reservation tab */}
                    {activeTab === 1 && <Reservation />}

                    {/* Reading history tab */}
                    {activeTab === 2 && <ReadingHistory />}

                    {/* Recommendation tab */}
                    {activeTab === 3 && <Recommandation />}

                </div>
            </div>
        </div>
    );
};

export default Dashboard;
