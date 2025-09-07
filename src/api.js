const API_URL = "http://127.0.0.1:8000";

// Helper function for POST requests
const postData = async (url, data) => {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(JSON.stringify(errorData));
  }
  return res.json();
};

// Helper function for GET requests
const getData = async (url) => {
  const res = await fetch(url);
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(JSON.stringify(errorData));
  }
  return res.json();
};
// Helper function for DELETE requests
const deleteData = async (url) => {
  const res = await fetch(url, { method: "DELETE" });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(JSON.stringify(errorData));
  }
  return res.json();
};

// Movies
export const getMovies = () => getData(`${API_URL}/movies`);
export const addMovie = (data) => postData(`${API_URL}/movies`, data);
export const deleteMovie = (movieId) => deleteData(`${API_URL}/movies/${movieId}`);

// Theaters
export const getTheaters = () => getData(`${API_URL}/theaters`);
export const addTheater = (data) => postData(`${API_URL}/theaters`, data);

// Halls
export const getHalls = () => getData(`${API_URL}/halls`);
export const getemptySeats = () => getData(`${API_URL}/halls`);
export const addHall = (data) => postData(`${API_URL}/halls`, data);

// Shows
export const getShows = () => getData(`${API_URL}/shows`);
export const addShow = (data) => postData(`${API_URL}/shows`, data);

// Book Seats
export const bookSeats = (data) => postData(`${API_URL}/bookings/`, data);
