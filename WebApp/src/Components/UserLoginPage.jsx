import React, { useReducer } from 'react'
import { redirect } from 'react-router-dom'

const initialvalue={
    name:null,
    password:null
};

function reducer(state,action){
    switch(action.type){
        case "SETVAL1":
            return {...state,name:action.payload};
        case "SETVAL2":
            return {...state,password:action.payload};
        case "SUBMIT":
            if(state.name==="admin" && state.password==="admin123"){
                alert("Login Successful");
                return {...initialvalue}
            }else{
                alert("Invalid Credentials");
                return state;
            }
        default:
            throw new Error("Unknown")
    }

}

function UserLoginPage() {

    const [state,dispatch]=useReducer(reducer,initialvalue);

    const style={
        logBox:{
            border:"1px solid gray",
            width:"600px",
            borderRadius:"15px",
            boxShadow:"2px 4px 6px gray",
            textAlign:"center",
            padding:"30px",
            margin:"auto",
            marginTop:"50px",
            backgroundColor:"#f0f0f0"

        },
        inpBox:{
            padding:"10px",
            borderRadius:"10px",
            border:"1px solid gray",
            outline:"none",
            marginBottom:"15px",
            width:"80%",
            backgroundColor:"none",
            marginTop:"10px",
            autoComplete:"new-value"

        },
        button:{
            padding:"10px 20px",
            borderRadius:"10px",
            border:"none",
            backgroundColor:"blueviolet",
            color:"white",
            cursor:"pointer",
            marginTop:"10px",
            fontWeight:"bold",
            fontSize:"16px",
        }
    }
  return (
    <div>
        <div style={style.logBox}>
            <h1>User Login</h1>
            <input placeholder='Enter Your Username...' style={style.inpBox} type="text" name="name" id="name" value={state.name} onChange={(e)=>dispatch({type:"SETVAL1",payload:e.target.value})} /><br />
            <input placeholder='Enter Your Password...' autoComplete='off' style={style.inpBox} type="password" name="password" id="password" value={state.password}  onChange={(e)=>dispatch({type:"SETVAL2",payload:e.target.value})}/><br />
            <button style={style.button} type="button" onClick={()=>dispatch({type:"SUBMIT"})}>Login</button>
        </div>
    </div>
  )
}

export default UserLoginPage