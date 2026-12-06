import { Box, Card, Tab, Tabs } from "@mui/material";
import { tabs } from "./tab";
import { useState } from "react";
import { loans } from "./loans";
import LoanCard from "./LoanCard";

const MyLoans = () => {
    const [activeTab, setActiveTab] = useState(0);

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-500 py-8">
            <div className="px-4 sm:px-6 lg:px-8">
                {/** header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 mb-2 flex- items-center space-x-3">
                        <span className="text-5xl">📚</span>
                        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            Những cuốn sách đã mượn
                        </span>
                    </h1>
                    <p className="text-lg text-gray-600">
                        Quản lý việc mượn sách, theo dõi ngày đến hạn và gia hạn sách.
                    </p>
                </div>

                {/** tabs */}
                <Card className="mb-6">
                    <Box
                        sx={{
                            BorderBottom: 1,
                            BorderColor: "divider",
                        }}
                    >
                        <Tabs
                            value={activeTab}
                            onChange={(e, newValue) => setActiveTab(newValue)}
                            aria-label="loan tabs"
                        >
                            {tabs.map((tab) => (
                                <Tab key={tab.lable} label={tab.lable} />
                            ))}
                        </Tabs>
                    </Box>
                </Card>

                {/** loan list */}
                <div className="space-y-4">
                    {loans.map((loan) => <LoanCard key={loan.id} loan={loan} />)}
                </div>
            </div>
        </div>
    );
};

export default MyLoans;
