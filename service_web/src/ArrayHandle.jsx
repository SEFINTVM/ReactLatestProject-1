import { Link } from "react-router-dom";

export default function ArrayHandle(){
    let user="Admin";
    let pass ="pass"

    let arr=[10,20,30,40]
   

    // if(user==="Admin" && pass==="pass"){
    //     return(
    //         <>
    //             <div><h1>Admin Signed</h1></div>
    //         </>
    //     )
    // }

    
        // return(
        //     <>
        //         {arr.length<1 &&<h1>Array is Empty</h1>}

        //         {arr.length>0 && 
        //         <ul>
        //             {arr.map((item,index)=>(<li key={index}>{item}</li>))}
        //         </ul>}
        //     </>
        // )
    
   
        // if(arr.length==0){
        //    return <h1>Array is Empty</h1>
        // }else{
        //     return( <>
        //          <ul>
        //         {arr.map((item,index)=>(<li key={index}>{item}</li>))}
        //        </ul>
        //      </>)
           
        // }

        return(
            arr.length==0?<h1>Array is Empty</h1>:<ul>{arr.map((item,index)=>(<li key={index}>{item}</li>))}</ul>
        )
   
}                                        