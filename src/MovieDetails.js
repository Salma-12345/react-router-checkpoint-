import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './MovieDetails.css'; 

const MovieDetails = ({ movies }) => {
  const { id } = useParams(); // Gets the movie ID from URL
  const navigate = useNavigate(); // For going back
  
  const movie = movies.find(movie => movie.id === id);
  
  if (!movie) {
    return (
      <div className="movie-details">
        <h2>Movie not found!</h2>
        <button onClick={() => navigate('/')}>Back to Movies</button>
      </div>
    );
  }

  return (
    <div className="movie-details">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Back to Movies
      </button>
      
      <div className="movie-details-content">
        <div className="movie-poster-section">
          <img src={movie.main_img} alt={movie.title} className="detail-poster" />
        </div>
        
        <div className="movie-info-section">
          <h1>{movie.title}</h1>
          <div className="movie-meta">
            <span>{movie.duration}</span> • 
            <span>{movie.date}</span> • 
            <span>{movie.genre}</span>
          </div>
          
          <div className="movie-description">
            <h3>Synopsis</h3>
            <p>{movie.description}</p>
          </div>
          
          <div className="movie-trailer">
            <h3>Trailer</h3>
            <div className="trailer-container">
              <iframe 
                src={movie.trailer.replace('youtu.be/', 'youtube.com/embed/').replace('watch?v=', 'embed/')}
                title={`${movie.title} Trailer`}
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;