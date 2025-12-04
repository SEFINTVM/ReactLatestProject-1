import React, { useState } from 'react';
import MovieList from './ListMovies.jsx';
import Header from './Header/Header.jsx';
function MoviesApp(){
    const Movie1=[
        {title:"Inception", year:2010},
        {title:"The Dark Knight", year:2008},
        {title:"Interstellar", year:2014},
        {title:"Parasite", year:2019},
        {title:"The Godfather", year:1972}
    ];

    const Movie2=[
        {title:"Kung Fu Panda", year:2008},
        {title:"Toy Story", year:1995},
        {title:"Finding Nemo", year:2003},
        {title:"The Lion King", year:1994},
        {title:"Shrek", year:2001}
    ];

    const [currMovie, setCurrMovie]=useState({
        movie:Movie1,
        category:"Action"
    });

    const updateMovie=()=>{
        setCurrMovie({
            movie:Movie2,
            category:"Animation"
        })
    };

    return(<>
        <Header/>
        <div style={{backgroundColor:"#d3d3d3", width:"300px", margin:"10px auto", padding:"10px", borderRadius:"10px"}}>
            <MovieList Movies={currMovie.movie} Mcategory={currMovie.category}/>
            <button onClick={updateMovie} style={{borderRadius:"10px", color:"white", backgroundColor:"blue"}}>Show Animation Movies</button>
        </div>
    </>
    )
}
export default MoviesApp;