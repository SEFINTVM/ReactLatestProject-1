function ListMovies({ Movies,Mcategory}) {
    const listMovie=Movies.map(Movies=>(
        <li>{Movies.title} :&nbsp; {Movies.year}<br/></li>    
    ));

    return (
        <>
            <h3>{Mcategory}</h3>
            <ul>{listMovie}</ul>
        </>
    )
}
export default ListMovies;