// import { useState } from "react";

// function Controlled(){


//     let [username,setUsername] = useState("");

//     let handleChange = (e)=>{

//         console.log(e);
//         setUsername(e.target.value);
        
//     }

//     let handleSubmit= ()=>{
//         alert(`Username : ${username}`)
//     }


//     return(
//         <>

//         <h1>Username : {username} </h1>

//         <form>
//             <input type="text" name="username" onChange={(e)=>handleChange(e)}/>

//             <input type="submit" onClick={handleSubmit}/>
//         </form>
//         </>
//     )




// }

// export default Controlled;



import { useState } from "react";

function Controlled(){


    let [data,setData] = useState(
            {

                username : '',
                password :''
            }
    );

    let handleChange = (e)=>{

        console.log(e.target.name,e.target.value);
      setData({
        ...data,
        [e.target.name]: e.target.value
        });

        
    }

    let handleSubmit= ()=>{
        alert(`Username : ${data.username}`)
    }


    return(
        <>

        <h1>Username : {data.username} </h1>
              <h1>Password : {data.password} </h1>

        <form>
            <input type="text" name="username" onChange={(e)=>handleChange(e)}/>
            <input type="text" name="password" onChange={(e)=>handleChange(e)}/>

            <input type="submit" onClick={handleSubmit}/>
        </form>
        </>
    )




}

export default Controlled;