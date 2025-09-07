// import React, { useState, useEffect } from "react";
// import { getMovies, addMovie } from "../api";

// export default function Movies() {
//   const [movies, setMovies] = useState([]);
//   const [name, setName] = useState("");

//   const fetchMovies = async () => {
//     const res = await getMovies();
//     setMovies(res);
//     // console.log(res[0])
//   };

//   const handleAddMovie = async () => {
//     if (!name) return;
//     await addMovie({ title: name });
//     setName("");
//     fetchMovies();
//   };

//   useEffect(() => {
//     fetchMovies();
//   }, []);

//   return (
//     <div>
//       <h2>Movies</h2>
//       <input
//         type="text"
//         value={name}
//         placeholder="Movie Name"
//         onChange={(e) => setName(e.target.value)}
//       />
//       <button onClick={handleAddMovie}>Add Movie</button>
//       <ul>
//         {(movies || []).map((m) => (
//           <li key={m.id}>{m.title}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }


import React, { useState, useEffect } from "react";
import { getMovies, addMovie, deleteMovie } from "../api";

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchMovies = async () => {
    setIsLoading(true);
    setError("");
    try {
      const res = await getMovies();
      setMovies(res);
    } catch (err) {
      setError("Failed to fetch movies. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddMovie = async () => {
    if (!title || !duration) {
      setError("Please provide both title and duration");
      return;
    }
    
    setIsLoading(true);
    setError("");
    try {
      await addMovie({ title, duration: parseInt(duration) });
      setTitle("");
      setDuration("");
      setSuccess("Movie added successfully!");
      setTimeout(() => setSuccess(""), 3000);
      fetchMovies();
    } catch (err) {
      setError("Failed to add movie. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteMovie = async (id) => {
    if (!window.confirm("Are you sure you want to delete this movie?")) {
      return;
    }
    
    setIsLoading(true);
    setError("");
    try {
      await deleteMovie(id);
      setSuccess("Movie deleted successfully!");
      setTimeout(() => setSuccess(""), 3000);
      fetchMovies();
    } catch (err) {
      setError("Failed to delete movie. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-100 rounded-lg">
          <span className="text-2xl">🎬</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Movies Management</h2>
      </div>

      {/* Status Messages */}
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg border border-red-200">
          {error}
        </div>
      )}
      {success && (
        <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg border border-green-200">
          {success}
        </div>
      )}

      {/* Add Movie Form */}
      <div className="bg-white p-5 rounded-xl shadow-md mb-8">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Add New Movie</h3>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
              Movie Title
            </label>
            <input
              id="title"
              type="text"
              placeholder="Enter movie title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="w-full sm:w-32">
            <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-1">
              Duration (min)
            </label>
            <input
              id="duration"
              type="number"
              placeholder="Minutes"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="1"
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={handleAddMovie}
              disabled={isLoading}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Adding..." : "➕ Add Movie"}
            </button>
          </div>
        </div>
      </div>

      {/* Movies Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
          <h3 className="text-lg font-semibold text-gray-800">Movie Catalog</h3>
        </div>
        
        {isLoading && movies.length === 0 ? (
          <div className="p-8 text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            <p className="mt-2 text-gray-500">Loading movies...</p>
          </div>
        ) : movies.length === 0 ? (
          <div className="p-8 text-center">
            <div className="text-4xl mb-2">🎭</div>
            <p className="text-gray-500">No movies found. Add your first movie above.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {movies.map((movie) => (
                  <tr key={movie.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{movie.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{movie.title}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{movie.duration} minutes</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button
                        onClick={() => handleDeleteMovie(movie.id)}
                        disabled={isLoading}
                        className="text-red-600 hover:text-red-800 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Delete movie"
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}