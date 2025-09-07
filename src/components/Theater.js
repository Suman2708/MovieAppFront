import React, { useState, useEffect } from "react";
import { getTheaters, addTheater } from "../api";

export default function Theaters() {
  const [theaters, setTheaters] = useState([]);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");

  // Fetch all theaters
  const fetchTheaters = async () => {
    try {
      const res = await getTheaters();
      setTheaters(res || []);
    } catch (err) {
      console.error("Failed to fetch theaters:", err);
    }
  };

  // Add new theater
  const handleAddTheater = async () => {
    if (!name || !city || !address) return;

    try {
      await addTheater({ name, city, address });
      setName("");
      setCity("");
      setAddress("");
      fetchTheaters(); // refresh list
    } catch (err) {
      console.error("Failed to add theater:", err);
    }
  };

  useEffect(() => {
    fetchTheaters();
  }, []);

  return (
    <div>
      <h2>Theaters</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <input
        placeholder="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <button onClick={handleAddTheater}>Add Theater</button>

      <ul>
        {theaters.map((t) => (
          <li key={t.id}>
            {t.name} - {t.city}, {t.address}
          </li>
        ))}
      </ul>
    </div>
  );
}
