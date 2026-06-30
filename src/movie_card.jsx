import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import './movie_card.css';

function Movie_card({ title, poster, imdbID }) {
    if (!poster) {
        return (
            <div className="movie_card_loading">
                <h4>Loading...</h4>
            </div>
        )
    }
    return (
        <Link to={`/movie/${imdbID}`} className="movie_card_link">
            <div className="movie_card">
                <img src={poster !== "N/A" ? poster : "/poster_stranger_things___horror.jpg"} alt={title} className="movie_card_img" />
                <p className="movie_card_title">{title}</p>
            </div>
        </Link>
    );
}
export default Movie_card;