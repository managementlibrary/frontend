import { AccessTime } from "@mui/icons-material";
import GetStatusChip from "./GetStatusChip";
import { Button, Chip } from "@mui/material";

const CurrentLoanCard = ({ loan }) => {
    return (
        <div className="flex items-center justify-between p-6 border-gray-200 rounded-2xl">
            <div className="flex items-center space-x-4 flex-1">
                <div className="">
                    <img
                        src={loan.bookCoverImage}
                        alt={loan.bookTitle}
                        className="w-16 h-24 rounded-lg"
                    />
                </div>
                <div className="flex-1">
                    <h4 className="text-lg font-bold text-gray-900 mb-1">
                        {loan.bookTitle}
                    </h4>
                    <p className="text-gray-600 mmb-2">{loan.bookAuthor}</p>

                    <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center space-x-2 text-sm">
                            <AccessTime sx={{ fontSize: 16 }} />
                            <span>
                                Ngày hết hạn: {new Date(loan.dueDate).toLocaleDateString()}
                            </span>
                        </div>

                        <GetStatusChip status={loan.status} />
                        <Chip
                            label={`${loan.remainingDays > 0 ? loan.remainingDays : loan.overdueDays} ngày ${loan.remainingDays >= 0 ? "còn lại" : "quá hạn"}`}
                            size="small"
                            variant="outlined"
                        />
                    </div>
                </div>
            </div>
            <div>
                <Button variant="outlined" color="primary">
                    Xem
                </Button>
            </div>
        </div>
    );
};

export default CurrentLoanCard;
