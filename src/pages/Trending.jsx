import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Trending = () => {
    const [movies, setMovies] = useState([]);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);

    const options = {
        method: "GET",
        headers: {
            accept: "application/json",
            Authorization:
                "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwMmFiMDFhMmY2MWVlZjBlMDgwMjcxMTRkYThjNWVmYSIsIm5iZiI6MTc1NzE2NDQ3Ny4zNDIwMDAyLCJzdWIiOiI2OGJjMzNiZGNiMDAyNDFhOGM0ZTVhMzQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.4J4RVqpB2gygaWvcR0DZOwlsBOp49mNECo3lslmWd4E",
        },
    };

    // Fetch From Api After Content Loaded

    useEffect(() => {
        setLoading(true);
        fetch(
            "https://api.themoviedb.org/3/trending/movie/day?language=en-US",
            options
        )
            .then((res) => res.json())
            .then((data) => {
                setMovies(data.results || []);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    // set loading spinner

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="mt-35">
            <div>
                <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-[#8FBCBB] to-[#5E81AC] text-4xl sm:text-5xl text-center font-bold mb-15 p-2">
                    Trending Movies
                </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-10">

                {/* Iteration at Results */}
                {movies.map((movie) => (
                    <div
                        key={movie.id}
                        onClick={() => navigate(`/trending/${movie.id}`)}
                        className="cursor-pointer rounded-2xl shadow-lg overflow-hidden border 
                     bg-white border-gray-200 hover:scale-105 transition 
                     dark:bg-[#2E3440]/60 dark:border-[#5E81AC]/20 dark:backdrop-blur-md"
                    >
                        <img
                            src={
                                movie.poster_path
                                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                                    : "/no-image.jpg"
                            }
                            alt={movie.title}
                            className="w-full h-172 sm:h-80 md:h-72 object-cover"
                        />
                        <div className="p-4">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-[#ECEFF4] truncate">
                                {movie.title}
                            </h2>
                            <p className="text-sm text-[#40646e] dark:text-[#88C0D0]">
                                {movie.release_date?.slice(0, 4)}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>

    )
}

export default Trending