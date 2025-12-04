function Component1(props){

    let name=props.name;
    let age=props.age;
    return(
        <>
            <h1>Component1</h1>
            <p>Name : {name}</p>
            <p>Age : {age}</p>
            <p>Pass : {props.pass?"Passed":"Failed"}</p>
            <Component2 name={name} age={age} pass={props.pass}/>
        </>
    )
}

function Component2(props){

    return(
        <>
            <h1>Component2</h1>
            <p>Name : {props.name}</p>
            <p>Age : {props.age}</p>
            <p>Pass : {props.pass?"Passed":"Failed"}</p>
        </>
    )
}


export default Component1;