import React, { useReducer } from 'react'

    function reducer(state,action){
        switch(action.type){
            case "ADD_ITEM":
                return {itemQuan:state.itemQuan+1}
            case "DELETE_ITEM":
                return {itemQuan:state.itemQuan-1}
            default:
                throw new Error("Unknown")
        }
    }
function CartApp() {
    const[state,dispatch]=useReducer(reducer,{itemQuan:0});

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
        img:{
            width:"250px",
            borderRadius:"15px",
            boxShadow:"2px 4px 6px gray",
            marginBottom:"15px"
        },
        box:{
            border:"1px gray",
            width:"300px",
            padding:"15px",
            borderRadius:"15px",
            boxShadow:"2px 4px 6px gray",
            textAlign:"center",
            marginTop:"20px",
            backgroundColor:"#ece9edff"
        },
        input:{
            padding:"10px",
            borderRadius:"10px",
            border:"1px solid gray",
            outline:"none",
            marginRight:"10px",
            color:"Blueviolet",
            fontWeight:"bold",
            borderColor:"blueviolet"
        }
    }
  return (
    <div>
        <h1 style={{color:"blueviolet"}}>ShopFy - Cart Section</h1>
        <div style={style.box}>
            <h3>Shop Now !</h3>
            <img style={style.img} src="https://www.mobileana.com/wp-content/uploads/2025/06/Apple-iPhone-17-Pro-Max-Cosmic-Orange.webp" alt="IPhone 17 Pro Max" />
            <h5>Product Name : IPhone 17 Pro Max</h5>
            <h5>Price : <span style={{fontSize:"15px"}}><s>75000</s></span>&nbsp;59999</h5>
            <br />
            <button style={style.btn} type="button" onClick={()=>dispatch({type:"DELETE_ITEM"})}>-</button>
            <span style={style.input}> Quantity : {state.itemQuan} </span>
            <button style={style.btn} type="button" onClick={()=>dispatch({type:"ADD_ITEM"})}>+</button>
        </div>
    </div>
  )
}

export default CartApp
