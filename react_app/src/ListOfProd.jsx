function ListOfProd({item,category}){
    const listItem=item.map(item=>(
        <li>{item.name} : &nbsp; <b>{item.category}</b></li>
    ));

    
    return(
        <div>
            <h3>{category}</h3>
            <ul>{listItem}</ul>
        </div>
    )
}

export default ListOfProd