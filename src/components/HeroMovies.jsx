const HeroMovies = () => {
    return (
        /* Hero Section */
        <section id="hero-section" className="px-4 py-10 md:py-16 lg:py-20">

            {/* Title */}
            <div className="relative flex flex-col items-center">
                <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-[#8FBCBB] to-[#5E81AC] text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-center font-bold animate-pulse">
                    <span className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl block">Discover</span>
                    <span className="block">Cinematic</span>
                    <span className="block">Universes</span>
                </h1>
                <div className="ellipse-7 absolute -top-4 -right-4 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-32 lg:h-32 opacity-60"></div>
            </div>

            {/* Bio */}
            <p className="font-light text-lg sm:text-xl md:text-2xl lg:text-3xl text-center mt-4 md:mt-5 px-2 sm:px-0 text-[#2E3440] dark:text-[#D8DEE9]">
                Immerse yourself in millions of movies, TV series, and episodes from<br></br>around the world.
            </p>
            <p className="text-center mt-2 text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#5E81AC] to-[#8FBCBB] px-2 sm:px-0">
                Your next favorite story awaits discovery.
            </p>

            {/* Features */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-8 md:mt-10 px-2">
                
                {/* Movies Quality */}
                <div className="flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 
                    bg-gradient-to-r from-[#5E81AC]/20 to-[#81A1C1]/20 
                    backdrop-blur-sm rounded-full border border-[#5E81AC]/30">
                    <div className="w-2 h-2 bg-[#5E81AC] rounded-full animate-pulse"></div>
                    <span className="text-[#5E81AC] font-semibold text-xs sm:text-sm">
                        4K Ultra HD
                    </span>
                </div>

                {/* Audio Quality */}
                <div className="flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 
                    bg-gradient-to-r from-[#8FBCBB]/20 to-[#81A1C1]/20 
                    backdrop-blur-sm rounded-full border border-[#8FBCBB]/30">
                    <div className="w-2 h-2 bg-[#8FBCBB] rounded-full animate-pulse"></div>
                    <span className="text-[#8FBCBB] font-semibold text-xs sm:text-sm">
                        Dolby Atmos
                    </span>
                </div>

                {/* Access */}
                <div className="flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 
                    bg-gradient-to-r from-[#A3BE8C]/20 to-[#88C0D0]/20 
                    backdrop-blur-sm rounded-full border border-[#A3BE8C]/30">
                    <div className="w-2 h-2 bg-[#A3BE8C] rounded-full animate-pulse"></div>
                    <span className="text-[#A3BE8C] font-semibold text-xs sm:text-sm">
                        Unlimited Access
                    </span>
                </div>
            </div>

        </section>
    )
}

export default HeroMovies
