import CurrentLoanCard from "./CurrentLoanCard";

const loan = {
    bookTitle: "The Great Gatsby",
    bookAuthor: "F. Scott Fitzgerald",
    bookCoverImage:
        "https://images-na.ssl-images-amazon.com/images/I/81af+MCATTL.jpg",
    dueDate: "2023-09-15T00:00:00Z",
    status: "ACTIVE",
    remainingDays: 5,
    overdueDays: 0,
};
const CurrentLoans = () => {
    return (
        <div className="p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Cuốn sách bạn đang đọc
            </h3>

            <div className="space-y-4">
                {/* List of current loans here */}
                {[1, 1, 1, 1].map((item, index) => (
                    <CurrentLoanCard loan={loan} key={index} />
                ))}
            </div>
        </div>
    );
};

export default CurrentLoans;
