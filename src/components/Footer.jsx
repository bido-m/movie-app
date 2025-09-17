import { Link } from "react-router-dom";

const Footer = () => {
  return (
    // footer

    <footer className="w-full mt-20 
                       bg-gray-100 border-t border-gray-300 text-gray-800 
                       dark:bg-[#2E3440]/80 dark:border-[#4C566A]/30 dark:text-white backdrop-blur-md">
      <div className="text-center py-10 px-5">
        <Link
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          to="/"
          className="text-2xl font-bold tracking-wide 
                     hover:text-[#5E81AC] transition 
                     dark:hover:text-[#81A1C1]"
        >
          Cine
          <span className="text-transparent bg-clip-text 
                           bg-gradient-to-r from-[#5E81AC] to-[#8FBCBB] 
                           dark:from-[#8FBCBB] dark:to-[#5E81AC]">
            Verse
          </span>
        </Link>

        <p className="text-sm max-w-md mx-auto mt-3 
                      text-gray-600 dark:text-[#D8DEE9]/80">
          Excellent 4K streaming. Discover millions of movies and TV shows
          anytime, anywhere.
        </p>
      </div>

      <div className="border-t border-gray-300 dark:border-[#4C566A]/30 py-6">
        <p className="text-xs text-center 
                      text-gray-500 dark:text-[#D8DEE9]/60">
          © 2025 CineVerse. Made with ❤️ to enhance your movie experience.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
