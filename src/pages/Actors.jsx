import HeroActors from "../components/HeroActors"
import { useState, useEffect } from "react";
import ActorsGrid from "../components/ActorsGrid";
import { MdOutlineSearch } from "react-icons/md";

const Actors = () => {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwMmFiMDFhMmY2MWVlZjBlMDgwMjcxMTRkYThjNWVmYSIsIm5iZiI6MTc1NzE2NDQ3Ny4zNDIwMDAyLCJzdWIiOiI2OGJjMzNiZGNiMDAyNDFhOGM0ZTVhMzQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.4J4RVqpB2gygaWvcR0DZOwlsBOp49mNECo3lslmWd4E'
        }
    };

    // Fetch From Api After Content Loaded
    useEffect(() => {
        if (!query) return;

        const fetchData = async () => {
            try {
                setLoading(true);

                const res = await fetch(
                    `https://api.themoviedb.org/3/search/person?query=${query}&include_adult=false&language=en-US&page=1`,
                    options
                );

                const data = await res.json();
                setResults(data.results || []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [query]);


    // Handle Input Value
    const handleChange = (e) => {
        const value = e.target.value;
        setQuery(value);

        if (value.trim() === "") {
            setResults([]);
        }
    };

    return (
        <div className="mt-10 md:mt-20 px-4">

            {/* Hero Section */}
            <HeroActors />

            {/* Search Bar */}
            <div className="flex justify-center mt-8 md:mt-10 lg:mt-12 relative max-w-2xl mx-auto">
                <input
                    type="text"
                    placeholder="Search actors..."
                    value={query}
                    onChange={handleChange}
                    className="px-4 py-3 rounded-xl w-full 
                    bg-[#FFFFFF] dark:bg-[#2E3440]/70 
                    border border-[#D8DEE9] dark:border-[#5E81AC]/30 
                    text-[#2E3440] dark:text-[#ECEFF4] 
                    placeholder-[#4C566A] dark:placeholder-[#D8DEE9]/60 
                    focus:outline-none focus:border-[#5E81AC] dark:focus:border-[#81A1C1] 
                    transition pr-12"
                />
                <span className="text-2xl text-[#4C566A] dark:text-[#D8DEE9]/70 absolute right-3 top-1/2 transform -translate-y-1/2">
                    <MdOutlineSearch />
                </span>
            </div>

            {/* Actors Grid */}
            <div className="mt-10 md:mt-12 lg:mt-16 mb-8 md:mb-10">
                {loading ? (
                    <div className="flex justify-center items-center py-10">
                        <div className="spinner"></div>
                    </div>
                ) : (
                    <ActorsGrid results={results} />
                )}
            </div>

            {/* Show welcome message */}

            {!query ?
                <div className="flex justify-center">
                    <div
                        className="text-center mt-12 w-[60%] p-8 rounded-2xl shadow-lg 
               bg-[#FFFFFF] dark:bg-[#2E3440]/70 
               border border-[#D8DEE9] dark:border-[#5E81AC]/30 
               text-[#2E3440] dark:text-[#ECEFF4] 
               transition"
                    >
                        <h2
                            className="text-3xl md:text-4xl font-extrabold 
                 bg-gradient-to-r from-green-600 via-teal-500 to-blue-600 
                 bg-clip-text text-transparent"
                        >
                            Ready to Explore?
                        </h2>
                        <p className="mt-3 text-lg">
                            Discover the world of your favorite actors by searching above.
                        </p>
                    </div>
                </div>

                :
                <div className="flex justify-center">
                    <div
                        className="text-center mt-12 w-[60%] p-8 rounded-2xl shadow-lg 
               bg-[#FFFFFF] dark:bg-[#2E3440]/70 
               border border-[#D8DEE9] dark:border-[#5E81AC]/30 
               text-[#2E3440] dark:text-[#ECEFF4] 
               transition"
                    >
                        <h2
                            className="text-3xl md:text-4xl font-extrabold 
                 bg-gradient-to-r from-green-600 via-teal-500 to-blue-600 
                 bg-clip-text text-transparent"
                        >
                            Mission Accomplished!
                        </h2>
                        <p className="mt-3 text-lg">
                            You've explored {results.length} results!
                        </p>
                    </div>
                </div>

            }

        </div>
    );
};

export default Actors;
