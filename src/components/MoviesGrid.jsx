import { useNavigate } from "react-router-dom";

const MoviesGrid = ({ results }) => {
    const navigate = useNavigate();

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 px-6">
            
            {/* Iteration at Results */}
            {results.map((movie) => (
                <div
                    key={movie.id}
                    onClick={() => navigate(`/${movie.id}`)}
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
                        className="w-full h-72 object-cover"
                        loading="lazy"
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
    );
};

export default MoviesGrid;
