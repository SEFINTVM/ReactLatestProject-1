import { useState } from "react";

function Form() {
  const [name, setName] = useState("User 1");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [gender, setGender] = useState("Male");
  const [country, setCountry] = useState("India");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ name, email, phone, address, gender, country });
  }

  const style = {
    formBox: {
      width: "85%",
      padding: "20px",
      color: "white",
    },
    heading: {
      textAlign: "center",
      marginBottom: "20px",
      fontWeight: "600",
      fontSize: "22px",
    },
    label: {
      fontWeight: "500",
    },
  };

  return (
    <div style={style.formBox}>
      <h3 style={style.heading}>Registration Form</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="Fname" style={style.label}>
            Full Name
          </label>
          <input
            type="text"
            className="form-control"
            id="Fname"
            value={name}
            placeholder="Enter your name"
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" style={style.label}>
            Email
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            placeholder="example@gmail.com"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="phone" style={style.label}>
            Phone
          </label>
          <input
            type="tel"
            className="form-control"
            id="phone"
            placeholder="9876543210"
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="add" style={style.label}>
            Address
          </label>
          <textarea
            className="form-control"
            id="add"
            rows="2"
            placeholder="Enter your address"
            onChange={(e) => setAddress(e.target.value)}
          ></textarea>
        </div>

        <div className="mb-3">
          <label style={style.label}>Gender</label>
          <br />
          <div className="form-check form-check-inline">
            <input
              type="radio"
              className="form-check-input"
              name="gender"
              id="male"
              value="Male"
              checked={gender === "Male"}
              onChange={(e) => setGender(e.target.value)}
            />
            <label className="form-check-label" htmlFor="male">
              Male
            </label>
          </div>
          <div className="form-check form-check-inline">
            <input
              type="radio"
              className="form-check-input"
              name="gender"
              id="female"
              value="Female"
              checked={gender === "Feale"}
              onChange={(e) => setGender(e.target.value)}
            />
            <label className="form-check-label" htmlFor="female">
              Female
            </label>
          </div>
          <div className="form-check form-check-inline">
            <input
              type="radio"
              className="form-check-input"
              name="gender"
              id="other"
              value="Other"
              checked={gender === "Other"}
              onChange={(e) => setGender(e.target.value)}
            />
            <label className="form-check-label" htmlFor="other">
              Other
            </label>
          </div>
        </div>

        <div className="mb-3">
          <label htmlFor="country" style={style.label}>
            Country
          </label>
          <select
            id="country"
            className="form-select"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          >
            <option value="India">India</option>
            <option value="UK">UK</option>
            <option value="USA">USA</option>
            <option value="France">France</option>
            <option value="Portugal">Portugal</option>
          </select>
        </div>

        <button type="submit" className="btn btn-outline-light w-100" >
          Submit
        </button>
      </form>
    </div>
  );
}

export default Form;
