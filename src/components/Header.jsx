import { useNavigate, useLocation, Link } from "react-router-dom";
import { BiSolidCameraMovie } from "react-icons/bi";
import { FaSun } from "react-icons/fa";
import { FaMoon } from "react-icons/fa6";
import { BsList } from "react-icons/bs";
import { MdCancel } from "react-icons/md";
import { useEffect, useState } from "react";

const Header = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { name: "Movies", path: "/" },
        { name: "Actors", path: "/actors" },
        { name: "Trending", path: "/trending" },
    ];

    const [theme, setTheme] = useState(
        localStorage.theme === "dark"
            ? "dark"
            : "light"
    );

    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === "dark") {
            root.classList.add("dark");
            localStorage.theme = "dark";
        } else {
            root.classList.remove("dark");
            localStorage.theme = "light";
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };

    return (
        // header

        <nav className="flex justify-center text-[#2E3440] dark:text-[#D8DEE9]">
            <div className="fixed top-4 w-[90%] max-w-6xl z-50 border border-[#D8DEE9]/30 bg-[#ECEFF4]/70 dark:bg-[#2E3440]/70 backdrop-blur-xl rounded-2xl shadow-lg">
                <div className="px-6">
                    <div className="flex justify-between items-center h-16">
                        {/* Logo */}
                        <div className="flex items-center gap-3 pl-2">
                            <div className="text-2xl text-white dark:text-[#2E3440] bg-[#81A1C1] w-10 h-10 flex justify-center items-center p-2 rounded-xl shadow-lg">
                                <BiSolidCameraMovie />
                            </div>
                            <Link
                                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                                to="/"
                                className="text-lg font-bold tracking-wide hover:text-[#81A1C1] transition"
                            >
                                Cine
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8FBCBB] to-[#5E81AC]">
                                    Verse
                                </span>
                            </Link>
                        </div>

                        {/* Links (Desktop) */}
                        <div className="hidden sm:flex items-center md:gap-20 lg:gap-40">
                            {links.map(link => (
                                <a
                                    key={link.path}
                                    className={`font-medium px-4 py-2 rounded-lg transition cursor-pointer ${
                                        location.pathname === link.path
                                            ? "text-[#2E3440] dark:text-[#ECEFF4] underline"
                                            : "text-[#4C566A] hover:text-[#2E3440] dark:text-[#D8DEE9] dark:hover:text-white hover:underline"
                                    }`}
                                    onClick={() => {
                                        navigate(link.path);
                                        window.scrollTo({ top: 0, behavior: "smooth" });
                                    }}
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-5 pl-4 sm:border-l border-[#D8DEE9] dark:border-[#4C566A]">
                            <button
                                onClick={toggleTheme}
                                className="p-2 rounded-lg bg-[#E5E9F0] dark:bg-[#3B4252] hover:bg-[#81A1C1] transition text-[#2E3440] dark:text-[#EBCB8B] cursor-pointer"
                            >
                                {theme === "light" ? <FaMoon /> : <FaSun />}
                            </button>
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="sm:hidden block p-1 rounded-lg bg-[#E5E9F0] dark:bg-[#3B4252] hover:bg-[#81A1C1] transition cursor-pointer"
                            >
                                {isOpen === false ? <BsList size={22} /> : <MdCancel size={22} />}
                            </button>
                        </div>
                    </div>

                    {/* Links (Mobile dropdown) */}
                    {isOpen && (
                        <div className="mt-2 sm:border-none border-t border-[#D8DEE9] dark:border-[#4C566A]">
                            <div className="flex flex-col sm:hidden mt-3 pb-3">
                                {links.map((link) => (
                                    <a
                                        key={link.path}
                                        className={`font-medium px-4 py-2 rounded-lg transition cursor-pointer ${
                                            location.pathname === link.path
                                                ? "text-[#2E3440] dark:text-[#ECEFF4] underline"
                                                : "text-[#4C566A] hover:text-[#2E3440] dark:text-[#D8DEE9] dark:hover:text-white hover:underline"
                                        }`}
                                        onClick={() => {
                                            navigate(link.path);
                                            window.scrollTo({ top: 0, behavior: "smooth" });
                                            setIsOpen(false);
                                        }}
                                    >
                                        {link.name}
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Header;
