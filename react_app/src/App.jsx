import { useState } from "react";
import Header from "./Header/Header.jsx";
import Products from "./Product/Product.jsx";
import Footer from "./Footer.jsx";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Page from "./Page.jsx";
import marco from "./assets/marco.jpg";
import kungfu from "./assets/kungfu.jpg";



function App() {
  const [cardData, setCardData] = useState({
   img: marco, 
      name: "Marco (2024)",
      description:
        "The 2024 Malayalam film Marco is a highly violent, action-packed crime thriller. A spin-off of the 2019 film Mikhael, it centers on the character Marco, played by Unni Mukundan, as he embarks on a brutal and stylish revenge mission.",
  });

  const updateData = () => {
    setCardData({
      

         img: kungfu,
    name: "Kung Fu Panda (2025)",
    description:
      "Kung Fu Panda 4 is a visually beautiful and entertaining animated movie that delivers action and laughs for younger audiences, but doesn't have the same depth or emotional weight as the original films.",
    });
  };

  const style = {
    btn: {
      
      color: "white",
      backgroundColor: "green",
      padding: "10px",
      borderRadius: "15px",
      cursor: "pointer",
      marginTop: "20px",
    },
    container: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100vh",
    },
    nav:{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px",
      backgroundColor: "#282c34",
      color: "white",
    }
  };

  return (
    <>
    {/* <Header/>
      <Products/>
      <Footer/>  */}

    <div style={style.nav}>
      <h1>Movies</h1>
      <button style={style.btn} onClick={updateData}>Kids Section</button>
    </div>

    <div style={style.container}>
      <Page
        img={cardData.img}
        name={cardData.name}
        description={cardData.description}
      />
      
    </div>
    </>
  );
}

export default App;


