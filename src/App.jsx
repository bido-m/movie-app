import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Actors from "./pages/Actors";
import Trending from "./pages/Trending";
import NotFound from "./pages/NotFound";
import Movies from "./pages/Movies";
import MovieDetails from "./components/MovieDetails";
import ActorDetails from "./components/ActorDetails";
import Footer from "./components/Footer";
import TrendMovieDetail from "./components/TrendMovieDetail";

const App = () => {
  return (
    <>
    {/* Header */}

      <Header />

      {/* Main App */}

      <main className="min-h-screen flex flex-col justify-center items-center px-4">
        <Routes>
          <Route path="/" element={<Movies />} />
          <Route path="/:id" element={<MovieDetails />} />
          <Route path="/actors" element={<Actors />} />
          <Route path="/actors/:id" element={<ActorDetails />} />
          <Route path="/trending" element={<Trending />} />
          <Route path="/trending/:id" element={<TrendMovieDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Footer */}

      <Footer />
    </>
  );
}

export default App;