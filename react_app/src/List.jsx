
function List({item,category}){
    const listItem=item.map(item=>(
        <li>{item.name} : &nbsp; <b>{item.category}</b></li>
    ));

    return(
        <>
            <h3>{category}</h3>
            <ol>{listItem}</ol>
        </>
    );
}

export default List;