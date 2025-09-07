// import React, { useState, useEffect } from "react";
// import { getShows, bookSeats } from "../api";

// export default function BookSeats() {
//   const [shows, setShows] = useState([]);
//   const [showId, setShowId] = useState("");
//   const [groupSize, setGroupSize] = useState(1);
//   const [message, setMessage] = useState("");

//   const fetchShows = async () => {
//     const res = await getShows();
//     setShows(res);
//   };

//   const handleBook = async () => {
//     if (!showId || !groupSize) return;
//     try {
//       await bookSeats({ show_id: showId, group_size: parseInt(groupSize) });
//       setMessage("Seats booked successfully!");
//     } catch (err) {
//       setMessage(err.response?.data?.detail || "Booking failed");
//     }
//   };

//   useEffect(() => {
//     fetchShows();
//   }, []);

//   return (
//     <div>
//       <h2>Book Seats</h2>
//       <select onChange={(e) => setShowId(e.target.value)}>
//         <option value="">Select Show</option>
//         {(shows || []).map((s) => (
//           <option key={s.id} value={s.id}>
//             {s.movie_id} | Hall: {s.hall_id} | {s.start_time}
//           </option>
//         ))}
//       </select>
//       <input
//         type="number"
//         min="1"
//         value={groupSize}
//         onChange={(e) => setGroupSize(e.target.value)}
//       />
//       <button onClick={handleBook}>Book Seats</button>
//       <p>{message}</p>
//     </div>
//   );
// }




import React, { useState, useEffect } from "react";
import { getShows, bookSeats } from "../api";

export default function BookSeats() {
  const [shows, setShows] = useState([]);
  const [showId, setShowId] = useState("");
  const [groupSize, setGroupSize] = useState(1);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // "success" or "error"
  const [alternatives, setAlternatives] = useState([]);

  const fetchShows = async () => {
    try {
      const res = await getShows();
      setShows(res);
    } catch (err) {
      console.error(err);
    }
  };

  const handleBook = async () => {
  if (!showId || !groupSize) return;

  const show = shows.find((s) => s.id === parseInt(showId));
  if (!show) {
    setMessage("Selected show not found");
    return;
  }

  const payload = {
    movie_id: show.movie_id,
    hall_id: show.hall_id,
    start_time: show.start_time,
    group_size: parseInt(groupSize),
    group_name: "MyGroup" // optional
  };

  try {
    await bookSeats(payload);
    setMessage("✅ Seats booked successfully!");
  } catch (err) {
    const msg = err.message || "Booking failed";

    // Check if the error is due to contiguous seats not available
    if (msg.includes("Contiguous seats not available")) {
      // Suggest alternative shows for the same movie
      const alternatives = shows.filter(
        (s) =>
          s.movie_id === show.movie_id &&
          s.id !== show.id &&
          s.available_seats >= parseInt(groupSize) // assuming you have available_seats field
      );

      if (alternatives.length > 0) {
        const suggestion = alternatives
          .map(
            (s) =>
              `Hall: ${s.hall_id}, Time: ${new Date(s.start_time).toLocaleString()}`
          )
          .join(" | ");
        setMessage(
          `⚠️ Contiguous seats not available. Try these alternatives: ${suggestion}`
        );
      } else {
        setMessage("⚠️ Contiguous seats not available and no alternatives found");
      }
    } else {
      setMessage(msg);
    }
  }
};


  useEffect(() => {
    fetchShows();
  }, []);

  return (
    <div className="p-6 max-w-xl mx-auto bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4">Book Seats</h2>

      <select
        value={showId}
        onChange={(e) => setShowId(e.target.value)}
        className="border px-3 py-2 mb-4 w-full"
      >
        <option value="">Select Show</option>
        {(shows || []).map((s) => (
          <option key={s.id} value={s.id}>
            {s.movie_name} | Hall: {s.hall_name} | {s.start_time}
          </option>
        ))}
      </select>

      <input
        type="number"
        min="1"
        value={groupSize}
        onChange={(e) => setGroupSize(e.target.value)}
        className="border px-3 py-2 mb-4 w-full"
        placeholder="Group Size"
      />

      <button
        onClick={handleBook}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Book Seats
      </button>

      {message && (
        <p
          className={`mt-4 font-medium ${
            messageType === "success" ? "text-green-600" : "text-red-600"
          }`}
        >
          {message}
        </p>
      )}

      {alternatives.length > 0 && (
        <div className="mt-4">
          <h3 className="font-semibold mb-2">Alternative Shows:</h3>
          <ul className="list-disc pl-5">
            {alternatives.map((alt) => (
              <li key={alt.show_id}>
                Movie: {alt.movie_name} | Hall: {alt.hall_name} | Time: {alt.start_time}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
