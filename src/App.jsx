import React, { useState, useEffect } from 'react';
import "./App.css";
import MovieCard from './components/MovieCard';
import mockMovies from './data/mockMovies';
import MovieModal from './components/MovieModal';

const MOVIES_INITIAL = 20;
const MOVIES_PER_LOAD = 10;

const App = () => {
  const [movies, setMovies] = useState([]);
  const [visibleCount, setVisibleCount] = useState(MOVIES_INITIAL);
  const [movieModal, setMovieModal] = useState(null);

  useEffect(() => {
    setMovies(mockMovies);
  }, []);

  const handleMoreMovies = () => {
    setVisibleCount((prev) => prev + MOVIES_PER_LOAD);
  };

  const displayedMovies = movies.slice(0, visibleCount);

  return (
    <div className="app">
      <div className="movie-list">
        {displayedMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} openModal={setMovieModal} />
        ))}
      </div>

      {visibleCount < movies.length && (
        <div className="load-more-container">
          <button className="load-more-btn" onClick={handleMoreMovies}>
            Show More
          </button>
        </div>
      )}

      {movieModal && (
        <MovieModal movie={movieModal} closeModal={() => setMovieModal(null)} />
      )}
    </div>
  );
};

export default App;
