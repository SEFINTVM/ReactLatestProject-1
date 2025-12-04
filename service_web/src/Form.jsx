import { useState } from "react"

export default function Form(){

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        phone: '',
        gender: ''
    })
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value

        })
    }
    const styleobj = {
  container: {
    width: "400px",
    margin: "50px auto",
    padding: "20px",
    background: "rgba(255, 255, 255, 0.1)",
    borderRadius: "15px",
    border: "1px solid rgba(255, 255, 255, 0.3)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)"
  },
  label: {
    display: "block",
    marginBottom: "10px",
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    padding: "8px",
    marginBottom: "15px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  radioGroup: {
    marginBottom: "15px",
  },
  button: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#005bbcff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

const handleSubmit=()=>{
    if(!formData.username || !formData.email || !formData.phone || !formData.gender){
        alert("Some Fields are empty")
    }else{
        alert("Please Check Your Data Below Showing")
    }
}
    return(
        <>
            <div className="form-container" style={styleobj.container}>
                <form action="">
                    <label htmlFor="name" style={styleobj.label}>Name : <input type="text" name="username" id="name" className="form-control" style={styleobj.input} onChange={(e)=>handleChange(e)}/></label><br />
                    <label htmlFor="email" style={styleobj.label}>Email : <input type="email" name="email" id="email" className="form-control" style={styleobj.input} onChange={(e)=>handleChange(e)}/></label><br />
                    <label htmlFor="phone" style={styleobj.label}>Phone : <input type="text" name="phone" id="phone" className="form-control" style={styleobj.input} onChange={(e)=>handleChange(e)}/></label><br />
                    <div style={styleobj.radioGroup}>
                        <label htmlFor="" style={styleobj.label}>Gender :</label><br />
                        <input type="radio" name="gender" id="male" value="male" onChange={(e)=>handleChange(e)}/>&nbsp;Male&nbsp;
                        <input type="radio" name="gender" id="female" value="female" onChange={(e)=>handleChange(e)}/>&nbsp;Female&nbsp;
                        <input type="radio" name="gender" id="other" value="other" onChange={(e)=>handleChange(e)}/>&nbsp;Other&nbsp;<br />
                    </div>

                    <button type="submit" style={styleobj.button} onClick={handleSubmit}>Submit</button>
                </form>
            </div>

            <div style={styleobj.container}>
                <h2>Form Data</h2>
                <p>Username: {formData.username}</p>
                <p>Email: {formData.email}</p>
                <p>Phone: {formData.phone}</p>
                <p>Gender: {formData.gender}</p>
            </div>
        </>
    )
}