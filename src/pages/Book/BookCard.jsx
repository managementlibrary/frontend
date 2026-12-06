import { Person } from "@mui/icons-material";
import { Button } from "@mui/material";

const BookCard = ({ book }) => {
    const handleViewDetails = () => {
        console.log(`viewing details for book: ${book.title}`);
    };

    return (
        <div
            className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all
duration-300 overflow-hidden cursor-pointer border border-gray-100 hover:-translate-y-1"
        >
            {/* Book Cover */}
            <div className="relative h-64 bg-gradient-to-br from-indigo-100 to-purple-100 overflow-hidden">
                <img
                    src={book.coverImageUrl}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
            </div>

            {/** book details */}

            <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                    {book.title}
                </h3>

                <div className="flex items-center space-x-2 text-gray-600 mb-3">
                    <Person sx={{ fontSize: 16 }} />
                    <span className="text-sm line-clamp-1">{book.author}</span>
                </div>

                {/** ISBN & copies info */}
                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                    <span>ISBN: {book.isbn}</span>
                    <span>
                        {book.availableCopies}/{book.totalCopies} bản sao
                    </span>
                </div>

                {/** desciption preview */}
                {book.description && (
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                        {book.description}
                    </p>
                )}

                {/** action buttons */}
                <div className="flex gap-2">
                    <Button
                        variant="outlined"
                        fullWidth
                        onClick={handleViewDetails}
                        sx={{
                            textTransform: "none",
                            borderColor: "#4F46E5",
                            fontWeight: 600,
                            "&:hover": {
                                borderColor: "#4338CA",
                                bgcolor: "#EEF2FF",
                            },
                        }}
                    >
                        Xem
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default BookCard;
