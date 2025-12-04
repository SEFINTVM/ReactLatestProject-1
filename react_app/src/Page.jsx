import { useState } from "react";
function Page({ img, name, description }) {
  const style = {
    card: {
      width: "300px",
      border: "1px solid gray",
      padding: "10px",
      borderRadius: "5px",
      boxShadow: "2px 2px 12px rgba(0,0,0,0.1)",
      margin: "10px auto",
      textAlign: "center",
    },
    img: {
      width: "150px",
      borderRadius: "10px",
      textAlign: "center",
    },
  };

  return (
    <div style={style.card}>
      <img src={img} alt={name} style={style.img} />
      <h2>Movie Name: {name}</h2>
      <p>Description: {description}</p>
    </div>
  );
}

export default Page;
