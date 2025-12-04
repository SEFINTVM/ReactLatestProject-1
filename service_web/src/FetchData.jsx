import axios from 'axios';
import { useState, useEffect } from 'react';

export default function FetchData(){
    const [data,setData]=useState([]);

    useEffect(
        () => {
            axios.get('https://jsonplaceholder.typicode.com/todos/').then((Response)=>setData(Response.data));
        }, []
        
    )

    const styleobj={
        tbl:{
            width:"600px",
            alignItems:"center",
            textAlign:"center",
            margin:"20%% auto"
        }
    }

    return(
        <div style={styleobj.tbl}>
            
                    <table className="table table-striped">
                        <thead>
                            <tr>
                            <th scope="col">ID</th>
                            <th scope="col">Title</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                            data.map(item=>(
                            <tr key={item.id}>
                                <th scope="row" >{item.id}</th>
                                <td>{item.title}</td>
                            </tr>
                              
                            ))
                        }
                        </tbody>
                        </table>
                  
        </div>
    );
     
}