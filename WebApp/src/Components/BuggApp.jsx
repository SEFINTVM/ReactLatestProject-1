import React, { useReducer, useState } from 'react'

  function reducer(state,action){
    switch(action.type){
        case "FIX_BUG":
            return {totalBugs:state.totalBugs-1}
        case "CREATE_BUG":
            return {totalBugs:state.totalBugs+1}
        case "SET_BUG":
            return {totalBugs:Number(action.payload)}
        default:
            throw new Error("Unknown")
    }
  }

function BuggApp() {
    const [state,dispatch]=useReducer(reducer,{totalBugs:100});
    const [inputState,setInputState]=useState(0);
    console.log(Date.now());
    

    const style={
        btn:{
            color:"white",
            backgroundColor:"blueviolet",
            padding:"10px",
            borderRadius:"10px",
            border:"none",
            cursor:"pointer",
            marginRight:"10px",
            marginLeft:"10px"
        },
        input:{
            padding:"10px",
            borderRadius:"10px",
            border:"1px solid gray",
            outline:"none",
            marginRight:"10px"
        }
    }
  return (
    <div>
        <h1>UseReducer</h1>
        <h3>Total Bugs : {state.totalBugs}</h3>

        <button style={style.btn}  type="button" onClick={()=>dispatch({type:"FIX_BUG"})}>FIX_BUG</button>
        <button style={style.btn} type="button" onClick={()=>dispatch({type:"CREATE_BUG"})}>CREATE_BUG</button>

        <input style={style.input} type="text" value={inputState} onChange={(e)=>setInputState(e.target.value)}/>
        <button style={style.btn} type="button" onClick={()=>dispatch({type:"SET_BUG",payload:inputState})}>SET_BUG</button>


    </div>
  )
}

export default BuggApp