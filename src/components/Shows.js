import React, { useState, useEffect } from "react";
import { getShows, getMovies, getHalls, addShow } from "../api";

export default function Shows() {
  const [shows, setShows] = useState([]);
  const [movies, setMovies] = useState([]);
  const [halls, setHalls] = useState([]);
  const [movieId, setMovieId] = useState("");
  const [hallId, setHallId] = useState("");
  const [time, setTime] = useState("");
  const [price, setPrice] = useState("");

  const fetchData = async () => {
    const resMovies = await getMovies();
    const resHalls = await getHalls();
    const resShows = await getShows();
    setMovies(resMovies);
    setHalls(resHalls);
    setShows(resShows);
  };

  const handleAddShow = async () => {
    if (!movieId || !hallId || !time || !price) return;
    await addShow({
      movie_id: movieId,
      hall_id: hallId,
      start_time: time,
      price: parseFloat(price),
    });
    setTime("");
    setPrice("");
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <h2>Shows</h2>
      <select onChange={(e) => setMovieId(e.target.value)}>
        <option value="">Select Movie</option>
        {(movies ).map((m) => (
          <option key={m.id} value={m.id}>
            {m.title}
          </option>
        ))}
      </select>
      <select onChange={(e) => setHallId(e.target.value)}>
        <option value="">Select Hall</option>
        {(halls).map((h) => (
          <option key={h.id} value={h.id}>
            {h.name}
          </option>
        ))}
      </select>
      <input
        type="datetime-local"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />
      <input
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <button onClick={handleAddShow}>Add Show</button>

      <ul>
        {(shows).map((s) => (
          <li key={s.id}>
            Movie: {s.movie_id} | Hall: {s.hall_id} | Time: {s.start_time} | Price: {s.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
