// import React, { useState, useEffect } from "react";
// import { getHalls, getTheaters, addHall } from "../api";

// export default function Halls() {
//   const [halls, setHalls] = useState([]);
//   const [theaters, setTheaters] = useState([]);
//   const [name, setName] = useState("");
//   const [theaterId, setTheaterId] = useState("");
//   const [layout, setLayout] = useState("3,6;3,6"); // Example: "row_number,seats;row_number,seats"

//   const fetchHalls = async () => {
//     const res = await getHalls();
//     setHalls(res.data);
//   };

//   const fetchTheaters = async () => {
//     const res = await getTheaters();
//     setTheaters(res);
//     // console.log(res.data)
//   };

//   const handleAddHall = async () => {
//     if (!name || !theaterId || !layout) return;

//     // Convert layout string to array of objects
//     const rows = layout.split(";").map((r) => {
//       const [row_number, seat_count] = r.split(",").map(Number);
//       return { row_number, seat_count };
//     });

//     await addHall({ name, theater_id: theaterId, layout: rows });
//     setName("");
//     setLayout("");
//     fetchHalls();
//   };

//   useEffect(() => {
//     fetchHalls();
//     fetchTheaters();
  
//   }, []);
//   // console.log(theaters)

//   return (
//     <div>
//       <h2>Halls</h2>
//       <input
//         placeholder="Hall Name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />
//       <select
//         value={theaterId}
//         onChange={(e) => setTheaterId(e.target.value)}
//       >
//         <option value="">Select Theater</option>
//         {(theaters || []).map((t) => (
//           <option key={t.id} value={t.id}>
//             {t.name}
//           </option>
//         ))}
//       </select>
//       <input
//         placeholder="Layout e.g. 1,6;2,7"
//         value={layout}
//         onChange={(e) => setLayout(e.target.value)}
//       />
//       <button onClick={handleAddHall}>Add Hall</button>

//       <ul>
//         {(halls || []).map((h) => (
//           <li key={h.id}>
//             {h.name} - Theater: {h.theater_id} - Rows: {h.layout.length}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }




import React, { useState, useEffect } from "react";
import { getHalls, getTheaters, addHall, getemptySeats } from "../api";

export default function Halls() {
  const [halls, setHalls] = useState([]);
  const [theaters, setTheaters] = useState([]);
  const [name, setName] = useState("");
  const [theaterId, setTheaterId] = useState("");
  const [layout, setLayout] = useState("1,6;2,7"); // Example: "row_number,seats;row_number,seats"

  const fetchHalls = async () => {
    try {
      const res = await getHalls(); // Should return halls with shows and seat stats
      setHalls(res);
    } catch (err) {
      console.error("Failed to fetch halls:", err);
    }
  };

  const fetchTheaters = async () => {
    try {
      const res = await getTheaters();
      setTheaters(res);
    } catch (err) {
      console.error("Failed to fetch theaters:", err);
    }
  };

  const handleAddHall = async () => {
    if (!name || !theaterId || !layout) return;

    const rows = layout.split(";").map((r) => {
      const [row_number, seat_count] = r.split(",").map(Number);
      return { row_number, seat_count };
    });

    try {
      await addHall({ name, theater_id: theaterId, rows });
      setName("");
      setLayout("");
      fetchHalls();
    } catch (err) {
      console.error("Failed to add hall:", err);
    }
  };

  useEffect(() => {
    fetchHalls();
    fetchTheaters();
  }, []);

  return (
    <div>
      <h2>Halls</h2>

      <input
        placeholder="Hall Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <select value={theaterId} onChange={(e) => setTheaterId(e.target.value)}>
        <option value="">Select Theater</option>
        {theaters.map((t) => (
          <option key={t.id} value={t.id}>
            {t.name}
          </option>
        ))}
      </select>
      <input
        placeholder="Layout e.g. 1,6;2,7"
        value={layout}
        onChange={(e) => setLayout(e.target.value)}
      />
      <button onClick={handleAddHall}>Add Hall</button>

      <ul>
        {halls.map((hall) => (
          <li key={hall.id} style={{ marginBottom: "20px" }}>
            <h3>{hall.name}</h3>



            {hall.shows && hall.shows.length > 0 && (
              <div>
                <h4>Shows:</h4>
                {hall.shows.map((show) => (
                  <div key={show.show_id} style={{ marginTop: "5px" }}>
                    Show ID: {show.show_id} | Movie ID: {show.movie_id} | Start:{" "}
                    {new Date(show.start_time).toLocaleString()} | Price: {show.price}
                    <br />
                    Seats → Booked: {show.booked_seats}, Empty: {show.empty_seats}
                  </div>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
