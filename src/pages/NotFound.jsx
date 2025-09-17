import { useNavigate } from "react-router-dom"

const NotFound = () => {
    const navigate = useNavigate();

    return (
        // notfound page
        <div className="flex flex-col items-center justify-center h-[70vh] text-center">
            <h1 className="text-6xl font-extrabold text-[#BF616A] drop-shadow-lg animate-bounce">
                404
            </h1>
            <p className="mt-3 text-lg text-[#D8DEE9]">
                Page not found
            </p>
            <button
                onClick={() => navigate("/")}
                className="mt-6 bg-[#5E81AC] text-[#ECEFF4] px-6 py-2 rounded-xl font-semibold shadow-md 
                           hover:bg-[#81A1C1] hover:scale-105 transition-all duration-300"
            >
                Back To Home
            </button>
        </div>
    )
}

export default NotFound
