import useFetch from "./UseFetch";

export default function APIComponent(){
    const {data, loading} = useFetch("https://jsonplaceholder.typicode.com/photos");

    if(loading){
        return <p>Loading....</p>
    }
    return(
        <>
            <div>
                <h1>Component1 :</h1>
                {
                    data && data.length > 0 &&
                    <div>
                        <ul>
                            {data.map((d)=>(<li key={d.id}>{d.title}</li>))}
                        </ul>
                    </div>
                }
            </div>
        </>
    )
}