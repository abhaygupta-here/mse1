import { useState } from "react";
import axios from "axios";

function AddHouse() {

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [image, setImage] = useState(null);
  const [description, setDescription] = useState("");

  const handleAdd = async () => {

  const token = localStorage.getItem("token");

  const data = new FormData();
  data.append("image", image);

  const upload = await axios.post(
    "https://house-rental-3zz2.onrender.com",
    data
  );

  const imageUrl = upload.data;

  await axios.post(
    "https://house-rental-3zz2.onrender.com",
    {
      title,
      price,
      city,
      address,
      description,
      image: imageUrl,
    },
    {
      headers: {
        token: token,
      },
    }
  );

  alert("House added");
};



  return (
    <div className="container mt-3">

      <h2>Add House</h2>

      <input className="form-control"
      placeholder="Title"
        onChange={(e) => setTitle(e.target.value)} />

      <br />

      <input className="form-control" placeholder="Price"
        onChange={(e) => setPrice(e.target.value)} />

      <br />

      <input className="form-control" placeholder="City"
        onChange={(e) => setCity(e.target.value)} />

      <br />

      <input className="form-control" placeholder="Address"
        onChange={(e) => setAddress(e.target.value)} />

      <br />

      <input
  type="file"
  onChange={(e) => setImage(e.target.files[0])}
/>

      <br />

      <input className="form-control" placeholder="Description"
        onChange={(e) => setDescription(e.target.value)} />

      <br />

      <button className="btn btn-primary mt-2" onClick={handleAdd}>
        Add House
      </button>

    </div>
  );
}

export default AddHouse;