import React, { useState, useMemo } from "react";

export default function CgpaCalculatorExample() {
  const [mark1, setMark1] = useState(0);
  const [mark2, setMark2] = useState(0);

  const [theme, setTheme] = useState("light");

  
  function calculateCGPA(m1, m2) {
    console.log("CGPA Calculated...");
    const total = m1 + m2;         
    const avg = total / 2;      
    return (avg / 10).toFixed(2);   
  }

 
  const totalCgpa = useMemo(() => {
    return calculateCGPA(mark1, mark2);
  }, [mark1, mark2]);


  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: theme === "light" ? "#f0f0f0" : "#333",
        color: theme === "light" ? "#000" : "#fff",
        borderRadius: "10px"
      }}
    >

      <h2>Simple CGPA Calculator</h2>

      <label>Mark 1: </label>
      <input
        type="number"
        className="form-control"
        style={{width:"50%"}}
        value={mark1}
        onChange={(e) => setMark1(Number(e.target.value))}
      />
      <br /><br />

      <label>Mark 2: </label>
      <input
        type="number"
        className="form-control"
        style={{width:"50%"}}
        value={mark2}
        onChange={(e) => setMark2(Number(e.target.value))}
      />
      <br /><br />

      <button
        onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
        className="btn btn-outline-secondary btn12"
        style={{ padding: "8px", borderRadius: "6px",color:"blueviolet" }}
      >
        Toggle Theme
      </button>

      <h3>Your CGPA: {totalCgpa}</h3>
    </div>
  );
}
