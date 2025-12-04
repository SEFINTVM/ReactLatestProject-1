import { createContext, useContext } from "react";

const userInfo = createContext();

export default function PropDrilling1(props) {
    const name = props.name;
    const age = props.age;

    const obj = {
        name: name,
        age: age
    };

    return (
        <>
            <h1>Component 1</h1>
            <p>Name: {name}</p>
            <p>Age: {age}</p>
            <hr />

            <userInfo.Provider value={obj}>
                <PropDrilling2 />
            </userInfo.Provider>
        </>
    );
}

function PropDrilling2() {
    return (
        <>
            <h1>Component 2</h1>
            <PropDrilling3 />
            <hr />
        </>
    );
}

function PropDrilling3() {
    const object = useContext(userInfo);

    return (
        <>
            <h1>Component 3</h1>
            <p>Name from Context: {object.name}</p>
            <p>Age from Context: {object.age}</p>
            <hr />
        </>
    );
}
