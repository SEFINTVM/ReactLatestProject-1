import { useState } from "react";
import ListOfProd from "./ListOfProd";
import Header from "./Header/Header";
function ProdApp(){
     const fruit=[
        {name:'Apple',category:'Fruit'},
        {name:'Banana',category:'Fruit'},
        {name:'Mango',category:'Fruit'},
        {name:'Orange',category:'Fruit'},
        {name:'Pineapple',category:'Fruit'},
    ];
    const vegetable=[
        {name:'Carrot',category:'Vegetable'},
        {name:'Tomatto',category:'Vegetable'},
        {name:'Cucumber',category:'Vegetable'},
        {name:'Potato',category:'Vegetable'},
        {name:'Cabbage',category:'Vegetable'},
    ];

    const [currProduct,setProduct]=useState({
        prod:fruit,
        category:"fruit"
    }
    );

    const updateProduct=()=>{
        setProduct({
            prod:vegetable,
            category:"vegetable"
        })
    }

    const style={
        card:{
            backgroundColor:"#f0c78693",
            width:"300px",
            margin:"10px auto",
            padding:"10px",
            borderRadius:"10px",
        },
        btn:{
            borderRadius:"10px",
            color:"white",
            backgroundColor:"green"
        }
    };

    return(<>
        
        <div style={style.card}>
            <ListOfProd item={currProduct.prod} category={currProduct.category}/>
            <button onClick={updateProduct} style={style.btn}>Show Vegtable List</button>

        </div>
    </>
    );
}

export default ProdApp