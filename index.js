const { initializeDatabase } = require("./db/db.connect");
const Movie = require("./models/movie.model");

const newMovie={
        title: "New Movie",
    releaseYear: 2013,
    genre: ["Action"],
    director: "S. R. Rajamouli",
    actors: [ "Anushka Shetty"],
    language: "Hindi",
    country: "India",
    rating: 8.1,
    plot: "A man embarks on a journey to rescue his mother from a tyrant.",
    awards: "National Film Award",
    posterUrl: "https://example.com/new-poster2.jpg",
    trailerUrl: "https://example.com/new-trailer2.mp4"
  }

const  createMovie = async(newMovie)=>{
  try{
    const movie=new Movie(newMovie)
    const saveMovie= await movie.save()
    console.log('New Movie data',saveMovie)
  }
  catch(error){
throw error  }
}
initializeDatabase()
  .then(() => {
    createMovie(newMovie);
  })