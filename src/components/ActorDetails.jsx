import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { IoArrowBackOutline } from "react-icons/io5";

const ActorDetails = () => {
  const { id } = useParams();
  const [actor, setActor] = useState(null);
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
    const fetchData = async () => {
            try {
                setLoading(true);

                const res = await fetch(
                    `https://api.themoviedb.org/3/person/${id}?language=en-US`,
                    options
                );

                const data = await res.json();
                setActor(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    // set loading spinner

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto mt-20 p-6 rounded-2xl shadow-lg bg-white/80 dark:bg-[#2E3440]/70 transition-colors">
      {/* Back Button */}
      <div className="mb-6">
        <button
          onClick={() => navigate("/actors")}
          className="inline-flex items-center gap-2 cursor-pointer px-5 py-2 font-bold rounded-lg 
                     bg-blue-500 text-white hover:bg-blue-600 dark:bg-[#81A1C1] dark:text-[#2E3440] dark:hover:bg-[#88C0D0] hover:scale-105 transition-all duration-200"
        >
          <IoArrowBackOutline size={20} /> Back To Actors
        </button>
      </div>

      {/* Actor Content */}
      <div className="flex flex-col md:flex-row gap-8">
        {/* Poster */}
        <img
          src={
            actor.profile_path
              ? `https://image.tmdb.org/t/p/w500${actor.profile_path}`
              : "/no-image.jpg"
          }
          alt={actor.name}
          className="w-64 h-96 object-cover rounded-xl shadow-md"
          loading="lazy"
        />

        {/* Details */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-[#ECEFF4]">
            {actor.name} {actor.birthday ? `(${actor.birthday.slice(0, 4)})` : ""}
          </h1>

          <p className="text-gray-700 dark:text-[#D8DEE9] mb-2">
            <span className="font-semibold">Born:</span> {actor.birthday}
            {actor.place_of_birth ? ` in ${actor.place_of_birth}` : ""}
          </p>

          <p className="mt-4 text-gray-800 dark:text-[#A3BE8C]">{actor.biography}</p>
        </div>
      </div>
    </div>
  );
};

export default ActorDetails;
