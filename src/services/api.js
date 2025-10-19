const API_KEY = "c0ab2db5";
const BASE_URL = "http://www.omdbapi.com/"


const fetchMovies = async (query) => {

const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${query}`);
const data = await res.json();
if(data.Response === "True"){
    return data.Search.map((movie)=>({
      title: movie.Title,
      year: movie.Year,
      poster: movie.Poster,
    }));
} else {
    return [];
}
}

export default fetchMovies;