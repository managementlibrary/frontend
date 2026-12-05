import React from "react";
import GenreFilter from "./GenreFilter";
import { FormControl, MenuItem, Select } from "@mui/material";

const genres = [
    {
        "active": true,
        "bookCount": 45,
        "code": "FANTASY",
        "createdAt": "2025-10-10T10:43:50.987654",
        "description": "Genre that features magical elements, mythical creatures, and imaginary worlds.",
        "displayOrder": 1,
        "id": 1,
        "name": "Fantasy",
        "parentGenreId": null,
        "parentGenreName": null,
        "subGenres": null,
        "updatedAt": "2025-10-10T10:43:50.987654"
    },
    {
        "active": true,
        "bookCount": 38,
        "code": "SCIENCE_FICTION",
        "createdAt": "2025-10-10T10:43:50.987654",
        "description": "Genre based on futuristic technology, space exploration, scientific discoveries, and advanced civilizations.",
        "displayOrder": 2,
        "id": 2,
        "name": "Science Fiction",
        "parentGenreId": null,
        "parentGenreName": null,
        "subGenres": null,
        "updatedAt": "2025-10-10T10:43:50.987654"
    },
    {
        "active": true,
        "bookCount": 32,
        "code": "MYSTERY",
        "createdAt": "2025-10-10T10:43:50.987654",
        "description": "Genre that revolves around solving crimes, uncovering secrets, and investigating mysterious events.",
        "displayOrder": 3,
        "id": 3,
        "name": "Mystery",
        "parentGenreId": null,
        "parentGenreName": null,
        "subGenres": null,
        "updatedAt": "2025-10-10T10:43:50.987654"
    },
    {
        "active": true,
        "bookCount": 50,
        "code": "ROMANCE",
        "createdAt": "2025-10-10T10:43:50.987654",
        "description": "Genre that focuses on love, relationships, emotional connections, and romantic experiences.",
        "displayOrder": 4,
        "id": 4,
        "name": "Romance",
        "parentGenreId": null,
        "parentGenreName": null,
        "subGenres": null,
        "updatedAt": "2025-10-10T10:43:50.987654"
    },
    {
        "active": true,
        "bookCount": 27,
        "code": "THRILLER",
        "createdAt": "2025-10-10T10:43:50.987654",
        "description": "Genre characterized by suspense, tension, unexpected twists, and exciting plot developments.",
        "displayOrder": 5,
        "id": 5,
        "name": "Thriller",
        "parentGenreId": null,
        "parentGenreName": null,
        "subGenres": null,
        "updatedAt": "2025-10-10T10:43:50.987654"
    },
    {
        "active": true,
        "bookCount": 22,
        "code": "HORROR",
        "createdAt": "2025-10-10T10:43:50.987654",
        "description": "Genre designed to evoke fear, suspense, and psychological tension through frightening stories and supernatural elements.",
        "displayOrder": 6,
        "id": 6,
        "name": "Horror",
        "parentGenreId": null,
        "parentGenreName": null,
        "subGenres": null,
        "updatedAt": "2025-10-10T10:43:50.987654"
    },
    {
        "active": true,
        "bookCount": 19,
        "code": "HISTORICAL_FICTION",
        "createdAt": "2025-10-10T10:43:50.987654",
        "description": "Genre that presents fictional stories set in historical periods with realistic cultural and social backgrounds.",
        "displayOrder": 7,
        "id": 7,
        "name": "Historical Fiction",
        "parentGenreId": null,
        "parentGenreName": null,
        "subGenres": null,
        "updatedAt": "2025-10-10T10:43:50.987654"
    },
    {
        "active": true,
        "bookCount": 35,
        "code": "ADVENTURE",
        "createdAt": "2025-10-10T10:43:50.987654",
        "description": "Genre featuring exciting journeys, dangerous challenges, exploration, and heroic adventures.",
        "displayOrder": 8,
        "id": 8,
        "name": "Adventure",
        "parentGenreId": null,
        "parentGenreName": null,
        "subGenres": null,
        "updatedAt": "2025-10-10T10:43:50.987654"
    },
    {
        "active": true,
        "bookCount": 24,
        "code": "BIOGRAPHY",
        "createdAt": "2025-10-10T10:43:50.987654",
        "description": "Genre that tells the life stories, achievements, experiences, and challenges of real people.",
        "displayOrder": 9,
        "id": 9,
        "name": "Biography",
        "parentGenreId": null,
        "parentGenreName": null,
        "subGenres": null,
        "updatedAt": "2025-10-10T10:43:50.987654"
    },
    {
        "active": true,
        "bookCount": 41,
        "code": "SELF_HELP",
        "createdAt": "2025-10-10T10:43:50.987654",
        "description": "Genre focused on personal development, self-improvement, motivation, and practical life guidance.",
        "displayOrder": 10,
        "id": 10,
        "name": "Self-Help",
        "parentGenreId": null,
        "parentGenreName": null,
        "subGenres": null,
        "updatedAt": "2025-10-10T10:43:50.987654"
    }
]
const BookPage = () => {

    const [selectedGenreId, setSelectedGenreId] = React.useState(null);
    const [availabilityFilter, setAvailabilityFilter] = React.useState('');

    const handleGenreChange = (event) => {
        const genreId = event.target.value;
        setSelectedGenreId(genreId)
    }

    console.log("selected genre id:", selectedGenreId);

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

                    {/* sidebar -filter*/}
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

                </div>
            </div>
        </div>
    );
};

export default BookPage;    
