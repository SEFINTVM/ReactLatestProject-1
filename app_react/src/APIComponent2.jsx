import UseFetch from "./UseFetch";

export default function APIComponent2(){
    const {data,loading} =UseFetch("https://jsonplaceholder.typicode.com/albums")

    if(loading){
        return <p>loading</p>
    }
    

    return(
       <>
        <br /><br />
        <h1>Component2 :</h1>
        
            {data && data.length>0 &&
                <ul>
                    {data.map(item=>(<li key={item.id}>{item.title}</li>))}
                </ul>
            }

       </>
    )
}