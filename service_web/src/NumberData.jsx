import { useState,useEffect } from "react";
import Posts from "./Posts";

export default function NumberData(){
    const [posts,setPosts]= useState([]);

    useEffect(()=>{
        fetch(`https://jsonplaceholder.typicode.com/photos`).then((res)=>res.json()).then(res=>setPosts(res));
    },[]);

    return(
        <div>
            {posts.map((post)=>(
                <Posts key={post.id} title={post.title} img={post.url}/>
            ))}
        </div>
    )

}