import { useEffect, useState } from "react";
import axios from "axios";

function MyHouses() {

  const [houses, setHouses] = useState([]);

  useEffect(() => {
    getMy();
  }, []);

  const getMy = async () => {

    const token = localStorage.getItem("token");

    const res = await axios.get(
      "https://house-rental-3zz2.onrender.com",
      {
        headers: {
          token: token,
        },
      }
    );

    setHouses(res.data);
  };


  const deleteHouse = async (id) => {

    const token = localStorage.getItem("token");

    await axios.delete(
      "http://localhost:5000/api/house/" + id,
      {
        headers: {
          token: token,
        },
      }
    );

    getMy(); // refresh list
  };


  return (
    <div>

      <h2>My Houses</h2>

      {houses.map((h) => (

        <div key={h._id}
          style={{
            border: "1px solid black",
            margin: 10,
            padding: 10,
          }}
        >

          <h3>{h.title}</h3>
          <p>{h.city}</p>

          <button
            onClick={() => deleteHouse(h._id)}
          >
            Delete
          </button>

        </div>

      ))}

    </div>
  );
}

export default MyHouses;