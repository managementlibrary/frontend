import { LibraryBooks } from "@mui/icons-material";
import StatesCard from "./StatesCard";

const Dashboard = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to bg-purple-500 py-8">
            <div className="max-w-7xl px-4 sm:px-6 lg:px-8">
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
                    {[1, 1, 1, 1].map((item, index) => (
                        <StatesCard
                            bgColor="bg-indigo-100"
                            textColor={"text-indigo-600"}
                            icon={<LibraryBooks className="w-6 h-6 text-indigo-600" />}
                            value={"150+"}
                            title={"Sách trong thư viện"}
                            subtitle={"Số lượng sách hiện có trong thư viện"}
                            key={index}
                        />
                    ))}
                </div>
            </div>
        </div >
    );
};

export default Dashboard;
