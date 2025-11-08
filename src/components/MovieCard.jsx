import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";

const imagesURL = import.meta.env.VITE_IMG;

const MovieCard = ({ movie, showLink = true }) => {
  return (
    <div className="movie-card">
      <img 
        src={imagesURL + movie.poster_path} 
        alt={movie.title} 
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/500x750/2d1b35/7ef7c3?text=Imagem+Não+Encontrada';
        }}
      />
      <h2>{movie.title}</h2>
      <p>
        <FaStar /> {movie.vote_average.toFixed(1)}
      </p>
      {showLink && (
        <Link to={`/movie/${movie.id}`}>
          ✨ Ver Detalhes
        </Link>
      )}
    </div>
  );
};

export default MovieCard;