const { initializeDatabase } = require("./db/db.connect");
const fs = require("fs");
const Movie = require("./models/movie.model");
const jsonData = fs.readFileSync("movies.json", "utf-8");
const movies_Data = JSON.parse(jsonData);

function seedData() {
  try {
    for (const moviesData of movies_Data) {
      const newMove = new Movie({
        title: moviesData.title,
        releaseYear: moviesData.releaseYear,
        genre: moviesData.genre,
        director: moviesData.director,
        actors: moviesData.actors,
        language: moviesData.language,
        country: moviesData.country,
        rating: moviesData.rating,
        plot: moviesData.plot,
        awards: moviesData.awards,
        posterUrl: moviesData.posterUrl,
        trailerUrl: moviesData.trailerUrl,
      });
      newMove.save();
    }
  } catch (error) {
    console.log("Error seeding the data", error);
  }
}
async function start() {
  await initializeDatabase();
  await seedData();
}

start();
