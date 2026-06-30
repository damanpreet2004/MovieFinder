import React, { useEffect, useState, useMemo } from "react";
import { fetchMovies } from "./api.jsx";
import './home.css';
import Row from './movie_row.jsx';

const ALL_GENRES = [
    "action", "comedy", "horror", "animated", "sci-fi", "thriller",
    "mystery", "romance", "adventure", "fantasy", "crime", "family",
    "war", "western", "history", "music", "sport", "superhero",
    "space", "alien", "magic", "batman", "superman", "star wars",
    "matrix", "zombie", "dinosaur", "marvel"
];

function shuffleAndPick(arr, num) {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, num);
}

function getSessionGenres() {
    const stored = sessionStorage.getItem("current_session_genres");
    if (stored) {
        return JSON.parse(stored);
    }
    const newlyPicked = shuffleAndPick(ALL_GENRES, 6);
    sessionStorage.setItem("current_session_genres", JSON.stringify(newlyPicked));
    return newlyPicked;
}

function Home() {
    const [rowsData, setRowsData] = useState([]);
    const sessionGenres = useMemo(() => getSessionGenres(), []);

    useEffect(() => {
        async function loadData() {
            let loadedRows = [];
            let cache = {};
            const cachedStr = localStorage.getItem("movie_cache_genres");
            if (cachedStr) {
                try { cache = JSON.parse(cachedStr); } catch (e) { console.log(e); }
            }

            let shouldUpdateCache = false;

            for (let genre of sessionGenres) {
                if (cache[genre] && cache[genre].length > 0) {
                    loadedRows.push({ title: genre.charAt(0).toUpperCase() + genre.slice(1), movies: cache[genre] });
                } else {
                    const movies = await fetchMovies(genre);
                    if (movies && movies.length > 0) {
                        cache[genre] = movies;
                        shouldUpdateCache = true;
                        loadedRows.push({ title: genre.charAt(0).toUpperCase() + genre.slice(1), movies });
                    }
                }
            }

            if (shouldUpdateCache) {
                localStorage.setItem("movie_cache_genres", JSON.stringify(cache));
            }

            setRowsData(loadedRows);
        }

        loadData();
    }, [sessionGenres]);

    return (
        <div className="home">
            {rowsData.map((row, i) => (
                <Row key={i} title={row.title + " Movies"} movies={row.movies} />
            ))}
        </div>
    )
}
export default Home;