import React from "react";
import PropTypes from "prop-types";

function Restaurant({ name, address, rating, cuisine, image }) {
  return (
    <div className="restaurant-card">
      <h2>{name}</h2>
      <p><strong>Адреса:</strong> {address}</p>
      <p><strong>Рейтинг:</strong> {rating} ⭐</p>
      <p><strong>Тип кухні:</strong> {cuisine}</p>
      <img src={image} alt={name} className="restaurant-img" />
    </div>
  );
}

Restaurant.propTypes = {
  name: PropTypes.string.isRequired,
  address: PropTypes.string.isRequired,
  rating: PropTypes.number.isRequired,
  cuisine: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
};

export default Restaurant;