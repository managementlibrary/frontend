import React from "react";
import GenreFilter from "./GenreFilter";
import {
    FormControl,
    InputAdornment,
    InputLabel,
    MenuItem,
    Select,
    TextField,
} from "@mui/material";
import { Search as SearchIcon, Sort } from "@mui/icons-material";
import { booksData, genresData } from "./data";
import BookCard from "./BookCard";

const genres = genresData;

const books = booksData;

const BookPage = () => {
    const [selectedGenreId, setSelectedGenreId] = React.useState(null);
    const [availabilityFilter, setAvailabilityFilter] = React.useState("");
    const [searchTerm, setSearchTerm] = React.useState("");
    const [sortBy, setSortBy] = React.useState("createAt");
    const [sortDirection, setSortDirection] = React.useState("asc");

    const handleGenreChange = (event) => {
        const genreId = event.target.value;
        setSelectedGenreId(genreId);
    };

    console.log("selected genre id:", selectedGenreId);

    const handleSortChange = (value) => {
        const [field, direction] = value.split("-");

        setSortBy(field);
        setSortDirection(direction.toUpperCase());
    };

    const getCurrentSortValue = () => {
        return `${sortBy}-${sortDirection.toLowerCase()}`;
    };

    return (
        <div className="min-h-screen bg-gradient-to-r from-indigo-50 via-white to-purple-50">
            {/* header*/}
            <div className="bg-white border-b border-gray-200 text-center">
                <div className="px-4 sm:px-6 lg:px-8 py-6">
                    <div className="text-4xl text-gray-900 mb-2">
                        <h3 className="font-bold">
                            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                Xem bộ sưu tập của chúng tôi{""}
                            </span>
                        </h3>
                        <p className="text-lg text-gray-600">
                            Khám phá hàng ngàn cuốn sách thuộc mọi thể loại.
                        </p>
                    </div>
                </div>
            </div>

            {/* main content*/}
            <div className="px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/** sidebar -filter */}
                    <aside className="lg:w-72 space-y-6">
                        {/** filterr container */}

                        <div className="space-y-6">
                            {/** genre filter */}
                            <GenreFilter onGenreSelect={handleGenreChange} genres={genres} />

                            {/** availability filter */}
                            <div className="bg-white rounded-xl shadow-md p-4 border border-gray-100">
                                <h3 className="text-lg font-bold text-gray-900 mb-4 pb-3 border-b border-gray-200">
                                    Bộ lọc trạng thái sách
                                </h3>
                                <FormControl fullWidth>
                                    <Select
                                        value={availabilityFilter}
                                        onChange={(e) => setAvailabilityFilter(e.target.value)}
                                    >
                                        <MenuItem value="ALL_BOOK">Tất cả</MenuItem>
                                        <MenuItem value="AVAILABLE_ONLY">Chỉ có sẵn</MenuItem>
                                        <MenuItem value="CHECKED_OUT">Đẫ kiểm tra</MenuItem>
                                    </Select>
                                </FormControl>
                            </div>
                        </div>

                        {/**  */}
                    </aside>

                    {/**  main content area */}
                    <main className="flex-1 space-y-6">

                        {/** search and sort */}
                        <div className="flex flex-col md:flex-row gap-4">
                            {/** search input */}
                            <div className="flex-1">
                                <TextField
                                    fullWidth
                                    placeholder="Tìm kiếm theo tiêu đề, tác giả hoặc thể loại..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    InputProps={{
                                        startAdorment: (
                                            <InputAdornment position="start">
                                                <SearchIcon className="text-gray-400" />
                                            </InputAdornment>
                                        ),
                                    }}
                                    sx={{
                                        "& .MuiOutlinedInput-root": {
                                            "&:hover fieldset": {
                                                borderColor: "#E5E7EB",
                                            },
                                            "&:Mui-focused fieldset": {
                                                borderColor: "#E5E7EB",
                                            },
                                        },
                                    }}
                                />
                            </div>

                            {/** sort dropdown */}
                            <div className="md:w-64">
                                <FormControl fullWidth>
                                    <InputLabel>Sắp xếp theo</InputLabel>
                                    <Select
                                        value={getCurrentSortValue()}
                                        onChange={(e) => handleSortChange(e.target.value)}
                                        label="Sắp xếp theo"
                                        startAdornment={
                                            <InputAdornment position="start">
                                                <Sort className="text-gray-400" />
                                            </InputAdornment>
                                        }
                                        sx={{
                                            "& .MuiOutlinedInput-notchedOutline": {
                                                borderColor: "#E5E7EB",
                                            },
                                            "&:hover .MuiOutlinedInput-notchedOutline": {
                                                borderColor: "#4F45E5",
                                            },
                                            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                                borderColor: "#4F45E5",
                                            },
                                        }}
                                    >
                                        <MenuItem value="title-asc">Tiêu đề (A-Z)</MenuItem>
                                        <MenuItem value="title-desc">Tiêu đề (Z-A)</MenuItem>
                                        <MenuItem value="author-asc">Tác giả (A-Z)</MenuItem>
                                        <MenuItem value="author-desc">Tác giả(Z-A)</MenuItem>
                                        <MenuItem value="createAt-asc">Mới nhất</MenuItem>
                                        <MenuItem value="createAt-desc">Cũ nhất</MenuItem>
                                    </Select>
                                </FormControl>
                            </div>

                        </div>

                        {/** books grid */}

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                            {books.map((book) => (<BookCard key={book.id} book={book} />))}

                        </div>

                    </main>
                </div>
            </div>
        </div>
    );
};

export default BookPage;
