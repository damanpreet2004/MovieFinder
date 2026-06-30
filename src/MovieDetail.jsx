import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Row from "./movie_row";
import './MovieDetail.css'

export default function MovieDetail(){
    const {id} = useParams();
    const [movie,setMovie] = useState(null);
    const [related,setRelated] = useState([]);


    useEffect(()=>{
        async function fetchMovieDetail(){
            const API_KEY = "bce12bfe";
            const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`;
             try{
                const response = await fetch(API_URL);
                const data = await response.json();

                setMovie(data);
             }catch(error){
                console.log("error fetching movie : ",error);
             }
            }
            fetchMovieDetail();
    },[id])

    useEffect(()=>{
        async function relatedMovies(){
            if(!movie) return;

            const genre = movie.Genre?.split(",")[0];

            if(!genre)return;
            try{

                const API_KEY = "bce12bfe";
                const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${genre}`;

                const response = await fetch(API_URL);
                const data = await response.json();

                setRelated(data.Search || []);
            }catch(error){
                console.log("error fetching movie : ",error);
            }
        }
        relatedMovies();
    },[movie])
    
    
    if(!movie){
        return(
            <>
            <h1 id = "loading">Loading...</h1>
            </>
        )
    }
    return(
        <div className="MovieDetail">
            <div className="posterDetail">
                <h1 id = 'MovieTitle'>{movie.Title}</h1>
                <img id = "poster" src={movie.Poster} alt={movie.Title} />

            </div>
            <div className="details">
                <p id = "year"><strong>Year:</strong> {movie.Year}</p>
                <p id = "rating"><strong>Rating:</strong> {movie.imdbRating}</p>
                <p id = "genre"><strong>Genre:</strong> {movie.Genre}</p>
                <p id = "plot"><strong>Plot:</strong> <p>{movie.Plot}</p></p>
                <p id = "Actors"><strong>Actors:</strong> {movie.Actors}</p>
                
            </div>
            <div className="related">
                <Row title = "Related Movies" movies ={related} />
            </div>
        </div>
    )
}
