import React, { useState } from "react";
import Restaurant from "./Restaurant";

function EditableRestaurant() {
  const [restaurant, setRestaurant] = useState({
    name: "Смачне Місце",
    address: "м. Київ, вул. Смачна 10",
    rating: 4.5,
    cuisine: "Українська",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/44/Restaurant.jpg"
  });

  const [editing, setEditing] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRestaurant((prev) => ({
      ...prev,
      [name]: name === "rating" ? parseFloat(value) : value
    }));
  };

  return (
    <div>
      {editing ? (
        <div className="edit-form">
          <input name="name" value={restaurant.name} onChange={handleChange} />
          <input name="address" value={restaurant.address} onChange={handleChange} />
          <input name="rating" value={restaurant.rating} onChange={handleChange} type="number" step="0.1" />
          <input name="cuisine" value={restaurant.cuisine} onChange={handleChange} />
          <input name="image" value={restaurant.image} onChange={handleChange} />
          <button onClick={() => setEditing(false)}>Зберегти</button>
        </div>
      ) : (
        <>
          <Restaurant {...restaurant} />
          <button onClick={() => setEditing(true)}>Редагувати</button>
        </>
      )}
    </div>
  );
}

export default EditableRestaurant;