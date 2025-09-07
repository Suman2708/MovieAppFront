// import React from "react";
// import Movies from "./components/movies";
// import Theaters from "./components/Theater";
// import Halls from "./components/Halls";
// import Shows from "./components/Shows";
// import BookSeats from "./components/BookSeats";

// function App() {
//   return (
//     <div className="App">
//       <h1>Movie Ticket Booking</h1>
//       <Movies />
//       <Theaters />
//       <Halls />
//       <Shows />
//       <BookSeats />
//     </div>
//   );
// }

// export default App;




import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Movies from "./components/movies";
import Theaters from "./components/Theater";
import Halls from "./components/Halls";
import Shows from "./components/Shows";
import Bookings from "./components/BookSeats";
import HomePage from "./pages/home";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 p-6">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/theaters" element={<Theaters />} />
          <Route path="/halls" element={<Halls />} />
          <Route path="/shows" element={<Shows />} />
          <Route path="/bookings" element={<Bookings />} />
        </Routes>
      </main>
    </div>
  );
}
