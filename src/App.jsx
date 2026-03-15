import { useState } from "react";
import { MonitorPlay, Search } from "lucide-react";
import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_KEY;

const App = () => {
    const [inputValue, setInputValue] = useState("");
    const [movieResponse, setMovieResponse] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    if (loading) {
        return (
            <div className="min-h-screen w-full bg-slate-950 flex flex-col items-center justify-center">
                <div className="w-12 h-12 border-4 border-slate-800 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
                <p className="text-slate-400 font-medium animate-pulse">
                    Searching for the best movies...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen w-full bg-slate-950 p-8 flex justify-center items-start">
                <div className="flex items-center gap-4 p-3 bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl w-fit h-fit">
                    <p className="text-red-500 font-semibold tracking-wide">
                        An error occurred: {error.message}
                    </p>
                </div>
            </div>
        );
    }

    const handleSearch = () => {
        if (!inputValue) {
            return alert("Field is empty, write something...");
        }

        setLoading(true);

        axios
            .get(
                `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${inputValue}`,
            )
            .then((response) => setMovieResponse(response.data))
            .catch((err) => {
                setError(err);
            })
            .finally(() => setLoading(false));
    };

    return (
        <div className="min-h-screen w-full bg-slate-950 p-4 md:p-8 flex flex-col items-center">
            <div className="w-full flex justify-center mb-12">
                <div className="flex flex-col sm:flex-row items-center gap-3 p-3 bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl w-full max-w-2xl transition-all">
                    <div className="flex items-center gap-2 text-indigo-400 px-2">
                        <MonitorPlay size={24} />
                        <span className="text-slate-300 font-semibold tracking-wide hidden sm:inline whitespace-nowrap">
                            Movie browser:
                        </span>
                    </div>

                    <div className="relative w-full">
                        <label htmlFor="movieSearch" className="sr-only">
                            Search movie
                        </label>
                        <input
                            type="text"
                            name="movieSearch"
                            id="movieSearch"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Search movie title..."
                            className="w-full bg-slate-800 text-slate-100 border border-slate-700 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-slate-500 text-sm md:text-base"
                        />
                    </div>

                    <button
                        type="submit"
                        onClick={handleSearch}
                        className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 text-white p-2.5 rounded-xl transition-all active:scale-95 shadow-lg shadow-indigo-500/20 flex items-center justify-center min-w-[50px]"
                    >
                        <Search size={20} />
                        <span className="sm:hidden ml-2 font-medium">
                            Search
                        </span>
                    </button>
                </div>
            </div>

            <div className="w-full max-w-7xl">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-8">
                    {movieResponse?.results?.map((movie) => (
                        <div
                            key={movie.id}
                            className="group relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 transition-all duration-300 hover:scale-[1.03] hover:border-indigo-500 shadow-lg hover:shadow-indigo-500/20"
                        >
                            <div className="aspect-2/3 w-full overflow-hidden bg-slate-800">
                                {movie.poster_path ? (
                                    <img
                                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                        alt={movie.title}
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-slate-500 italic p-4 text-center text-xs">
                                        Poster not available
                                    </div>
                                )}
                            </div>

                            <div className="p-3 md:p-4">
                                <h3 className="text-slate-100 font-bold text-xs md:text-sm line-clamp-1 group-hover:text-indigo-400 transition-colors">
                                    {movie.title}
                                </h3>
                                <div className="flex items-center justify-between mt-2">
                                    <span className="text-[10px] md:text-xs text-slate-500">
                                        {movie.release_date
                                            ? movie.release_date.split("-")[0]
                                            : "N/A"}
                                    </span>
                                    <span className="flex items-center gap-1 text-[10px] md:text-xs font-bold text-yellow-500 bg-yellow-500/10 px-1.5 py-0.5 rounded">
                                        ★ {movie.vote_average?.toFixed(1)}
                                    </span>
                                </div>
                            </div>

                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 hidden md:flex flex-col justify-end">
                                <p className="text-[10px] text-slate-300 line-clamp-4 mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    {movie.overview}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {movieResponse?.results?.length === 0 && (
                    <div className="text-center py-20 text-slate-500">
                        <p>
                            No movies found. Try searching for something else!
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default App;
