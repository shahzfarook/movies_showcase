import React from "react";
import Header from "./components/Header";
import Intro from "./components/Intro";
import Preferences from "./components/Preferences";
import MovieCard from "./components/MovieCard";
import "./styles.css";

const movies = [
  {
    title: "Inception",
    genre: "Sci-Fi / Thriller",
    why: "Mind-bending plot, superb soundtrack, and excellent direction by Christopher Nolan."
  },
  {
    title: "The Grand Budapest Hotel",
    genre: "Comedy / Drama",
    why: "Wes Anderson's style, quirky characters, and brilliant visuals."
  },
  {
    title: "The Shawshank Redemption",
    genre: "Drama",
    why: "Powerful storytelling about hope and friendship."
  },
  {
    title: "Mad Max: Fury Road",
    genre: "Action",
    why: "Non-stop action, strong visual storytelling, and great practical effects."
  }
];

export default function App(){
  return (
    <div className="app">
      <Header />
      <Intro />
      <section className="movies-list">
        {movies.map((m,i) => <MovieCard key={i} movie={m} />)}
      </section>
      <Preferences />
    </div>
  );
}
