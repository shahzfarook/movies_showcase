export default function MovieCard({ movie }){
  return (
    <article className="movie-card">
      <h2>{movie.title}</h2>
      <p><strong>Genre:</strong> {movie.genre}</p>
      <p>{movie.why}</p>
    </article>
  );
}
