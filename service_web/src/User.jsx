import { useState } from "react";
import Employee from "./Employee";
import Employer from "./Employer";
import { data } from "react-router-dom";


export default function User(){

    const [flag,setFlag]=useState(false)
    const [Data,setData]=useState({
        uname:"",
        pass:" "
    })

    const handleChange = (e) => {
        setData({
            ...Data,
            [e.target.name]: e.target.value

        })
    }

    
    // if(props.userType==="Employee"){
    //     return <Employee/>
    // }else{
    //     return <Employer/>
    // }

    const styleobj={
        
        box:{
             width: "500px",
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            borderRadius: "10px",
            padding: "20px",
            margin: "10px",
            boxShadow:" 0 4px 8px rgba(0, 0, 0, 0.2)",
            backdropFilter:" blur(10px)",
            textAlign: "justify"
        },
        button:{
            textAlign:"center",
        }

    }

    const handleSubmit =(e)=>{
        e.preventDefault();
        if(Data.uname=="Admin" && Data.pass=="pass"){
            // alert("username is "+Data.uname)
            setFlag(true);
        }else{
            alert("Please Check Your Username and Password");
        }
        // return(Data.uname=="Admin" && Data.pass=="pass"?<Employee/>:<Employer/>)
    }

    if(flag){
        return <Employee/>
    }

    return (
        <>
            <div className="container">
                
                <form action="" method="POST" style={styleobj.box}>
                    <h1>User Login</h1><br />
                    Username: <input type="text" name="uname" className="form-control" value={Data.uname} id="uname" onChange={(e)=>handleChange(e)}/>
                    Password: <input type="password" name="pass" className="form-control" value={Data.pass} id="pass" onChange={(e)=>handleChange(e)} />
                    <button type="submit" className="btn btn-primary" style={styleobj.button} onClick={(e)=>handleSubmit(e)}>Log In</button><br />
                    <p>Already Have an Account, Please leave the site</p>
                </form>

               
                
            </div>
        </>
    )
}