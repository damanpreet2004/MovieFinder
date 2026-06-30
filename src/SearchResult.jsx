import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Movie_card from './movie_card'
import './SearchResult.css'

export default function SearchResult() {
    const { query } = useParams();
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchMovies() {
            setLoading(true);
            try {

                const res = await fetch(`https://www.omdbapi.com/?apikey=bce12bfe&s=${query}`);
                const data = await res.json();
                console.log(query);
                setMovies(data.Search || []);
                setLoading(false);
            } catch (e) {
                console.log("Error fetching movies", e);

            }
        }
        fetchMovies();
    }, [query]);


    if (loading) return (<p id="loading">Loading...</p>);

    if (!movies || movies.length === 0) {
        return <p id="no_found">No movies found</p>;
    }



    return (
        <div className="search-result-page">
            <h2 className="search-title">Result for "{query}"</h2>

            <div className="movie-grid">
                {movies.map((movie, index) => {
                    if (!movie || !movie.Poster || movie.Poster === "N/A") return null;
                    return (
                        <Movie_card
                            key={index}
                            title={movie.Title}
                            poster={movie.Poster}
                            imdbID={movie.imdbID}
                        />
                    );

                })}
            </div>

        </div>
    )
}