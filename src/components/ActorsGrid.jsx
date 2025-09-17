import { useNavigate } from "react-router-dom";

const ActorsGrid = ({ results }) => {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 px-6">
      
      {/* Iteration at Results */}
      {results.map((actor) => (
        <div
          key={actor.id}
          onClick={() => navigate(`/actors/${actor.id}`)}
          className="cursor-pointer rounded-2xl shadow-lg overflow-hidden border 
                     bg-white border-gray-200 hover:scale-105 transition 
                     dark:bg-[#2E3440]/60 dark:border-[#5E81AC]/20 dark:backdrop-blur-md"
        >
          <img
            src={
              actor.profile_path
                ? `https://image.tmdb.org/t/p/w500${actor.profile_path}`
                : "/no-image.jpg"
            }
            alt={actor.name}
            className="w-full h-72 object-cover"
            loading="lazy"
          />
          <div className="p-4">
            <h2 className="text-lg font-bold truncate text-gray-900 dark:text-[#ECEFF4]">
              {actor.name}{" "}
              {actor.birthday ? `(${actor.birthday.slice(0, 4)})` : ""}
            </h2>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ActorsGrid;
