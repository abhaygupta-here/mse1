import { useEffect, useState } from "react";
import axios from "axios";

function Home() {

  const [houses, setHouses] = useState([]);

  useEffect(() => {
    getHouses();
  }, []);

  const getHouses = async () => {

    const res = await axios.get(
      "https://house-rental-3zz2.onrender.com"
    );

    setHouses(res.data);

  };

  return (
    <div className="container mt-3">

  <h2>All Houses</h2>

  <div className="row">

    {houses.map((h) => (

      <div className="col-md-4" key={h._id}>

        <div className="card m-2">

          <img
            src={h.image}
            className="card-img-top"
          />

          <div className="card-body">

            <h5>{h.title}</h5>

            <p>₹ {h.price}</p>

            <p>{h.city}</p>

            <p>{h.description}</p>

          </div>

        </div>

      </div>

    ))}

  </div>

</div>
  );
}

export default Home;