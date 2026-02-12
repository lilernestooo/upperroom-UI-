import React from "react";

export default function Card({ name, description, price, image }) {
  return (
    <div className="border rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
      <img src={image} alt={name} className="w-full h-48 object-cover"/>
      <div className="p-4">
        <h3 className="text-xl font-semibold">{name}</h3>
        <p className="text-gray-600 my-2">{description}</p>
        <p className="text-blue-600 font-bold">₱{price}</p>
      </div>
    </div>
  );
}
