import React, { useState } from 'react'
import {useDispatch} from 'react-redux'
import { addToDo } from '../reducers/TodoReducer.jsx'

    const AddTodo=()=>{
        const dispatch=useDispatch();
        const [state,setState]=useState({
            content:"",
            contentError:null
        });

        const handleChange = (e)=>{
            setState({...state,[e.target.name]:e.target.value,[`${e.target.name}Error`]:null})
            console.log("step 1 : Value Assigned to content ");
            
        }

        const add=()=>{
            console.log(" step 2 :Add Button Clicked to check content is null or not");
            if(content===""){
                setState({...state,contentError:`You must write something!`});
                return;
            }
            console.log("step 3 : Dispatching addToDo Action ");
            dispatch(addToDo({newContent:content}));
            setState({...state,content:''}); 
        }

               
    
    const {content,contentError} = state;

    const style={
        card:{
                width: "min(100%, 700px)",
                padding: "28px",
                borderRadius: "16px",
                background: "rgba(255, 255, 255, 0.12)",
                border: "1px solid rgba(255, 255, 255, 0.25)",
                backdropFilter:" blur(10px) saturate(120%)",
                color: "#fff",
                boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
        },
        error:{
            color:"red",
            marginTop:"8px",
            fontSize:"16px",
            fontWeight:"500",
            filter:"drop-shadow(0px 0px 2px rgba(10, 8, 8, 0.8))"
        },
        input:{
            borderRadius:"8px",
            border:"none",
            padding:"10px",
            fontSize:"16px",
            outline:"none",
            width:"80%",
            background:"rgba(255, 255, 255, 0.15)",
            color:"#fff",
            height:"40px",
        },
        inputSec:{
            display:"flex",
            alignItems:"center",
            gap:"12px"
        },
        button:{
            height:"40px",
            borderRadius:"8px",
            backgroundColor:"rgba(255, 255, 255, 0.25)",
            padding:"0 16px",
            fontSize:"16px",
            cursor:"pointer",
            border:"none",
            color:"#fff",
            transition:"background-color 0.3s ease",
        }

    }

    
  return (
    <div>
        <div  style={style.card}>
            <h2>What's Your Plan For Today</h2><br /><br />
            <div style={style.inputSec}>
                <input className='form-control' style={style.input} type="text" value={content} name="content" onChange={handleChange} />
                <button  type="button" style={style.button} className='button btn btn-outline-primary' onClick={add}>Add</button>
            </div>
            {contentError?<div className='error' style={style.error}>{contentError}</div>:null}
            
        </div>
    </div>
  )
}

export default AddTodo