import React, { useReducer, useState } from 'react'

const initialState={
    val1:"",
    val2:"",
    operation:"ADD",
    result:"0"
};

function reducer(state,action){
    console.log("Inside Reducer function");
    console.log(state,action);
    
    
    switch(action.type){
        case "SETVAL1":
            console.log("val 1 set",action.payload);
            return OperateCalc({...state,val1:action.payload});
        case "SETVAL2":
            console.log("val 2 set",action.payload);
            
            return OperateCalc({...state,val2:action.payload});
          
            
        case "SETOPERATOR":
            console.log("operation set",action.payload);
            
            return OperateCalc({...state,operation:action.payload});
        
        
        default:
            throw new Error("Unknown");
    }

}

function OperateCalc(state){
    const {val1,val2,operation}=state;

    let v1=parseFloat(val1);
    let v2=parseFloat(val2);
    let res=0;

    if(isNaN(v1) || isNaN(v2)){
        return {...state,result:0};
    }

    switch(operation){
        case "ADD":
            console.log("Adding num");
            
            res=v1+v2;
            break;
            
        case "SUB":
            console.log("subtracting num");
            res=v1-v2;
            break;
        case "MUL":
            console.log("multiplying num");
            res=v1*v2;
            break;
        case "DIV":
            console.log("Dividing num");
            res=v2==0?0:v1/v2;
            break;
        default:
            res=0;
    }
    return {...state,result: res};

}

function Calculator() {

    const [state,dispatch]=useReducer(reducer,initialState);

    const style={
        CalcBox:{
            border:"1px gray",
            width:"600px",
            padding:"15px",
            borderRadius:"15px",
            boxShadow:"2px 4px 6px gray",
            textAlign:"center",
            marginTop:"20px",
            backgroundColor:"#ece9edff",
            display:"flex",
            flexDirection:"column",
            justifyContent:"center",
            alignItems:"center",
        },
        fullBox:{
            display:"flex",
            justifyContent:"center",
            alignItems:"center",
            height:"80vh"
        },
        res:{
            marginTop:"20px",
            backgroundColor:"blueviolet",
            color:"white",
            padding:"10px",
            width:"200px",
            borderRadius:"10px",
            fontWeight:"bold",
            fontSize:"20px",
            textAlign:"center"
        },
        inp:{
            padding:"10px",
            borderRadius:"10px",
            border:"1px solid gray",
            marginleft:"10px",
            outline:"none",
            marginRight:"10px",
        }
    }
    
  return (
    <div style={style.fullBox} >
        <div style={style.CalcBox}>
            <h1>Calculator</h1><br /><hr />
                <br />
            <div>
                <input style={style.inp} type="number" name="val1" id="num1" value={state.val1} onChange={(e) =>dispatch({ type: "SETVAL1", payload: Number(e.target.value) })}  />

                <select style={style.inp} name="operation" id="" value={state.operation} onChange={(e)=>dispatch({type:"SETOPERATOR",payload:e.target.value})} >
                    <option value="ADD">+</option>
                    <option value="SUB">-</option>
                    <option value="MUL">*</option>
                    <option value="DIV">/</option>
                </select>
                <input style={style.inp} type="number" name="val2" id="num2" value={state.val2} onChange={(e) =>dispatch({ type: "SETVAL2", payload: Number(e.target.value) })}   />
            </div>

            <div style={style.res}>Result : {state.result} </div>

        </div>
    </div>
  )
}

export default Calculator