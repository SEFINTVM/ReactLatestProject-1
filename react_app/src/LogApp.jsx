import natural from "./assets/natural.jpg";
import Form from "./form.jsx";
import Header from "./Header/Header.jsx";

function LogApp() {
  const containerStyle = {
    width: "900px",
    height: "700px",
    margin: "50px auto",
    display: "flex",
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow:
      "0 4px 8px rgba(0,0,0,0.2), 0 6px 20px rgba(0,0,0,0.19)",
  };

  const leftStyle = {
    flex: 1,
    backgroundImage: `url(${natural})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  const rightStyle = {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center", 
    borderTopRightRadius: "20px",
    borderBottomRightRadius: "20px",
    overflow: "hidden",
    background: "rgba(255, 255, 255, 0.1)",
    boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    border: "1px solid rgba(255, 255, 255, 0.18)",
};


  return (
    <>
        <Header/>
        <div style={containerStyle}>
        <div style={leftStyle}></div>
        <div style={rightStyle}>
            <Form />
        </div>
        </div>
    </>
  );
}

export default LogApp;
