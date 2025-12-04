import React, { useMemo, useState } from 'react'

export default function WithMemo() {
    const [number,setNumber]=useState(0);
    const [dark,setDark]=useState(false);
    // const doubleNumber=useMemo(()=>{
    //     return slowFun(number);
    // },[number]);
    const doubleNumber=slowFun(number);

    const themeStyle={
        backgroundColor:dark?"black":"white",
        color:dark?"white":"black",
        height:"88px"
    }
  return (
    <div style={{width:"50%",justifyContent:"center",gap:"15px"}}>
        <input type="number"
        className='form-control'
         value={number}
         onChange={(e)=>setNumber(e.target.value)} />
         <button type="button" className='btn btn-primary'
                onClick={()=>setDark((prev)=>!prev)}
         >Change Theme</button>

         <div style={themeStyle}>{doubleNumber}</div>
    </div>
  )
}
function slowFun(number){
    console.log("Calling slowfunction")
    for(let index=0;index<100000000;index++){}
    return number*2
}