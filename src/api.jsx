export async function fetchMovies(searchText){
    const API = import.meta.env.API_KEY;
    let ALL_MOVIES = [];

    for(let page = 1; page<=2; page++){
    const API_URL = `https://www.omdbapi.com/?apikey=${API}&s=${searchText}&page=${page}`;

    try{
        const response = await fetch(API_URL);
        const data = await response.json();

        if(!data.Search) break;
        ALL_MOVIES = [...ALL_MOVIES, ...data.Search]; 
    }catch(error){
        console.log("Error fetching movies",error);
        break;
    }
    }
    return ALL_MOVIES;
}