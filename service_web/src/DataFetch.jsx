import { useEffect, useState } from "react";
import axios from "axios";

export default function DataFetch () {
  const [data, setData] = useState([]);
    
  useEffect(
    ()=>{
         axios.get('https://jsonplaceholder.typicode.com/todos/')
         .then(data=>setData(data))
        .then(res=>console.log(res))
        
    },[]
  )
  return(
    <div>
{/*         
        {
            data.map(user=>(
               <table class="table">
                <thead>
                    <tr>
                    <th scope="col">ID</th>
                    <th scope="col">User Name</th>
                    </tr>
                </thead>
                <tbody>
                    <tr key={u}>
                    <th scope="row">{user.id}</th>
                    <td>{user.username}</td>
                    </tr>
                </tbody>
                </table>
            ))
        } */}

        {
            data.map(
                item=>(
                    <p key={item.id}>{item.title}</p>
                )
            )
        }
    </div>
  )


}