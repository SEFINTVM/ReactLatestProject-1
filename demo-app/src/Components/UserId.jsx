import { useParams } from "react-router-dom"

export default function UserId(){

    let {id}=useParams()
    return(
        <>
            <div>
                <h1>Hello user {id}</h1>
            </div>
        </>
    )
}